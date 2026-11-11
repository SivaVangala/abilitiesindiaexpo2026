# Abilities India Expo 2026 — Complete Website Audit

**Site audited:** https://abilitiesindiaexpo.eventtitans.com/ (client preview, `noindex`)
**Date:** 10 November 2026
**Scope:** all 50 live pages · desktop, tablet and mobile · content, UI, UX, accessibility, SEO, functionality, performance, trust
**Type:** audit only — no source file was modified (verified, §14)

---

## 0. Method, and one thing to know first

### The preview matches the source

Before auditing anything I checked that the live preview is actually the current build, because auditing a stale deployment would make every finding unreliable.

| Check | Result |
| --- | --- |
| `assets/css/site.css` live vs local | **identical** (md5 `0ef3a977…`) |
| `assets/js/site.js` live vs local | **identical** (md5 `efa30549…`) |
| Home page HTML | identical apart from two expected lines |

The only HTML differences are the `<meta name="robots" content="noindex, nofollow">` that `tools/publish-preview.sh` injects into the preview, and the cache-busting build stamp (`?v=mwa9noyg` vs `?v=mwa9zcco`). **Findings below therefore map directly onto the source files.**

### How each area was tested

| Area | Method |
| --- | --- |
| Pages | All 50 from `pages.json`, each fetched and parsed; none skipped |
| Accessibility | axe-core (WCAG 2.0/2.1/2.2 A + AA + best-practice) on 50 pages × 2 viewports, asserted only after scroll-reveal animations had settled |
| Mobile | Every page at **360px, 390px, 430px** in real Chrome: document and element geometry, tap targets, clipping, font sizes, gutters, images |
| Text scaling | The site's own A / A+ / A++ / A+++ control at 11 viewport widths, plus 200% browser zoom |
| Reduced motion | `prefers-reduced-motion: reduce` emulated |
| Functionality | Scripted interaction on the live site: menus, filters, accordions, pass chooser, contact form, 404, voice panel, mobile nav |
| SEO | Static parse of all 50 live documents + `robots.txt`, `sitemap.xml`, JSON-LD |
| Links | All 78 unique external URLs requested over the network |
| Performance | Lighthouse (mobile preset) against the live CDN, 6 representative templates |
| Console/network | Error and failed-request capture across all 50 pages, both viewports |

### Five candidate findings were checked and discarded

Recorded so they are not re-raised. None appear in the counts below.

1. **"Doubled words"** (`Exhibit Exhibit`, `business Business`, 8 pages) — 0 occurrences in raw HTML. An artifact of stripping tags between adjacent elements.
2. **"Space before punctuation"** (34 pages) — 0 occurrences in raw HTML. Same artifact.
3. **"Missing space after a full stop"** (`.A`, `.B`, `.C`) — these are the qualification abbreviations `B.A`, `B.Com`, `M.Tech` in separate `<li>` elements.
4. **"Clipped text"** on 5 pages — `p.lead.is-clamped` reporting `scrollWidth` 361 against `clientWidth` 358. A 3px sub-pixel rounding on the deliberate two-line clamp; the full text opens with "Read more".
5. **Two functionality failures in the first test run** — the countdown and the skip link. Both were my own test sequencing (tests sharing a page after scrolling). Re-tested cleanly: countdown renders "39 days until the expo opens"; first Tab reaches the skip link and Enter moves focus to `<main id="main">`. **Both pass.**

---

## 1. Executive summary

**The site is well built and, on the evidence, close to ready. Two issues block launch, and neither is about how the site looks.**

| | |
| --- | --- |
| Pages audited | **50 of 50** |
| Total issues | **26** |
| CRITICAL | **2** |
| HIGH | **5** |
| MEDIUM | **12** |
| LOW | **7** |
| Pages with no page-specific issue | **27 of 50** |
| Pages with a page-specific HIGH or CRITICAL | **1** (`/msme-stall-grant/`) |
| **Overall build quality** | **84 / 100** |
| **Launch readiness** | **FAIL** — 2 blockers |

### Scores

| Category | Score |
| --- | --- |
| Desktop quality | 85 / 100 |
| Mobile quality | 90 / 100 |
| Content quality | 88 / 100 |
| UI | 88 / 100 |
| UX | 72 / 100 |
| Accessibility | 82 / 100 |
| SEO | 70 / 100 |
| Functionality | 85 / 100 |
| Performance | 92 / 100 |
| **Overall (unweighted mean)** | **84 / 100** |

Launch readiness is scored separately and deliberately. The two CRITICAL items are configuration, not code quality — the pages themselves are good — but either one would do real damage on the day of cutover, so the site cannot be called production-ready while they stand.

### What is genuinely strong

