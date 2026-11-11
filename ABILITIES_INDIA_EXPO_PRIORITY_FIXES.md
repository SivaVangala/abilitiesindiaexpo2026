# Abilities India Expo 2026 — Prioritised Fix List

**Companion to:** `ABILITIES_INDIA_EXPO_COMPLETE_AUDIT.md`
**Date:** 10 November 2026
**Audited:** https://abilitiesindiaexpo.eventtitans.com/ — all 50 pages, verified identical to the current source
**Status:** proposed only. Nothing has been changed. No approval is implied by this list.

---

## Summary

| Severity | Count | Meaning |
| --- | --- | --- |
| CRITICAL | 2 | Blocks launch. Fix before cutover |
| HIGH | 5 | Major impact on users or professionalism |
| MEDIUM | 12 | Noticeable quality or usability issue |
| LOW | 7 | Minor improvement |
| SUGGESTION | 3 | Optional |
| **Total** | **26** | |

**Nine items need a client or legal decision, not a developer.** They are marked ⚑ and are listed separately in §4 so they can be sent on without blocking the build work.

Rough effort for everything a developer can act on alone: **about two days**, of which the two blockers are roughly half a day.

---

## 1. Fix before launch (CRITICAL)

### 1. Port the redirect map onto the CDN — C1
**~2–3 h · SEO · blocks launch**

41 redirect rules from the old site live in `host/AbilitiesIndiaExpo.Web/Program.cs:76-100`, an ASP.NET host the S3 + CloudFront deployment never runs. Tested live: `/about-us/`, `/privacy-policy/`, `/media-coverage/` and `/awards/` all return 404.

Against the production domain, **14 canonical targets 404 and 25 more redirect to a different path**. At cutover every indexed URL breaks.

- Port the 41 rules into a CloudFront Function or S3 routing rules.
- Test each old URL returns a single 301 to the right new page.
- **Also fix:** `/abilities-international-expo` currently points at `/international-expo/`, which the build does not generate — a 301 into a 404. It is the only one of 41 targets with no page.

**Done when:** every old URL resolves with one 301, and no canonical target 404s.

### 2. Make the CDN's image policy match the build — C2
**~30 min · blocks launch**

The CDN's `Content-Security-Policy` sets `img-src 'self' data: <google-translate hosts>` and does not name `https://abilities-india-expo.s3.ap-south-1.amazonaws.com`. `node build/build.js` writes every image URL against that S3 origin by default.

The preview survives only because it was built with the media base emptied. A default build on this CDN would have **every photograph blocked** — verified by replaying the live policy over a default build: 34 of 34 home-page images failed, 68 violations on that page alone.

Either:
- add the S3 origin to `img-src` and `media-src` in the CDN response-headers policy, **or**
- make the production build use the same-origin asset base the preview uses.

**Done when:** a page is loaded in a browser and 0 images are broken. `curl` and link checkers cannot verify this — neither enforces CSP.

---

## 2. High priority

### 3. Fix the text-size control's desktop overflow — H1
**~2 h · accessibility**

The site's own A++ and A+++ settings produce a horizontal scrollbar at several desktop widths. Measured on the home page:

| Width | A++ | A+++ |
| --- | --- | --- |
| 1920px | +65px | +223px |
| 1366px | ok | +70px |
| 1280px | +29px | +154px |
| 1200px | +23px | +140px |
| 1141px | ok | +52px |

The overflowing elements are the main navigation's items, which sit in a horizontal row above 1141px and neither wrap nor collapse as labels grow. 200% browser zoom passes cleanly, so this is specific to the on-page control.

This matters more than its severity suggests: the feature exists for visitors with low vision, and it is the feature that breaks for them.

**Fix:** let the desktop nav wrap, or switch to the compact menu, once enlarged labels no longer fit — a container query, or a raised breakpoint under `[data-a11y-text="2"]` and `[data-a11y-text="3"]`.
**Done when:** no horizontal scroll at any text size at any width.

### 4. Give footer links a 24px minimum target height — H2
**~20 min · accessibility · WCAG 2.2 AA 2.5.8**

13 footer links render 22px tall on 46–49 pages each — below the 24×24 CSS px minimum. They are standalone navigation links in a list, so the inline-text exception does not apply. Worst page carries 36 sub-24px targets.

