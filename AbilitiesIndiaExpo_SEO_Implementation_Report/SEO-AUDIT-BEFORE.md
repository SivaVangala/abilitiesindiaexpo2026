# SEO Audit — Before

**Site:** https://abilitiesindiaexpo.com/
**Audited:** 4 December 2026
**Scope:** all 54 built pages (53 indexable + `404.html`), plus `robots.txt`, `sitemap.xml`, live redirect and header behaviour.

## How this was measured

Nothing here is estimated. Each number comes from one of:

| Instrument | What it produced |
|---|---|
| Static extraction over `dist/` (54 files) | titles, descriptions, canonicals, OG/Twitter tags, heading trees, every `<img>`, every `<a>`, JSON-LD graphs, body word counts |
| `npm run qa` (axe-core + Playwright, 54 pages × 2 viewports) | accessibility violations, 320px reflow, keyboard, broken internal links |
| `npm run qa:lighthouse` (Lighthouse, mobile, simulated throttling, 6 template pages) | Performance / Accessibility / Best-practices / SEO scores, LCP, CLS, TBT |
| Chrome + PerformanceObserver, 4× CPU throttle, 1.6 Mbps | the actual LCP **element** per page |
| `curl` against production | redirect chains, status codes, response headers |

> **The "8.0/10" in the brief was not treated as a measurement.** It is not a Google or Lighthouse
> figure and no tool produces it. It is noted and set aside; everything below is measured.

---

## Headline: the starting point was already strong

This is the finding that shapes the whole engagement, so it goes first.

**Lighthouse SEO scored 100/100 on all six sampled templates before any change was made.**

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 78 | 100 | 100 | **100** | 3.3 s | 0 | 480 ms |
| `/programs/` | 85 | 100 | 100 | **100** | 2.4 s | 0 | 410 ms |
| `/programs/visitor/` | 95 | 100 | 100 | **100** | 2.5 s | 0.042 | 180 ms |
| `/expo/assistive-technology-fest/` | 80 | 100 | 100 | **100** | 2.9 s | 0 | 470 ms |
| `/accessibility/` | 87 | *n/a — see below* | 100 | **100** | 2.7 s | 0 | 350 ms |
| `/contact/` | 88 | 100 | 100 | **100** | 2.4 s | 0 | 310 ms |

Coverage of every on-page fundamental was already complete across all 54 pages:

| Signal | Before |
|---|---|
| `<title>` present | 54 / 54 |
| `<meta name="description">` present | 54 / 54 |
| `rel=canonical` present | 54 / 54 |
| Canonical host consistent, self-referencing, trailing-slash correct | 54 / 54 |
| `og:title` / `og:description` / `og:image` / `og:url` / `og:type` | 54 / 54 |
| `og:url` identical to canonical | 54 / 54 |
| `twitter:card` | 54 / 54 |
| `<html lang>` and viewport | 54 / 54 |
| Exactly one `<h1>` | 54 / 54 |
| Duplicate titles | **0** |
| Duplicate descriptions | **0** |
| Duplicate canonicals | **0** |
| `<img>` missing `alt` (304 images) | **0** |
| `<img>` missing `width`/`height` | **0** |
| JSON-LD parse errors | **0** |
| Broken internal links | **0** |
| axe-core violations | **0** |
| Reflow failures @320px | **0** |
| Pages under 300 words of body text | **0** |
| Client-rendered content (invisible to crawlers) | **none — static HTML throughout** |

The consequence: **the remaining gains are not in Lighthouse's SEO category, because it is already
full.** They are in things Lighthouse does not score — which keyword a page is actually built to
win, whether the sitemap tells the truth, whether the structured-data graph is complete, and
whether the LCP element is prioritised.

---

## Two numbers in the baseline that are NOT site defects

Both would have been reported as serious failures by a less careful audit. Neither is real.

### 1. `/accessibility/` "scored 0" for accessibility — it scored nothing at all