Verified, not assumed:

- **Zero accessibility violations.** axe-core found **0** across 50 pages × 2 viewports on the live site. Lighthouse scores accessibility **100** on every page tested.
- **Zero errors.** **0** console errors and **0** failed or 4xx requests across all 50 pages, on both desktop and mobile.
- **Mobile layout is clean.** At 360, 390 and 430px: **0** pages with horizontal scroll, **0** elements past the viewport, **0** text under 12px, symmetric 16/16px gutters on every page.
- **Performance is good on the real CDN.** Lighthouse mobile **91–99**, LCP 2.0–3.0s, CLS 0–0.057, TBT 0–190ms.
- **Markup and metadata are near-perfect.** 50 unique titles, 50 unique descriptions, exactly one `h1` per page, no heading-level jumps, alt text and explicit width/height on all **292** images, canonical on all 50, Open Graph complete, valid JSON-LD (`Organization`, `Event` on 31 pages, `BreadcrumbList` on 48, `FAQPage`), **0** `target="_blank"` without `rel="noopener"`, **0** vague link texts.
- **Reduced motion is honoured properly** — with `prefers-reduced-motion: reduce`, 0 effects are applied and 0 animations run.
- **200% browser zoom causes no horizontal scroll** on any page tested.
- **All seven accessibility controls work**: contrast, spacing, link highlighting, simplified view, motion, text size, colour-vision modes.
- **Terminology is respectful throughout.** No instance of `handicapped`, `crippled`, `wheelchair-bound`, `suffers from`, `the disabled`, `specially abled` or similar anywhere in 50 pages.
- **Client-approved wording is preserved**: "Normal Delegate Pass" and the "Differently abled, Strong, and Independent" seminar title are both intact.

### The weak spots, honestly

The registration journey is the weakest part of the experience: **none of the 15 categories has an online registration path** — every Register panel routes to a phone number or an email address — and **no price is published for the 12 paid categories**. An exhibitor deciding whether to budget for a stall cannot find out what one costs. That is a business decision rather than a defect, but it is what a visitor meets.

The second weak spot is quieter and more serious for this audience: **the site's own text-enlargement control breaks the layout at its two largest settings** on common desktop widths. The feature built specifically for visitors with low vision is the one that produces a horizontal scrollbar.

---

## 2. Issue register

Severity key: **CRITICAL** must be fixed before launch · **HIGH** major impact · **MEDIUM** noticeable · **LOW** minor · **SUGGESTION** optional.

### CRITICAL

#### C1 — Old site URLs have no redirects on the host that actually serves the site

- **Page/element:** whole site, hosting layer
- **Problem:** 41 redirect rules from the previous site exist, but they live in `host/AbilitiesIndiaExpo.Web/Program.cs` (lines 76–100) — an ASP.NET host that the S3 + CloudFront deployment never executes. Tested live: `/about-us/`, `/privacy-policy/`, `/media-coverage/`, `/awards/` all return **404**.
- **Why it matters:** the canonical tags point at `https://abilitiesindiaexpo.com/…`. Against that production domain today, **14 canonical targets return 404** and **25 more 301 to a different path**. At cutover every indexed URL would break and the site would restart from zero in search.
- **Evidence:** 404 — `/accessibility/`, `/accessibility-statement/`, `/expo/`, `/msme-stall-grant/`, `/programs/`, `/programs/assistive-technology-award/`, `/programs/assistive-tech-innovator/`, `/programs/cultural-fest-performer/`, `/programs/seminar-delegate/`, `/programs/shopping-fest-seller/`, `/programs/short-film-entry/`, `/programs/sponsor/`, `/register/`, `/sponsors/`. Redirected elsewhere — `/about/` → `/about-us/`, `/privacy/` → `/privacy-policy/`, `/media/` → `/media-coverage/`, `/expo/awards/` → `/awards/`, and 21 more.
- **Fix:** port the 41 rules into a CloudFront Function or S3 routing rules, then test each old URL returns 301 to the right new one. The map itself is complete and correct; only its location is wrong.
- **Expected result:** every previously indexed URL resolves with a single 301 to its new page.
- **Source:** `host/AbilitiesIndiaExpo.Web/Program.cs:76-100`

#### C2 — A default build on this CDN would show no images at all

