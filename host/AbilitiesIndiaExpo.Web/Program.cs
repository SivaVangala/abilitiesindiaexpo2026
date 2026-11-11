// Abilities India Expo — static host. Serves the generated site (dist/) with compression, caching,
// security headers, the 404 page and 301 redirects from the old WordPress URLs.
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.ResponseCompression;
using Microsoft.AspNetCore.StaticFiles;
using Microsoft.Extensions.FileProviders;

var builder = WebApplication.CreateBuilder(args);
// gzip only: Chrome rejected the dynamic Brotli stream for /accessibility-statement/ (ERR_CONTENT_DECODING_FAILED, page never loaded).
builder.Services.AddResponseCompression(o => { o.EnableForHttps = true; o.Providers.Add<GzipCompressionProvider>(); });

var app = builder.Build();
var root = Path.GetFullPath(Path.Combine(app.Environment.ContentRootPath, app.Configuration["Site:Root"] ?? "../../dist"));
if (!Directory.Exists(root)) throw new DirectoryNotFoundException($"Site build not found at {root}. Run `npm run build` in the repository root first.");
var files = new PhysicalFileProvider(root);

// Tickets99 checkout may be framed only when embed mode is configured (and Tickets99 allows this domain in frame-ancestors).
var t99 = app.Configuration["Site:Tickets99FrameOrigin"];
// VERSION B demo: Google website translator (loaded only after a visitor picks a language) needs its hosts allowed.
const string gt = "https://translate.google.com https://translate.googleapis.com https://translate-pa.googleapis.com https://www.gstatic.com https://www.google.com";
// Photographs and the video are served from their own origin (the shared S3
// bucket); content/site.js `mediaBase` decides the URLs the build writes. The
// CSP has to name that origin or the browser refuses every picture on the site
// while the URLs themselves look perfectly fine - curl and a link check both
// pass, because neither enforces CSP. Leave MediaOrigin empty for an
// `AIE_MEDIA_BASE=` build, where everything is same-origin again.
// Scheme and host only - a CSP source carries no path.
var mediaOrigin = (app.Configuration["Site:MediaOrigin"] ?? "").Trim().TrimEnd('/');
var mediaSrc = string.IsNullOrWhiteSpace(mediaOrigin) ? "" : " " + mediaOrigin;
// media-src is spelled out rather than left to fall back to default-src: the
// expo video moves to that origin too, and default-src 'self' would block it.
var csp = $"default-src 'self'; img-src 'self' data:{mediaSrc} {gt}; media-src 'self'{mediaSrc}; style-src 'self' 'unsafe-inline' {gt}; font-src 'self' {gt}; " +
          $"script-src 'self' 'unsafe-inline' 'unsafe-eval' {gt}; connect-src 'self' {gt}; base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'; " +
          (string.IsNullOrWhiteSpace(t99) ? $"frame-src {gt}" : $"frame-src {t99} {gt}");

if (!app.Environment.IsDevelopment()) { app.UseHsts(); app.UseHttpsRedirection(); }
app.UseResponseCompression();
app.Use(async (ctx, next) =>
{
    var h = ctx.Response.Headers;
    h["Content-Security-Policy"] = csp;
    h["X-Content-Type-Options"] = "nosniff";
    h["Referrer-Policy"] = "strict-origin-when-cross-origin";
    h["Permissions-Policy"] = "camera=(), microphone=(self), geolocation=()"; // microphone allowed for this site only (voice commands)
    await next();
});