`qa/run-lighthouse.js` printed `0`. The underlying report shows `categories.accessibility.score`
is **`null`**, not zero: axe-core threw `Maximum call stack size exceeded` inside Lighthouse on
five audits (`aria-allowed-attr`, `aria-conditional-attr`, `aria-prohibited-attr`, `target-size`,
`label-content-name-mismatch`), so Lighthouse voided the category. The runner then computed
`Math.round(null * 100)` → `0`.

The project's own axe-core pass reports **0 violations on that page**. There is no accessibility
defect. There *is* a reporting bug in the QA runner, which is fixed (see `SEO-FIXES-IMPLEMENTED.md`).

### 2. `bf-cache` failed on all six pages — caused by the local test server

Reason given: *"Pages whose main resource has `cache-control: no-store` cannot enter back/forward
cache."* That header comes from the local harness: `http-server dist -p 5310 **-c-1**` disables
caching. Production sends `Cache-Control: public, max-age=0, s-maxage=86400, must-revalidate`
(verified by `curl -I`). **Not a production defect, and nothing was "fixed" for it.**

---

## A. On-page SEO

| # | Issue | Severity | Evidence |
|---|---|---|---|
| A1 | Four of the eight target keywords had **no page targeting them at all**, although a page for each subject exists | **High** | exact-phrase scan of all 54 titles + descriptions: `Assistive Technology Exhibition India` 0, `Accessibility Exhibition India` 0, `Accessible Tourism Expo` 0, `Elderly Care Exhibition India` 0 |
| A2 | 4 titles over 60 characters → truncated in results | Medium | `/accessibility/` 62, `/expo/medical-tourism-fest/` 62, `/expo/shopping-fest/` 62, `/programs/assistive-technology-award/` 62 |
| A3 | 2 descriptions over 160 characters | Low | `/msme-stall-grant/` 164, `/sponsorship/` 165 |
| A4 | `/register/` description only 39 characters | Low | page is `noindex`; cosmetic only |
| A5 | Title brand suffix inconsistent — 25 pages `\| Abilities India Expo 2026`, 9 `\| Abilities India Expo`, 19 none | Informational | by design on long titles; not a defect |
| A6 | A single `og:image` on all 54 pages | Low | `og-default.png` × 54 |
| A7 | Two `<h2>`s precede the `<h1>` in DOM order on every page | **Not a defect** | both sit inside `hidden` dialogs (accessibility tools, speech widget). Hidden content is excluded from the outline. Verified by byte offset in source. |

## B. Technical SEO

| # | Finding | Status |
|---|---|---|
| B1 | **`robots.txt` `Disallow: /register/` contradicted that page's `noindex`** — a crawler forbidden to fetch the URL can never read the `noindex`, so the address can persist in the index as a bare result | **Real defect** |
| B2 | **`sitemap.xml` stamped `<lastmod>` with the build date on every URL, every build** — all 48 URLs claimed to change whenever anything was rebuilt. Google's documented response to an unreliable `lastmod` is to stop trusting it site-wide | **Real defect** |
| B3 | `http` → `https` | ✅ 1 redirect |
| B4 | `www` → non-`www` | ✅ 1 redirect |
| B5 | Missing trailing slash | ✅ 1 redirect to canonical form |
| B6 | Unknown URL returns a real `404` (not soft-200) | ✅ |
| B7 | `/index.html` serves 200 as well as `/` | Low — canonical consolidates it |
| B8 | Uppercase path `/EXPO/SEMINARS/` returns 404 rather than redirecting | Informational — correct for a case-sensitive origin |
| B9 | Redirect chains / loops | ✅ none beyond the 2 hops for `http://www` |
| B10 | `HSTS`, `X-Content-Type-Options: nosniff`, brotli + gzip precompression | ✅ present |
| B11 | Sitemap excludes all 5 `noindex` pages; no sitemap URL lacks a page | ✅ internally consistent |
| B12 | 3 orphan pages (`404.html`, `/msme-stall-grant/`, `/register/`) | Informational — two are deliberately `noindex` |
| B13 | No `hreflang` | **Not applicable** — the six languages run through a runtime translate widget; there are no alternate URLs to point at. The generator emits `hreflang` only when more than one language is `published && reviewed`, which is correct. |
| B14 | `BUILD_ID = Date.now()` busts the CSS/JS cache on every build even when neither changed | Low — recommendation only |