- **Page/element:** whole site, Content-Security-Policy
- **Problem:** the CDN sends `img-src 'self' data: <google-translate hosts>`. It does **not** name `https://abilities-india-expo.s3.ap-south-1.amazonaws.com`. `node build/build.js` writes every image URL against that S3 origin by default.
- **Why it matters:** the preview survives only because it was built with the media base emptied, so its images are same-origin (`/assets/img/…`). A default build published to this same CDN would have **every photograph blocked by the browser**. This was verified in an earlier session by replaying the live CSP over a default build: **34 of 34 images on the home page failed, with 68 policy violations on that page alone.**
- **Why it is easy to miss:** `curl` and link checkers both pass, because neither enforces CSP.
- **Fix:** add the S3 origin to `img-src` and `media-src` in the CDN response-headers policy, **or** make the production build use the same-origin asset base the preview uses. Then verify by loading a page and counting broken images.
- **Expected result:** images render regardless of which media base the build uses.
- **Source:** CDN response-headers policy (not in this repository); the hazard is documented in `host/AbilitiesIndiaExpo.Web/Program.cs` around the `Site:MediaOrigin` setting.

### HIGH

#### H1 — The site's own text-size control breaks the layout at its two largest settings

- **Page/element:** all pages; the desktop header navigation
- **Problem:** setting text to A++ or A+++ produces a horizontal scrollbar at several desktop widths.
- **Evidence (home page, measured at each width and each setting):**

| Width | A | A+ | A++ | A+++ |
| --- | --- | --- | --- | --- |
| 1920px | ok | ok | **+65px** | **+223px** |
| 1600px | ok | ok | ok | ok |
| 1440px | ok | ok | ok | ok |
| 1366px | ok | ok | ok | **+70px** |
| 1280px | ok | ok | **+29px** | **+154px** |
| 1200px | ok | ok | **+23px** | **+140px** |
| 1141px | ok | ok | ok | **+52px** |
| ≤1100px | ok | ok | ok | ok |

- The overflowing elements are the main navigation's `li`/`a` items, which sit in a horizontal row above 1141px and do not wrap or collapse as their labels grow.
- **Why it matters:** this control exists for visitors with low vision — precisely the audience the site is built for. The feature that is supposed to help them is the one that produces a sideways scrollbar. Note that **200% browser zoom passes cleanly**, so this is specific to the on-page control.
- **Fix:** allow the desktop nav to wrap or switch to the compact menu once the enlarged labels no longer fit — a container query or a raised breakpoint on `[data-a11y-text="2"]` / `[data-a11y-text="3"]`.
- **Expected result:** no horizontal scroll at any text size at any width.
- **Source:** `assets/css/site.css` (navigation layout rules, `min-width: 1141px`)

#### H2 — Footer navigation links are 22px tall (WCAG 2.2 AA 2.5.8)

- **Page/element:** footer, all 50 pages
- **Problem:** 13 footer links render at 22px high — below the 24×24 CSS px minimum of WCAG 2.2 AA Success Criterion 2.5.8.
- **Evidence at 390px:** `Programs & Registration` 161×22 (49 pages), `Explore the Expo` 111×22 (49), `Sponsors & partners` 135×22 (49), `Visitors` 49×22 (49), `Exhibitors` 67×22 (49), `FAQs` 33×22 (49), `About Us` 61×22 (48), `Ambassadors` 90×22 (48), `Gallery` 47×22 (48), `Accessibility statement` 153×22 (47), `Media coverage` 104×22 (46), `The venue` 69×22 (46), `Contact us` (46). Worst page carries 36 sub-24px targets; 835 across the site at 390px.
- **Why it matters:** these are standalone navigation links in a list, so the specification's exception for inline links inside a sentence does not apply. It is a genuine AA failure on a site whose main claim is accessibility.
- **Note:** **axe does not catch this** — its `target-size` rule is not in the default rule set, and in Lighthouse that audit errors outright. It was found by measuring every interactive element's rectangle.
- **Fix:** `display: inline-flex; min-height: 24px` on `.ftr3__col a` (44px would be better still).
- **Expected result:** every footer link meets the 24px minimum.
- **Source:** `assets/css/site.css`, `.ftr3__col a`

#### H3 — No online registration exists for any of the 15 categories

- **Page/element:** all 15 `/programs/*` pages, Register panel
- **Problem:** every Register panel routes to "call or WhatsApp +91 8848367546 or email info@abilitiesindiaexpo.com". Verified on all 15 pages: none offers an online registration or checkout action.
- **Why it matters:** the "Register" button in the header of all 50 pages promises an action the site cannot complete. For international exhibitors and sponsors in particular, a phone number in India is a high-friction path.
- **Fix:** a business decision. If registration genuinely opens later, relabel the global CTA to match ("Register your interest"), and publish an opening date.
- **Expected result:** the CTA's promise matches what the page can deliver.

#### H4 — No price is published for the 12 paid categories

