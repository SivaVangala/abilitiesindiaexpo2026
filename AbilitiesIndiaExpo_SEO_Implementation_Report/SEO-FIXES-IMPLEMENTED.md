# SEO Fixes Implemented

**Date:** 4 December 2026
**Deployed:** **No.** Every change below is local only. Nothing was committed, pushed or published.
**Live site at time of writing:** unchanged.

All fixes are in the **generators**, not in `dist/`. `dist/` is wiped and rewritten on every build,
so a change made there would vanish on the next `node build/build.js`.

---

## Files modified

| File | Change | Visible to a visitor? |
|---|---|---|
| `build/lib.js` | added `webSiteLd()`; added `WebSite` to the JSON-LD graph | No |
| `build/build.js` | replaced build-date `<lastmod>` with a content-hash manifest; removed the `Disallow: /register/` conflict; programme-title length threshold 38 → 32; shortened the `/sponsorship/` description | No |
| `build/pages-b2.js` | added optional `metaTitle` / `metaDesc`; added `speakerPerformers()` and wired it into `Event`; retargeted the `/expo/` hub title and description; shortened the `/msme-stall-grant/` description | No |
| `build/pages-b.js` | shortened the `/accessibility/` title | No |
| `content/experiences.js` | added `metaTitle` / `metaDesc` to 5 programmes | **No** — see note below |
| `qa/run-lighthouse.js` | report an unscored Lighthouse category as `n/a` instead of `0` | No (tooling) |
| `content/page-lastmod.json` | **new file** — the per-page content-hash manifest | No |
| `AbilitiesIndiaExpo_SEO_Implementation_Report/` | **new folder** — this report | No |

**No visible content was changed.** Verified mechanically: the `<h1>` of all 54 pages was captured
before and after and compared — **0 visible headings changed**, while 8 `<title>` tags did. No
template, stylesheet, image, script, route, form or registration link was touched.

> **Why `content/experiences.js` needed a new field rather than an edit.** The two fields this file
> already had are not interchangeable. `title` is metadata — it is read in exactly one place, the
> `<title>` tag. `summary` is **visible**: it is the lead paragraph under the page heading, the card
> text on `/expo/`, *and* the card text on the home page. Retuning a description for search by
> editing `summary` would have silently rewritten approved copy in three places. `metaDesc` leaves
> the visible summary alone.

---

## FIXED

### 1. `WebSite` schema was missing from every page — now on all 54

Requested explicitly in the brief. Added as a node in the existing `@graph`, with `publisher`
pointing at the `Organization` already there rather than repeating it.

```json
{"@type":"WebSite","@id":"https://abilitiesindiaexpo.com/#website",
 "url":"https://abilitiesindiaexpo.com/","name":"Abilities India Expo",
 "inLanguage":"en-IN","publisher":{"@id":"https://abilitiesindiaexpo.com/#organiser"}}
```

**It carries no `SearchAction`, deliberately.** That property is a promise that a query string can
be handed to a working site search. This site has none, so declaring one would point Google at a
URL that 404s. It is left out until a real search exists.

**Verified:** `WebSite` 0 → 54 pages; JSON-LD parse errors 0 → 0.

### 2. `robots.txt` was blocking the page it also told Google to drop

`/register/` carried **both** `Disallow: /register/` in `robots.txt` **and**
`<meta name="robots" content="noindex">`. These contradict each other: a crawler forbidden to
fetch the URL can never read the `noindex` on it, so Google keeps the address indexed as a bare,
description-less result instead of removing it.

Removed the `Disallow`. The `noindex` stays — that is the directive that actually removes a page,
and allowing the crawl is what lets it work. The page is still out of the sitemap.

**Verified:** `robots.txt` now `Allow: /` with no `Disallow`; `/register/` still `noindex`; still 0 occurrences in `sitemap.xml`.

### 3. `<lastmod>` told the same lie on every URL, every build

The sitemap stamped **today's date on all 48 URLs on every build**. Google treats `lastmod` as the
date of the last significant content change; a file where every URL changes date whenever anything
is rebuilt carries no information, and Google's documented response is to stop trusting the field
**for the whole site** — so pages that really did change lose the signal along with those that did not.

Replaced with a persisted content-hash manifest, `content/page-lastmod.json`. Each page's rendered
HTML is hashed; a page keeps its recorded date until its own hash changes. The manifest is a source
file, so it survives the `dist/` wipe and travels with the repo.

**The subtlety that makes or breaks this:** `BUILD_ID` is `Date.now()` and appears in every page as
`site.css?v=…` and `site.js?v=…`. Hashing the raw HTML would mark all 54 pages as changed on every
build — reintroducing the exact bug being fixed. The query string is stripped before hashing.

**Verified both directions:**
- Built twice in a row: manifest and `sitemap.xml` came out **byte-identical** — dates hold steady across rebuilds despite `BUILD_ID` changing.
- Seeded `/venue/` with a stale hash and the date `2026-01-01`, rebuilt: its hash recomputed and its date advanced to `2026-12-04`, while every other page kept its existing date.

### 4. Four target keywords had no page targeting them

Each subject already had a page; none of those pages used the phrase a searcher types. Fixed in
metadata only — the visible headings and copy are untouched.