// 301s from the old WordPress site (see docs/01-existing-site-audit.md §8)
var redirects = new (string Prefix, string Target)[]
{
    ("/palace_ground", "/venue/"),
    ("/registration", "/programs/"), ("/registration-checkout", "/programs/"), ("/thank-you", "/programs/"), ("/transactions", "/programs/"), ("/shop", "/programs/"), ("/cart", "/programs/"), ("/checkout", "/programs/"),
    ("/tickets", "/programs/"), ("/ticket", "/programs/"), ("/ticktify-", "/programs/"), ("/tickets-", "/programs/"), ("/my-account", "/programs/"),
    ("/job-seekers-registration", "/programs/job-seeker/"), ("/employer-registration", "/programs/employer/"),
    ("/achievement-award", "/programs/achievement-award/"), ("/assistive-technology-registration", "/programs/assistive-technology-award/"),
    ("/schedule-", "/expo/seminars/"), ("/speaker-style-3", "/expo/"), ("/blog", "/"),
    ("/apply-for-msme-stall-grant", "/msme-stall-grant/"), ("/about-us", "/about/"), ("/abilities-international-expo", "/international-expo/"),
    ("/elderly-services", "/expo/elderly-services/"), ("/media-coverage", "/media/"), ("/services", "/expo/services/"),
    ("/privacy-policy", "/privacy/"), ("/terms-and-conditions", "/terms/"), ("/refund-policy", "/refund/"),
    ("/seminars", "/expo/seminars/"), ("/workshops", "/expo/workshops/"),
    ("/assistive-technology-fest", "/expo/assistive-technology-fest/"), ("/accessible-tourism-fest", "/expo/accessible-tourism-fest/"),
    ("/medical-tourism-fest", "/expo/medical-tourism-fest/"), ("/shopping-fest", "/expo/shopping-fest/"), ("/cultural-fest", "/expo/cultural-fest/"),
    ("/short-film-fest", "/expo/short-film-fest/"), ("/job-fair", "/expo/job-fair/"), ("/business-meets", "/expo/business-meets/"),
    ("/matrimonial-meet", "/expo/matrimonial-meet/"), ("/awards", "/expo/awards/"),
};
app.Use(async (ctx, next) =>
{
    var path = ctx.Request.Path.Value ?? "/";
    if (!files.GetFileInfo(path.TrimEnd('/') + "/index.html").Exists && !files.GetFileInfo(path).Exists)
    {
        // Prefixes ending in "-" match any URL that starts with them; others must match a whole path segment
        // (so "/shop" never catches "/shopping-fest").
        var hit = redirects.FirstOrDefault(r => r.Prefix.EndsWith("-")
            ? path.StartsWith(r.Prefix, StringComparison.OrdinalIgnoreCase)
            : path.Equals(r.Prefix, StringComparison.OrdinalIgnoreCase) || path.StartsWith(r.Prefix + "/", StringComparison.OrdinalIgnoreCase));
        if (hit.Target is not null) { ctx.Response.StatusCode = 301; ctx.Response.Headers.Location = hit.Target; return; }
    }
    await next();
});

app.UseDefaultFiles(new DefaultFilesOptions { FileProvider = files });

// The build writes .br (quality 11) and .gz (level 9) twins next to every text asset. Serving those
// beats re-compressing the same bytes on every request: response compression runs at a far lower
// quality and costs CPU per hit. The stylesheet is ~230 KB, so this is most of its transfer cost.
var mime = new FileExtensionContentTypeProvider();
mime.Mappings[".br"] = "application/brotli";   // so the static-file middleware will serve the twin at all
mime.Mappings[".gz"] = "application/gzip";
var precompressed = new[] { ".html", ".css", ".js", ".xml", ".txt", ".json", ".svg" };
app.Use(async (ctx, next) =>
{
    var p = ctx.Request.Path.Value ?? "/";
    if ((HttpMethods.IsGet(ctx.Request.Method) || HttpMethods.IsHead(ctx.Request.Method))
        && precompressed.Any(e => p.EndsWith(e, StringComparison.OrdinalIgnoreCase)))
    {
        var accept = ctx.Request.Headers.AcceptEncoding.ToString();
        var enc = Regex.IsMatch(accept, @"(^|[\s,])br($|[\s,;])", RegexOptions.IgnoreCase) ? "br"
                : Regex.IsMatch(accept, @"(^|[\s,])gzip($|[\s,;])", RegexOptions.IgnoreCase) ? "gzip" : null;
        if (enc is not null && files.GetFileInfo(p + (enc == "br" ? ".br" : ".gz")) is { Exists: true })
        {
            ctx.Response.Headers.ContentEncoding = enc;
            ctx.Response.Headers.Append("Vary", "Accept-Encoding");
            ctx.Request.Path = p + (enc == "br" ? ".br" : ".gz");
        }
    }
    await next();
});
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = files,
    ContentTypeProvider = mime,
    OnPrepareResponse = c =>
    {
        var p = c.File.Name;
        if (p.EndsWith(".br") || p.EndsWith(".gz"))
        {
            p = p[..^3];   // report the real type of what is inside the twin, not "application/brotli"
            if (mime.TryGetContentType(p, out var ct)) c.Context.Response.ContentType = ct;
        }
        c.Context.Response.Headers.CacheControl = p.EndsWith(".html") || p.EndsWith(".xml") || p.EndsWith(".txt")
            ? "no-cache" : "public, max-age=604800";
    },
});

// Folder without trailing slash -> redirect; otherwise the generated 404 page
app.Run(async ctx =>
{
    var path = ctx.Request.Path.Value ?? "/";
    if (!path.EndsWith('/') && files.GetFileInfo(path + "/index.html").Exists) { ctx.Response.Redirect(path + "/", true); return; }
    ctx.Response.StatusCode = 404;
    ctx.Response.ContentType = "text/html; charset=utf-8";
    await ctx.Response.SendFileAsync(files.GetFileInfo("/404.html"));
});

app.Run();