- **Page/element:** 12 of 15 `/programs/*` pages
- **Problem:** following the instruction to remove ticket prices, the 12 paid categories now carry no price, and no line stating that a fee exists. Only the 3 free categories (Visitor, Job Seeker, Employer) show anything — a "Free" badge.
- **Why it matters:** an exhibitor, sponsor or performer cannot establish that there is a charge, let alone what it is, without contacting the organiser. Combined with H3, the site informs well and converts nothing.
- **Fix:** client decision. `SHOW_FEE_AMOUNTS` in `build/lib.js` restores every amount in one line when the organiser confirms the rates. A middle option is to state that a fee applies and is shown at registration, without the figure.
- **Source:** `build/lib.js`, `SHOW_FEE_AMOUNTS`

#### H5 — Two broken outbound links, and one that cannot be verified

- **Page/element:** `/msme-stall-grant/`
- **Problem:**
  - `http://www.msmedatabank.in/` returns **HTTP 500**.
  - `udyamregistration.gov.in/Government-India/Ministry-MSME-registration.htm` **302s to a "file not found" page**.
  - `my.msme.gov.in/MyMsme/Reg/COM_MatuDomAppForm.aspx` fails TLS chain verification (`UNABLE_TO_VERIFY_LEAF_SIGNATURE`) — **NOT TESTED** conclusively; browsers may still accept it via AIA fetching. Needs one manual click.
- **Why it matters:** the page tells eligible small businesses how to claim a government stall grant. Broken government links on that page undermine the whole offer.
- **Fix:** update or remove the two broken links; verify the third in a browser.

### MEDIUM

| ID | Page / element | Problem | Fix |
| --- | --- | --- | --- |
| M1 | `/programs/job-seeker/` form labels | "Position for which you are applying for?" — doubled preposition | "Position you are applying for" |
| M2 | `/programs/matrimonial-meet/` vs `/programs/achievement-award/` | The same field is "Types of Disabilities" on one page and "Types of disability" on the other; the first is also a plural-of-plural | One spelling: "Type of disability" |
| M3 | `/programs/job-seeker/`, `/programs/matrimonial-meet/` | Three phrasings of one prompt: "If others specify", "If other, kindly specify", "If other please specify" | One phrasing: "If other, please specify" |
| M4 | `/programs/matrimonial-meet/` | "How many members in your family?" — missing verb | "How many members are in your family?" |
| M5 | Footer, all 50 pages | `abilitiesindiaexpo@gmail.com` is shown beside `info@abilitiesindiaexpo.com`. A gmail address next to a domain address weakens credibility with sponsors and government bodies | Show the domain address only, or route gmail to it |
| M6 | 5 pages | Titles over 60 characters: `/accessibility/` (62), `/expo/medical-tourism-fest/` (62), `/expo/shopping-fest/` (62), `/programs/assistive-technology-award/` (62), `/gallery/` (65) | Trim to 60 |
| M7 | `/gallery/` | Title repeats "Abilities India Expo" twice, wasting 20 characters | Drop the duplicate |
| M8 | `/register/`, `/msme-stall-grant/` | Meta descriptions 39 and 164 characters | Bring both into 70–160 |
| M9 | Home page | Five different labels link to `/programs/`: "Programs & Registration", "Register", "Register now", "See all 15 registration categories", "Browse all 15 categories" | Settle on two: a nav label and a CTA label |
| M10 | Home page | The `h1` sentence "Every ability has a place here." repeats verbatim in the footer, so it appears twice on this page | Use a different footer line, or drop it on the home page |
| M11 | `/contact/` | The form has no `action` and no `method`; submission is a JavaScript mailto handoff. With JavaScript off, "Send message" does nothing and the text is lost | Give the form a real `action`, or state that it opens the visitor's email app |
| M12 | `/programs/` | After a text search, clicking the "All" category chip leaves the search term in place — 3 of 15 cards still show, which reads as a broken filter. Verified live: the box still held "exhibitor" | Make "All" clear both filters |
| M13 | `/venue/`, `/accessibility/` | The KTPO photograph is Wikimedia, licensed CC BY-SA 4.0, and carries the required credit line. Removing the credit while keeping the image would breach the licence | Supply an organiser-owned KTPO photograph, or keep the credit. **Client decision** |
| M14 | `/`, `/programs/matrimonial-meet/` | Indian and international digit grouping are mixed: `1,00,000` beside `10,000`; `20,00,001` and `25,00,000` | One convention for an international audience |
| M15 | Sitewide | The event date is written "December" on 36 pages and "Dec" on 33. Long form in prose and short form in chips may be deliberate | Confirm it is intentional, or standardise |
| M16 | 6 of 15 program pages | `assistive-tech-innovator`, `business-meet`, `shopping-fest-seller`, `sponsor`, `workshop`, `seminar-delegate` have no "Registration form" section; the other nine do | Add it, or remove it from all fifteen |
| M17 | `/privacy/` | Describes a Wix-hosted site and Google Analytics that is not installed, and does not disclose the Google Translate transfer that does occur | Legal review — **client decision** |
| M18 | `/refund/` | Refund terms were flagged as self-contradictory in the 7 November audit and are unchanged | Legal review — **client decision** |

