/*
 * Verified site facts. Source for every value: the live abilitiesindiaexpo.com (audited 28 Oct 2026).
 * Anything marked verify:true MUST be confirmed by the organiser before launch (shown on pages as a review flag).
 */
const USE_ORIGINAL_MOTTO = false;   // true puts the organiser's original motto wording back

const SITE = {
  baseUrl: 'https://abilitiesindiaexpo.com',      // canonical origin for SEO tags and the sitemap
  /* Where the photographs and the video are served from: the shared S3 bucket
     abilities-india-expo (ap-south-1, Tickets99 account), which Version A uses
     too. Every picture in this project was checked byte-for-byte against the
     bucket copy before this was switched on, so both versions can safely point
     at the same files.

     The bucket sorts pictures into subject folders - banners, gallery, logos,
     people, awards, programmes, video-posters - so there is no single prefix to
     swap. content/s3-media-map.json says which folder each file name is in, and
     is generated FROM the bucket by tools/refresh-media-map.js.

     The local files under assets/img and assets/media stay in the repo: the
     build still reads them for intrinsic width and height. Only the URLs
     written into the pages come from here.

     Set this to '' (or build with AIE_MEDIA_BASE=) to serve everything from
     /assets again. If you change it, change Site:MediaOrigin in
     host/AbilitiesIndiaExpo.Web/appsettings.json to match, or the host's
     Content-Security-Policy blocks every picture on the site. */
  /* SWITCHED BACK ON 11 Nov 2026, after the blocker below was removed.

     It had been set to '' because the preview's CloudFront response-headers
     policy (aie-preview-headers, 0080409c-1560-4ac9-857f-a3ed7d227523) did not
     name this bucket in img-src and had no media-src at all, so S3 URLs blanked
     every photo and stopped the video on the live preview.

     That policy now carries both directives:
         img-src   'self' data: <this bucket> <google translate hosts>
         media-src 'self' <this bucket>
     which matches what host/AbilitiesIndiaExpo.Web/Program.cs builds from
     Site:MediaOrigin, so the .NET host and the CDN agree. Checked against the
     live header, and 99 of 99 images plus the video render under it.

     If images ever vanish on a deploy again, check that policy first - the URLs
     themselves will look perfectly fine, and curl and a link check both pass,
     because neither enforces CSP.

     Visual Studio note: its GenerateStaticSite target runs the build WITHOUT
     AIE_MEDIA_BASE, so it now writes S3 URLs into dist/. That is correct again
     rather than dangerous, since the CDN serves them. Build with
     AIE_MEDIA_BASE= for a fully self-contained local copy. */
  mediaBase: 'https://abilities-india-expo.s3.ap-south-1.amazonaws.com',
  name: 'Abilities India Expo',
  edition: '2nd Edition',
  tagline: 'Transforming Disability into Ability Through Innovation, Inclusion and Opportunity',
  positioning: 'Multifaceted International Expo for Persons with Disabilities (Divyangjan) & the Elderly',
  /* The motto, in one place. The home page and the About page each carried their
     own wording of it, both ungrammatical ("the underprivileged and distressed
     life", "help to start a new life"). They read from these two fields now.

     ORGANISER TO APPROVE. Two changes were made to the live site's wording:
       1. Grammar. "the underprivileged and distressed life" -> "an ...", and
          "help to start a new life" -> "help them start a new one" (the original
          repeated "life" twice and left the infinitive dangling).
       2. Framing. The original said the expo's purpose was "to take them out of
          an underprivileged and distressed life", which describes disabled and
          elderly people as a condition to be removed from. That reads badly next
          to this site's own line - "every ability has a place here". The
          replacement keeps the founder's meaning (opportunity, independence, a
          new start) without defining the audience by deficit.

     The original wording is kept below. Set USE_ORIGINAL_MOTTO at the top of this
     file to true if the organiser prefers it; nothing else changes. */
  motto: 'Empowering persons with disabilities and elderly people — opening the way to independence, opportunity and a new start.',
  mottoLong: 'Empowering persons with disabilities and elderly people is the main objective of Abilities India Expo — opening the way to independence, opportunity and a new start.',
  mottoOriginal: 'Empowering persons with disabilities and elderly people — to take them out of an underprivileged and distressed life, and help them start a new one.',
  mottoLongOriginal: 'Empowering persons with disabilities and elderly people is the main objective of Abilities India Expo — to take them out of an underprivileged and distressed life, and help them start a new one.',
  format: 'Both B2B and B2C',

  event: {
    startDate: '2026-12-20',
    endDate: '2026-12-22',
    datesLabel: '20 – 22 December 2026',
    timings: null,                     // NOT published on the live site
    timingsVerify: true,
    venue: {
      name: 'KTPO International Exhibition and Convention Centre',
      short: 'KTPO, Bengaluru',
      locality: 'Whitefield, Bengaluru',
      region: 'Karnataka',
      country: 'IN',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=KTPO+International+Exhibition+and+Convention+Centre+Bengaluru',
      /* Turn-by-turn navigation, as opposed to mapUrl which just shows the place.
         Both are built from Google's documented ?api=1 endpoints and resolve on
         their own. Never put a shortened link here: the one that used to be
         hard-coded on the venue page resolved to a Google search, not a map. */
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=KTPO+International+Exhibition+and+Convention+Centre%2C+Whitefield%2C+Bengaluru',
    },
    eligibility: null,                 // who may attend / age policy — not published
  },

  firstEdition: { venue: 'Rajiv Gandhi Indoor Stadium, Kochi, Kerala', dates: '31 January – 2 February 2025', time: '11 AM – 8 PM' },

  // Forward-looking figures from the live home page. Visitors page says 50,000+ — conflict flagged.
  stats: [
    { value: '1,00,000+', label: 'Expected visitors', verify: true },
    { value: '1,000+', label: 'Exhibitors', verify: true },
    { value: '30+', label: 'Sessions', verify: true },
    { value: '50+', label: 'Speakers', verify: true },
  ],

  organiser: {
    name: 'Walshal Abilities And Assistive Technologies Private Limited',
    url: 'https://www.walshal.com/',
    founder: 'Simon George',
  },
  contact: {
    phone: '+91 8848367546',
    whatsapp: '918848367546',
    /* The first address is the one printed in the header, the footer and the schema.org record.
   The Gmail address stays second and is still shown in the footer, so mail already sent
   there keeps working. Confirm info@ is monitored before removing the Gmail one. */
    emails: ['info@abilitiesindiaexpo.com', 'abilitiesindiaexpo@gmail.com'],
    address: {
      line: 'No. 4/461, 2nd Floor, Suite # 1995, Valamkottil Towers, Judgemukku, Kakkanad',
      city: 'Kochi', postcode: '682021', region: 'Kerala', country: 'IN',
    },
  },
  msmePortal: 'https://my.msme.gov.in/MyMsme/Reg/COM_MatuDomAppForm.aspx',
  /* The MSME stall grant carried over from the previous edition: the approval text and the portal
     link are both 2023, for a different venue. Set true again once the organiser supplies the 2026
     approval and link. While false: no link from the Exhibitors page or the Expo menu, and
     /msme-stall-grant/ is still built (so an old bookmark does not 404) but is noindex. */
  msmeGrantActive: false,

  /* Tickets99 — ONE parent event. All values are public (no secrets in the browser).
   *  - uniqueCode: the event's Tickets99 UniqueCode (URL slug)            -> organiser/Tickets99 admin
   *  - buyBase:    booking page. Main site form:  https://www.tickets99.com/buy/{uniqueCode}/ticket
   *                Subdomain / CNAME form:        https://{code}.tickets99.com/buy/ticket
   *  - mode:       'link'  -> open Tickets99 (works today, no Tickets99 change)
   *                'embed' -> iframe on /register/ (needs this domain in Tickets99 frame-ancestors = a Tickets99 deploy)
   * Per-ticket `ti` (encrypted TicketDetailId) is copied from the Tickets99 admin "ticket URL" — it cannot be computed here.
   */
  tickets99: {
    uniqueCode: 'abilities-india-expo-2026-2nd-edition',
    buyBase: 'https://abilities-india-expo-2026-2nd-edition.tickets99.com/buy/ticket',
    mode: 'link',
    embedOrigin: null,
  },

  // verified on the live abilitiesindiaexpo.com header/footer (28 Oct 2026)
  social: [
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/profile.php?id=100089079331446' },
    { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/abilitiesindiaexpo' },
    /* URL moved to x.com (10 Nov 2026): twitter.com 301s there anyway, so this removes a redirect
       hop on 100 link instances and points at the canonical domain. The ICON is deliberately still
       the bird — Lucide carries no X brand mark (its "X" is the close cross), so swapping it would
       put a plain ✕ in the social row. Replacing it needs a brand SVG from the organiser. The
       accessible name already reads "X (Twitter)", so screen-reader users hear the current name. */
    { name: 'X (Twitter)', icon: 'twitter', url: 'https://x.com/AbilitiesIndia' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/abilities-india-expo/' },
  ],
};

if (USE_ORIGINAL_MOTTO) {
  SITE.motto = SITE.mottoOriginal;
  SITE.mottoLong = SITE.mottoLongOriginal;
}

module.exports = SITE;