| Keyword | Owner page | Title before → after |
|---|---|---|
| Assistive Technology Exhibition India | `/expo/assistive-technology-fest/` | `Assistive Technology Fest — Try the Latest Tech, Bengaluru` → `Assistive Technology Exhibition India \| Bengaluru 2026` |
| Accessibility Exhibition India | `/expo/` | `Explore the Expo — Fests, Job Fair, Awards & Seminars` → `Accessibility Exhibition India — Explore the Expo 2026` |
| Accessible Tourism Expo | `/expo/accessible-tourism-fest/` | `Accessible Tourism Fest — Barrier-Free Travel in India` → `Accessible Tourism Expo India — Barrier-Free Travel` |
| Elderly Care Exhibition India | `/expo/elderly-services/` | `Elderly Services — Senior Care, Health & Support` → `Elderly Care Exhibition India — Senior Services 2026` |

The hub `/expo/` takes "accessibility exhibition India" because it is the one page about all fifteen
programmes at once; giving it to a single fest would set it against that fest's own phrase.

**Verified — all 8 target keywords now owned, each by exactly one page's title (no cannibalisation):**

```
 1  Assistive Technology Exhibition India   /expo/assistive-technology-fest/
 1  Accessibility Exhibition India          /expo/
 1  Accessible Tourism Expo                 /expo/accessible-tourism-fest/
 1  Elderly Care Exhibition India           /expo/elderly-services/
 1  Job Fair for Persons with Disabilities  /expo/job-fair/
 1  Disability Expo                         /
```

### 5. Seven named speakers were in no structured data — now `Event.performer`

`/expo/seminars/` lists seven speakers. None appeared in the `Event` node. Added as schema.org
`Person` entries generated from the same data the visible card prints.

**Nothing new is published.** Only `name` and `jobTitle` — no `image`, no `sameAs`, no contact
details. The speakers' phone numbers, inboxes and the one LinkedIn URL that arrived on a CV are
deliberately absent from this site, and a JSON-LD block is still part of the page. Applied
generically: a programme with no speakers list emits no `performer` key.

**Verified:** 7 performers on `/expo/seminars/`; `performer` key absent on `/expo/job-fair/`;
a regex scan of the Event node for any speaker phone, email or LinkedIn handle returns **no match**.

### 6. Home-page LCP preload — **attempted, measured, and REVERTED**

This one is recorded because it did not work, and the measurements are the reason.

The diagnosis was sound. The home page's LCP element is the hero video's poster,
`/assets/img/hero-poster.webp`, measured at **2684 ms** on a throttled mobile profile — and the
`<video>` carries `preload="none"`. So a `<link rel="preload" as="image" fetchpriority="high">`
was added, on the home page only.

**It produced no measurable improvement, in two independent instruments:**

| Measurement | Without preload | With preload |
|---|---|---|
| Lighthouse, 5 runs, performance score | 71, 74 | 71, 72, 69 |
| Lighthouse LCP | 3.1 s, 3.3 s | 3.3 s, 3.0 s, 3.7 s |
| Real-throttle LCP (4× CPU, 1.6 Mbps, 5 runs each, median) | **4356 ms** | **5572 ms** |

The A/B spread is wide enough (2544–5328 ms vs 3908–8028 ms) that the medians do not prove the
preload is *harmful* either. What they do establish is that **there is no benefit to claim.** The
likely reason: the poster is referenced by an element in the initial viewport, so Chrome's
preload scanner already discovers it early — `preload="none"` governs the video *source*, not the
poster. The link was duplicating a fetch the browser was making anyway.

**The change was removed and the site rebuilt without it.** The brief says not to claim a
performance improvement unsupported by test results; shipping an unproven change and writing it up
as a win would have been the same error in a different place.

**Net effect on performance: none claimed, none made.** See `SEO-AFTER-VERIFICATION.md` for why the
performance column of this engagement is reported as *Not Verified*.

### 7. Four titles over 60 characters and two descriptions over 160 — now zero of each

| Page | Was | Now |
|---|---|---|
| `/accessibility/` | 62 | 57 — dropped `2026` from the brand suffix |
| `/expo/medical-tourism-fest/` | 62 | 49 — `metaTitle`, visible heading unchanged |
| `/expo/shopping-fest/` | 62 | 48 — `metaTitle`, visible heading unchanged |
| `/programs/assistive-technology-award/` | 62 | 33 — generator threshold 38 → 32 |
| `/msme-stall-grant/` desc | 164 | 158 |
| `/sponsorship/` desc | 165 | 152 |

The programme-title threshold was arithmetically wrong: the suffix ` | Abilities India Expo 2026`
is 28 characters, so any name longer than 32 overflows 60. The cut-off was 38.

**Verified:** titles >60 **4 → 0**; descriptions >160 **2 → 0**; duplicates still 0.

### 8. QA runner reported an unscored Lighthouse category as a flat `0`

Not a site fix, but it was actively misleading: `/accessibility/` showed `0`, the most alarming
number in the baseline, caused by axe-core crashing inside Lighthouse rather than by anything on
the page. `Math.round(null * 100)` → `0`. Now reported as `n/a`.

---

## NOT APPLICABLE — deliberately not changed

| Item | Why |
|---|---|
| `hreflang` | The six languages are a runtime translate widget; there are no alternate URLs. The generator already emits `hreflang` only when more than one language is `published && reviewed` — correct as written. |
| The two `<h2>`s before the `<h1>` | Both are inside `hidden` dialogs. Hidden content is excluded from the document outline. Moving dialog markup would risk CSS and focus behaviour for no gain. |
| `bf-cache` failures | Caused by the local server's `-c-1` (`no-store`). Production sends `s-maxage=86400`. Fixing a test-harness artefact would have been a fabricated improvement. |
| `/index.html` returning 200 | Already consolidated by a self-referencing canonical to `/`. |
| `FAQPage` on 16 pages | Valid, but Google withdrew FAQ rich results for most sites in 2023. Harmless; removing it would be churn. |