### LOW

| ID | Page / element | Problem |
| --- | --- | --- |
| L1 | Footer + header, all pages | The social icon is the Twitter bird and the URLs are `twitter.com`; the platform is X. The accessible name already reads "X (Twitter)", so only the icon and URL are stale |
| L2 | `/privacy/`, `/msme-stall-grant/` | Four outbound links still use `http://`; all four redirect to HTTPS, so they can be updated in place |
| L3 | `/exhibitors/`, `/programs/cultural-fest-performer/`, `/terms/` | Spelling outliers against British spelling used elsewhere: "organizations", "Programme", "License" |
| L4 | `/programs/job-seeker/`, `/msme-stall-grant/` | "Kindly" — Indian-English business register that reads oddly to an international audience |
| L5 | Footer, all pages | Instagram and Facebook links each take a 301 hop (`instagram.com` → `www.instagram.com`; the Facebook `profile.php?id=` URL → its vanity URL) on 100 link instances |
| L6 | CDN | `Strict-Transport-Security: max-age=31536000` carries neither `includeSubDomains` nor `preload` |
| L7 | `/register/` | Both `Disallow`ed in `robots.txt` and marked `noindex` — the Disallow prevents the noindex ever being read |

### SUGGESTION

- **S1** — 58 of 94 media files are still JPEG or PNG; converting to WebP would cut weight further. Total media is 14.8MB, of which a single 7.8MB video is `preload="none"` with a poster and is never downloaded on load.
- **S2** — No image uses `srcset`/`sizes`. Live performance is already 91–99, so this is now an optimisation rather than a defect.
- **S3** — `/terms/` is 66 paragraphs across 38 sections. It does have an in-page table of contents; consider a sticky version on desktop.

---

## 3. Page-by-page results

Two issues affect nearly every page and are counted once in §2 rather than repeated per row: the **22px footer links** (H2) and the **registration state** (H3/H4). Every page also passes these checks, which are not repeated per row: no horizontal scroll at 360/390/430, exactly one `h1`, no heading jumps, alt text and dimensions on every image, canonical present, Open Graph complete, no console errors, no failed requests.

**27 of 50 pages carry no page-specific issue at all.**

| Page | Score | Page-specific issues |
| --- | --- | --- |
| `/msme-stall-grant/` | 72 | **HIGH** 2 broken government links; description 164 chars; three currency notations; "Kindly" |
| `/programs/matrimonial-meet/` | 74 | "Types of Disabilities"; "How many members in your family?"; "If other please specify"; lakh-style income bands |
| `/programs/job-seeker/` | 81 | "Position for which you are applying for?"; two phrasings of the same prompt |
| `/` | 83 | `h1` sentence repeats in the footer; five labels link to `/programs/` |
| `/accessibility/` | 83 | CC BY-SA credit on the KTPO photograph; title 62 chars |
| `/programs/assistive-tech-innovator/` | 86 | No "Registration form" section |
| `/programs/business-meet/` | 86 | No "Registration form" section |
| `/programs/shopping-fest-seller/` | 86 | No "Registration form" section |
| `/programs/sponsor/` | 86 | No "Registration form" section |
| `/programs/workshop/` | 86 | No "Registration form" section |
| `/programs/seminar-delegate/` | 86 | No "Registration form" section (it has the pass chooser instead) |
| `/programs/achievement-award/` | 88 | "Types of disability" — differs from the matrimonial page |
| `/programs/assistive-technology-award/` | 88 | Title 62 chars |
| `/privacy/` | 88 | Describes a Wix host and uninstalled analytics; 4 `http://` links |
| `/terms/` | 89 | "License"/"license"; www/non-www inconsistency in imported text |
| `/gallery/` | 90 | Title 65 chars, brand repeated twice |
| `/register/` | 90 | Description 39 chars; both Disallowed and noindex |
| `/refund/` | 90 | Refund terms flagged as self-contradictory, unchanged |
| `/venue/` | 90 | CC BY-SA credit on the venue photograph |
| `/expo/medical-tourism-fest/` | 90 | Title 62 chars |
| `/expo/shopping-fest/` | 90 | Title 62 chars |
| `/exhibitors/` | 91 | "organizations" — US spelling |
| `/programs/cultural-fest-performer/` | 91 | "Programme" — spelt "program" elsewhere |
| `/programs/visitor/` · `/programs/exhibitor/` · `/programs/employer/` · `/programs/short-film-entry/` | 91 | — |
| `/404.html` · `/about/` · `/accessibility-statement/` · `/ambassadors/` · `/contact/` · `/expo/` and its 14 sub-pages · `/faq/` · `/media/` · `/sponsors/` · `/visitors/` | 93 | — |