## C. Structured data

| Type | Pages before | Note |
|---|---|---|
| `Organization` | 54 | complete, with postal address and `@id` |
| `BreadcrumbList` | 52 | absent only on `/` and `404.html` — correct |
| `Event` | 33 | correct dates, venue, status, attendance mode, organizer `@id` |
| `FAQPage` | 16 | valid, though Google withdrew FAQ rich results for most sites in 2023 — harmless, no longer a visible win |
| **`WebSite`** | **0** | **missing — explicitly requested in the brief** |
| `Event.performer` | 0 | 7 named speakers were on `/expo/seminars/` and in no structured data |
| `Event.offers` | 0 | see `SEO-PENDING-ISSUES.md` — cannot be added without publishing prices the organiser withheld |

## D. Performance

Measured LCP **element** (Chrome, 4× CPU throttle, 1.6 Mbps, 412×915):

| Page | LCP | Element |
|---|---|---|
| `/` | 2684 ms | `VIDEO.phhero__vid` → **`/assets/img/hero-poster.webp`** (the video's poster) |
| `/expo/assistive-technology-fest/` | 2492 ms | text node |
| `/programs/` | 2356 ms | `P.lead` — text |

So the home page LCP is an **image** that the browser cannot discover until the `<video>` is laid
out (`preload="none"`), while inner pages are **text**, already covered by the two existing font
preloads. Other diagnostics: `unused-css-rules` 24 KiB (~150 ms), `uses-responsive-images` 57 KiB,
`modern-image-formats` ✅ pass, `uses-text-compression` ✅ pass, `font-display` ✅ pass,
`server-response-time` 10 ms, third-party main-thread time **0 ms** (no third-party scripts at all).

Asset weight: CSS 231 KB raw / **34 KB brotli**; JS 123 KB raw / **34 KB brotli**; 97 referenced
images totalling 8.68 MB (58 JPEG = 5.13 MB, 28 WebP = 3.07 MB, 11 PNG = 0.49 MB); 7 images over
200 KB.

## E. Content and keywords — ownership before

| Target keyword | Owner before |
|---|---|
| Abilities India Expo | `/` ✅ |
| Disability Expo India | `/` ✅ |
| Disability Expo Bengaluru | `/` ✅ |
| Job Fair for Persons with Disabilities | `/expo/job-fair/` ✅ |
| Assistive Technology Exhibition India | **none** |
| Accessibility Exhibition India | **none** |
| Accessible Tourism Expo | **none** |
| Elderly Care Exhibition India | **none** |

No cannibalisation was found: no two pages competed for the same phrase. The problem was the
opposite — four phrases had no competitor at all, including from this site.

## F. Off-page SEO — NOT VERIFIED

No backlink data source is available in this environment. There is no Ahrefs, Majestic, Moz or
Semrush credential, and Google Search Console requires account access that is out of scope.

**No backlink count, referring-domain count, spam score or domain authority figure is given in
this report, because inventing one would be worse than leaving it blank.** Recommendations that
need no account access are in `SEO-PENDING-ISSUES.md`.

---

## Issue count

| Classification | Count |
|---|---|
| Real defects found | 8 |
| Low / cosmetic | 5 |
| Not applicable (correctly already handled) | 3 |
| Instrument artefacts mistaken for defects | 2 |
| Not verifiable in this environment | 1 category (off-page) |