**Fix:** `display: inline-flex; min-height: 24px` on `.ftr3__col a` in `assets/css/site.css`. 44px would be better.
**Note:** axe does not catch this — `target-size` is not in its default rule set and the Lighthouse audit errors. Only direct measurement finds it.
**Done when:** every footer link measures at least 24px tall at 360, 390 and 430px.

### 5. Fix the broken government links — H5
**~20 min · functionality · `/msme-stall-grant/`**

- `http://www.msmedatabank.in/` returns **HTTP 500**
- `udyamregistration.gov.in/Government-India/Ministry-MSME-registration.htm` **302s to a "file not found" page**
- `my.msme.gov.in/MyMsme/Reg/COM_MatuDomAppForm.aspx` fails TLS chain verification — **needs one manual browser check**, browsers may accept it

This page tells small businesses how to claim a government stall grant; broken government links there undermine the offer.

### 6. ⚑ Decide the registration path — H3
**Client decision**

None of the 15 categories has an online registration path. Every Register panel routes to a phone number or email. The "Register" button in the header of all 50 pages promises an action the site cannot complete.

If registration opens later, relabel the global CTA ("Register your interest") and publish an opening date.

### 7. ⚑ Decide whether a fee indication is published — H4
**Client decision**

The 12 paid categories now carry no price and no statement that a fee exists. An exhibitor or sponsor cannot establish there is a charge without contacting the organiser.

`SHOW_FEE_AMOUNTS` in `build/lib.js` restores every amount in one line. A middle option is to state that a fee applies and is shown at registration, without the figure.

---

## 3. Medium priority

| # | Fix | Effort | File |
| --- | --- | --- | --- |
| 8 | **Four form-label defects** — "Position for which you are applying for?" → "Position you are applying for"; one spelling of "Type of disability"; one phrasing of "If other, please specify"; "How many members **are** in your family?" | 20 min | `build/pages-b5.js:30,43,44,56,57` |
| 9 | **Remove the gmail.com address** from the footer, or route it to the domain address | 10 min | `content/site.js` |
| 10 | **"All" chip should clear the text search** on `/programs/` — it currently leaves the term in place and shows 3 of 15 cards, reading as a broken filter | 15 min | `assets/js/site.js` |
| 11 | **Contact form needs a no-JavaScript path** — `action=NONE method=NONE`; with JS off the message is silently lost | 1 h | `build/lib.js`, `/contact/` |
| 12 | **Trim 5 over-long titles** (`/accessibility/`, `/expo/medical-tourism-fest/`, `/expo/shopping-fest/`, `/programs/assistive-technology-award/` at 62; `/gallery/` at 65) **and drop the duplicated brand** in the Gallery title | 20 min | page definitions |
| 13 | **Fix 2 meta descriptions** — `/register/` is 39 chars, `/msme-stall-grant/` is 164 | 10 min | page definitions |
| 14 | **Reduce five `/programs/` CTA labels to two** — currently "Programs & Registration", "Register", "Register now", "See all 15 registration categories", "Browse all 15 categories" | 30 min | `build/lib.js`, `build/home-b.js` |
| 15 | **Give six program pages the "Registration form" section** their nine siblings have (`assistive-tech-innovator`, `business-meet`, `shopping-fest-seller`, `sponsor`, `workshop`, `seminar-delegate`) | 1 h | `build/pages-b5.js` |
| 16 | **One digit-grouping convention** — `1,00,000` sits beside `10,000`; `20,00,001` and `25,00,000` elsewhere | 30 min | `content/` |
| 17 | **Confirm the date format is deliberate** — "December" on 36 pages, "Dec" on 33. Long form in prose and short in chips may be intentional | 15 min | — |
| 18 | **Home page: `h1` sentence repeats in the footer**, so "Every ability has a place here." appears twice on that page | 15 min | `build/lib.js` footer |
| 19 | ⚑ **Venue photograph licence** — see §4 | client | — |
| 20 | ⚑ **Privacy policy** — see §4 | legal | — |
| 21 | ⚑ **Refund policy** — see §4 | legal | — |

---

## 4. ⚑ Needs a client or legal decision

These are listed so they can be sent on without holding up development. None should be actioned by a developer alone.