*(`/contact/` additionally carries M11, the no-JavaScript form gap — counted in §2.)*

---

## 4. Mobile responsiveness report — 360 / 390 / 430px

**This is the strongest area of the site.** 150 page renders produced no overflow, no clipping and no unreadable text.

| Check | 360px | 390px | 430px |
| --- | --- | --- | --- |
| Pages with horizontal scroll | **0 / 50** | **0 / 50** | **0 / 50** |
| Elements past the viewport | **0** | **0** | **0** |
| Text rendered under 12px | **0** | **0** | **0** |
| Clipped text (real) | **0** | **0** | **0** |
| Content gutters (left / right) | 16 / 16 | 16 / 16 | 17 / 16 |
| Sub-24px tap targets (worst page) | 36 | 36 | 36 |
| Broken or badly upscaled images | 0 | 0 | 0 |

Checklist results: hamburger opens and closes the nav and responds to Escape; the four accessibility tools dock into the open menu; hero text, dates, venue and CTA are all visible without awkward scrolling; cards stack to a single column; buttons are 48px tall with 16px labels; the sticky header and the right-edge accessibility dock do not cover text at any width; the display dialog and menu panel both fit and trap focus; the facts ribbon sits below the hero with no overlap.

The only mobile defect is **H2, the 22px footer links**.

---

## 5. Accessibility

| Check | Result |
| --- | --- |
| axe-core, 50 pages × 2 viewports | **0 violations** |
| Lighthouse accessibility | **100** on every page tested |
| Keyboard: skip link | Passes — first Tab reaches it, Enter moves focus to `<main>` |
| Keyboard: menus and dialogs | Mega menu, mobile menu and display dialog all open, trap focus and close on Escape |
| Focus indicators | Present and visible |
| Image alt text | 292 of 292 images have `alt` |
| Form labels | All inputs labelled |
| Heading hierarchy | One `h1` per page, no level jumps, across all 50 |
| Colour contrast | No violations after animations settle |
| Reduced motion | Honoured — 0 effects applied, 0 animations running |
| 200% browser zoom | No horizontal scroll |
| Text resizing (site control) | **FAILS at A++ and A+++ on desktop — see H1** |
| Touch targets | **FAILS — 13 footer links at 22px, see H2** |
| Language switching | Works; English ⇄ Malayalam ⇄ Tamil round trip verified |
| Voice assistance | Panel opens, carries its own mic, survives navigation with the mic focused |
| Accessibility controls | All 7 work: contrast, spacing, links, simplified, motion, text size, colour-vision |
| Screen reader (manual) | **NOT TESTED** — automated checks only; a manual NVDA/VoiceOver pass is still advisable |

---

## 6. SEO

On-page SEO is excellent. The problems are at the hosting and launch layer.

| Check | Result |
| --- | --- |
| Unique titles / descriptions | 50 / 50 unique, no duplicates |
| Title length | 45 within 60 chars; **5 over** (M6) |
| Description length | 47 within 70–160; **2 outside** (M8) |
| H1/H2/H3 hierarchy | Clean on all 50 |
| Canonical URLs | Present on all 50 — **but see C1**, 39 of them do not resolve correctly on the production domain |
| Sitemap | 44 URLs, correctly excluding the 6 noindex pages |
| robots.txt | Preview-wide `Disallow: /` — correct for a preview |
| Structured data | Valid JSON-LD; `Organization`, `Event` (31 pages), `BreadcrumbList` (48), `FAQPage` |
| Internal linking | 0 broken internal links |
| Image alt attributes | 292 / 292 |
| Open Graph / Twitter | Complete on all 50 |
| Duplicate / thin content | None; thinnest page is 468 words |
| Lighthouse SEO score | **69 on every page — this is the preview's deliberate `noindex`, not a defect.** The only failing audit is `is-crawlable` |

---

## 7. Functionality

| Feature | Result |
| --- | --- |
| Desktop mega menu | PASS — opens, `aria-expanded` flips, Escape closes |
| Mobile menu | PASS — opens, closes, Escape works, tools dock in |
| Skip link | PASS |
| Back to top | PASS |
| Countdown | PASS — "39 days until the expo opens" |
| FAQ accordions | PASS |
| Programs search | PASS — 15 cards narrow correctly, state kept in the URL |
| Programs "All" chip | **FAIL (M12)** — does not clear the text search |
| Programs empty state | PASS |
| Seminar pass chooser | PASS — correctly disabled until the selection is complete, then enables |
| Contact form validation | PASS — blocks empty submit, marks fields invalid |
| Contact form without JavaScript | **FAIL (M11)** — `action=NONE method=NONE` |
| 404 route | PASS — HTTP 404 with the styled page |
| Voice panel mic | PASS — present and visible inside the panel |
| Internal links | PASS — 0 broken |
| External links | **2 broken (H5)**, 1 unverifiable |
| Console errors | **0** across 50 pages |
| Failed / 4xx requests | **0** across 50 pages |
| Registration / payment | **NOT TESTED** — no online path exists, and no real registration was attempted |
| Email delivery | **NOT TESTED** — no message was sent |

---

## 8. Performance (live CDN)

Lighthouse, mobile preset, against the live preview:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | **91** | 100 | 100 | 69¹ | 3.0s | 0 | 190ms |
| `/programs/` | **97** | 100 | 100 | 69¹ | 2.2s | 0.02 | 140ms |
| `/programs/visitor/` | **99** | 100 | 100 | 69¹ | 2.0s | 0.042 | 0ms |
| `/expo/assistive-technology-fest/` | **94** | 100 | 100 | 69¹ | 2.7s | 0.045 | 140ms |
| `/accessibility/` | **98** | not scored² | 100 | 69¹ | 2.0s | 0.057 | 80ms |
| `/contact/` | **98** | 100 | 100 | 69¹ | 2.0s | 0.019 | 70ms |

¹ SEO 69 is entirely the preview's `noindex` (`is-crawlable`). Not a defect.
² Five axe audits errored inside Lighthouse on this page, so the category has no score. The project's own runner prints that as `0`, which is a bug in `qa/run-lighthouse.js:18`, not a result for the page. It passes the standalone axe run with zero violations.

Brotli is served, assets are cached, and no resource fails. **Correction to the 7 November audit:** that run reported Lighthouse 61–84 and LCP 4.1–4.8s. Those figures were measured against a local server on a machine Lighthouse itself flagged as slower than its reference device. The live CDN figures above supersede them.

---

## 9. Trust and professionalism

Read as each audience:

- **A person with a disability** — well served. Respectful language throughout, a genuine accessibility toolkit, free entry clearly stated, free on-site support named. The two accessibility defects (H1, H2) matter most to exactly this reader.
- **A parent or family member** — clear. Dates, venue, what is free, what support exists.
- **A job seeker** — good: Job Fair is free, registration fields listed. Let down by the wording defects (M1, M3) on the page aimed at them.
- **An employer** — clear and free, but no online registration (H3).
- **An exhibitor** — the weakest journey. No stall price (H4), no online booking (H3), and 6 of the program pages lack the form-preview section their siblings have (M16).
- **A sponsor** — "Packages are shared on enquiry" is honest, but the page offers no indication of scale or tiers.
- **A first-time visitor** — the purpose of the expo is clear within one screen; dates, venue and the 15 ways to take part are all immediately visible.
- **The organiser** — the gmail address in the footer (M5) is the single most visible credibility leak.

---

## 10. Images and media

| Check | Result |
| --- | --- |
| Broken images | **0** of 292 |
| Missing alt text | **0** |
| Missing width/height | **0** — no layout shift from images |
| Badly upscaled images | 0 at mobile widths |
| Total media weight | 14.8MB across 94 files, of which one 7.8MB video is poster-gated with `preload="none"` |
| Formats | 36 WebP, 45 JPEG, 12 PNG, 1 MP4 |
| Lazy loading | Applied everywhere except the logo and the hero, which is correct |
| Misleading imagery | **None found.** The AI-generated hero and its "AI-generated illustrative image" label have both been removed; the home page now uses a real photograph from the 1st Edition |
| Licensing | The KTPO photograph is CC BY-SA 4.0 and carries its required credit (M13) |

---

## 11. Top 20 corrections in priority order

See `ABILITIES_INDIA_EXPO_PRIORITY_FIXES.md` for the full list with effort estimates.