| # | Item | The constraint |
| --- | --- | --- |
| D1 | **Registration path** (H3) | Does online registration open? When? Until then the global "Register" CTA over-promises |
| D2 | **Fee visibility** (H4) | 12 paid categories publish no price and no indication a fee exists |
| D3 | **Venue photograph** (M13) | The KTPO image on `/venue/` and `/accessibility/` is Wikimedia, CC BY-SA 4.0. **The credit is a licence condition, not a style choice** — removing it while keeping the image would breach the licence. Three ways out: supply an organiser-owned KTPO photograph; drop the photograph (the page keeps map, address, directions, accessibility detail); or keep the credit. A Kochi gallery photo is not an option — it would show the wrong venue |
| D4 | **Privacy policy** (M17) | Describes a Wix-hosted site and Google Analytics that is not installed, and does not disclose the Google Translate transfer that does occur |
| D5 | **Refund policy** (M18) | Flagged as self-contradictory on 7 November, unchanged |
| D6 | **Five machine-translated languages** | Hindi, Kannada, Malayalam, Tamil, Telugu. The build reports **0 reviewed translated pages**. Publish reviewed, or withdraw until reviewed |
| D7 | **Visitor-number claim** | `1,00,000+ Expected visitors` on the home page against `50,000+` on the visitors page — flagged 7 November, unresolved |
| D8 | **"World No. 1" wheelchair tennis, 2006** | Published on the organiser's instruction. Public sources show a career-best singles ranking of No. 17 (25 June 2007). Keep a source on file |
| D9 | **Counters not labelled "expected"** | The numbers band reads as achieved figures for an event that has not happened |

---

## 5. Low priority and optional

| # | Item | Effort |
| --- | --- | --- |
| 22 | Replace the Twitter bird icon and `twitter.com` URLs with X (the accessible name already says "X (Twitter)") | 20 min |
| 23 | Update 4 outbound `http://` links to `https://` — all four already redirect | 10 min |
| 24 | Spelling outliers: "organizations" (`/exhibitors/`), "Programme" (`/programs/cultural-fest-performer/`), "License" (`/terms/`) | 15 min |
| 25 | "Kindly" on `/programs/job-seeker/` and `/msme-stall-grant/` — reads oddly to an international audience | 10 min |
| 26 | Point the Instagram and Facebook links at their final URLs, saving a 301 hop on 100 link instances | 10 min |
| 27 | Add `includeSubDomains` (and consider `preload`) to the HSTS header | 10 min |
| 28 | Resolve `/register/` being both `Disallow`ed and `noindex` — the Disallow prevents the noindex being read | 5 min |
| S1 | Convert the remaining 58 JPEG/PNG media files to WebP | 1–2 h |
| S2 | Add `srcset`/`sizes` to hero and card images — an optimisation now, not a defect, given live scores of 91–99 | 3–4 h |
| S3 | Make the `/terms/` table of contents sticky on desktop | 1 h |

---

## 6. Suggested order of work

**Before cutover — about half a day**
1. Redirect map onto the CDN (#1), including the `/international-expo/` target
2. CDN image policy (#2) — then load a page and count broken images

**The same week — about a day**
3. Text-size overflow (#3)
4. Footer tap targets (#4)
5. Broken government links (#5)
6. Form-label defects (#8)
7. Footer gmail address (#9)
8. "All" chip (#10)

**Before the next client review — about half a day**
9. Titles and descriptions (#12, #13)
10. CTA labels (#14)
11. Contact form fallback (#11)
12. Six missing form sections (#15)

**Send now, independent of development**
13. The nine ⚑ decisions in §4

---

## 7. Do not change

Verified intact and confirmed as client-approved:

- **"Normal Delegate Pass"** — 1 occurrence, preserved
- **"Differently abled, Strong, and Independent"** — the organiser's own seminar title
- **Page and section headings** — including "Assistive Technology" and "Seminars"
- **RPwD Act 2016 statutory categories** — "Leprosy cured persons", "Acid attack victims" are the legally correct wording
- **The CC BY-SA credit** on the KTPO photograph, unless the photograph itself is replaced (D3)

---

## 8. Scope of this audit

Audit only. No source file, image, configuration, server setting, CloudFront or S3 policy, ticket price or registration setting was modified. Nothing was committed, pushed or deployed. The only files created are this document and `ABILITIES_INDIA_EXPO_COMPLETE_AUDIT.md`.

Items reported as **NOT TESTED** rather than assumed to pass: production domain behaviour, registration and payment completion, contact form delivery, manual screen-reader behaviour, the five machine-translated languages, the LinkedIn profile link (HTTP 999 bot block), and the `my.msme.gov.in` TLS chain.