1. Port the 41 redirect rules onto the CDN (C1)
2. Add the S3 media origin to the CDN `img-src`, or build production same-origin (C2)
3. Point `/abilities-international-expo` at a page that exists (part of C1)
4. Fix the text-size control's desktop overflow (H1)
5. Give footer links a 24px minimum target height (H2)
6. Fix the two broken government links on `/msme-stall-grant/` (H5)
7. Decide and publish the registration path (H3)
8. Decide whether a fee indication is published for the 12 paid categories (H4)
9. Fix the four form-label wording defects (M1–M4)
10. Remove the gmail.com address from the footer (M5)
11. Make the "All" chip clear the text search (M12)
12. Give the contact form a no-JavaScript path (M11)
13. Settle the venue photograph licence question (M13)
14. Trim the 5 over-long titles and the duplicated brand in the Gallery title (M6, M7)
15. Fix the two out-of-range meta descriptions (M8)
16. Reduce the five `/programs/` CTA labels to two (M9)
17. Give the six program pages the "Registration form" section their siblings have (M16)
18. Settle one digit-grouping convention (M14)
19. Replace the Twitter bird icon and `twitter.com` URLs with X (L1)
20. Resolve `/register/` being both Disallowed and noindex (L7)

---

## 12. What could not be tested

Reported as NOT TESTED rather than assumed to pass.

| Item | Why |
| --- | --- |
| Production `abilitiesindiaexpo.com` | Still serving the previous site. Its URL structure *was* probed, because that determines C1 |
| Registration and payment completion | No online path exists; no real registration attempted, per the audit rules |
| Contact form delivery | The form hands off to the visitor's mail client; no message was sent |
| Screen reader behaviour | Automated checks only. A manual NVDA/VoiceOver pass is still advisable |
| The five machine-translated languages | Hindi, Kannada, Malayalam, Tamil, Telugu. The build reports **0 reviewed translated pages**; the on-page Google translation was exercised but its output was not reviewed by a speaker |
| `linkedin.com/in/simon-george-02156870` | Returns HTTP 999 — LinkedIn blocks automated requests. Needs one manual click |
| `my.msme.gov.in` TLS chain | Node rejects the leaf signature; browsers may accept it via AIA fetching. Needs one manual check |
| Indexing and rankings | Not claimed either way — the preview is `noindex` by design |
| Version A | Out of scope and not present in this repository |

---

## 13. Technical notes for the development team

| File | Note |
| --- | --- |
| `host/AbilitiesIndiaExpo.Web/Program.cs:76-100` | The 41-rule redirect map, on a host the deployment does not run (C1). One target, `/international-expo/`, has no page |
| CDN response-headers policy | `img-src` omits the S3 media origin (C2) |
| `assets/css/site.css` | Desktop nav does not reflow at the larger text settings (H1); `.ftr3__col a` needs a 24px minimum height (H2) |
| `build/lib.js` | `SHOW_FEE_AMOUNTS` controls every published price in one place (H4) |
| `build/pages-b5.js:30,43,44,56,57` | The four form-label wording defects (M1–M4) |
| `qa/run-lighthouse.js:18` | Prints an un-scored Lighthouse category as `0`, which misreads as a failure |
| `qa/run-qa.js` | Good harness — axe, 320px reflow, keyboard, links, hygiene, all asserted after animations settle. It cannot see target size, layout quality, or anything host-level; those three classes produced C1, C2 and H2 |

---

## 14. Verification: no source file was modified

This audit was read-only. All analysis ran against fetched copies of the live site and against scripts held outside the repository.

- Working tree before the audit: **25 tracked files modified, 34 untracked** — all pre-existing, from the change work in earlier sessions.
- Working tree after the audit: **unchanged**, apart from the two report files this audit was asked to produce (`ABILITIES_INDIA_EXPO_COMPLETE_AUDIT.md`, `ABILITIES_INDIA_EXPO_PRIORITY_FIXES.md`).
- No content, CSS, JavaScript, HTML, configuration, image or server setting was touched. Nothing was committed, pushed or deployed. No CloudFront or S3 policy was changed. No ticket price or registration setting was altered.
- Client-approved wording verified intact: **"Normal Delegate Pass"** (1 occurrence) and the **"Differently abled, Strong, and Independent"** seminar title.

---

## 15. Final verdict

**Is the website ready for client presentation?** Yes. Show it. The two blockers are invisible on the preview and the pages themselves are good.

**Is it ready for production?** **No** — not until C1 and C2 are resolved. Both are configuration, both are an afternoon's work, and both would do serious damage if missed: one loses the site's entire search history, the other can ship a site with no images.

**Is the mobile experience professional?** Yes. 150 renders at 360/390/430 with no overflow, no clipping and nothing unreadable is better than most commercial event sites manage.

**Are all important features working?** Every feature that exists works, with two exceptions (M11, M12). The gap is that **online registration does not exist** — a business state, clearly labelled, not a broken feature.

**What prevents a 9/10?** Four things, in order: the hosting configuration (C1, C2); the two accessibility defects that hit this site's own audience hardest (H1, H2); the registration journey that informs but cannot convert (H3, H4); and a short tail of content inconsistencies that are each small but collectively read as inattention (M1–M4, M6–M9, M14, M15).
