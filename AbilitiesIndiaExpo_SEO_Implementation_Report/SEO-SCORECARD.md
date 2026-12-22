# SEO Scorecard

**Site:** https://abilitiesindiaexpo.com/ · **Date:** 4 December 2026 · **Deployed:** No — local only

## How to read this

Every row gives a **measured** before/after figure first. The `/10` values are a stated
assessment built from those measurements, not a tool output — no tool produces a single SEO score
for a site. Where nothing could be measured, the row says **Not Verified** rather than carrying a
number.

| Category | Before | After | Status |
|---|---|---|---|
| **On-page SEO** | 54/54 titles, descriptions, canonicals, OG, one-H1. **4 titles >60 chars, 2 descriptions >160** | 54/54 maintained. **0 titles >60, 0 descriptions >160** | **IMPROVED** · 8.7 → 9.7 |
| **Technical SEO** | `robots.txt` **contradicted** the `noindex` on `/register/`; `<lastmod>` **falsified on all 48 URLs every build** | Conflict removed; `<lastmod>` driven by a persisted content hash, verified stable across rebuilds and responsive to real change | **IMPROVED** · 7.5 → 9.5 |
| **Content SEO** | 0 thin pages, 0 duplicate titles/descriptions, all content server-rendered | Unchanged — visible copy byte-identical on all 54 pages | **MAINTAINED** · 9.0 |
| **Keyword optimisation** | **4 of 8** target keywords had an owning page | **8 of 8**, each owned by exactly one page's title, no cannibalisation | **IMPROVED** · 5.0 → 9.5 |
| **Image SEO** | 304 images: **0** missing `alt`, **0** missing `width`/`height`, `modern-image-formats` passes | Identical — 97 distinct images, none added, removed or re-encoded | **MAINTAINED** · 9.0 |
| **Mobile SEO** | Reflow failures @320px **0**; viewport on 54/54; CLS 0–0.042 | Unchanged — 0 reflow failures, 54/54 viewport | **MAINTAINED** · 9.5 |
| **Performance SEO** | Lighthouse mobile 78–95; LCP 2.4–3.3 s; CLS ≤0.042 | **Not Verified** — see note below | **NOT VERIFIED** |
| **Structured Data** | 4 types, 209 nodes. **`WebSite` absent on all 54 pages**; 7 speakers in no schema | 5 types. `WebSite` on 54/54; 7 speakers as `Event.performer`; **0 required-property violations across 209 nodes** | **IMPROVED** · 7.5 → 9.3 |
| **Indexing** | 48/48 sitemap URLs correct, 5 `noindex` pages correctly excluded — but `/register/` was uncrawlable *and* `noindex`, so the directive could never be honoured | Crawl allowed, `noindex` now effective; sitemap XML valid, no duplicates, all absolute HTTPS | **IMPROVED** · 8.0 → 9.6 |
| **Backlinks** | **Not Verified** | **Not Verified** | **NOT VERIFIED** — no backlink data source available in this environment |

---

## Why Performance is "Not Verified"

A performance figure is reported only if it can be defended, and by the end of this engagement the
measurement environment could not defend one.

The baseline (home: 78, TBT 480 ms) and the later runs (69–74, TBT 670–960 ms) were taken on the
same machine in **different load states** — many Chrome instances had been started for the audit
in between. The gap appears on pages that were **not touched at all**, which is the proof that it
is environmental: no change in this engagement added a single byte of JavaScript, and Total
Blocking Time measures main-thread JavaScript.

The one deliberate performance change — preloading the home LCP image — was A/B tested in two
instruments, showed no benefit, and **was reverted** (`SEO-FIXES-IMPLEMENTED.md` §6).

So: no performance change was shipped, and none is claimed. Re-run `npm run qa:lighthouse` on an
idle machine for a trustworthy figure, and use Search Console field data once live, which reflects
real users rather than a lab.

## What did not move, and why that is the main finding

**Lighthouse SEO scored 100/100 on all six sampled templates before any change, and 100/100
after.** The category was already full. Every improvement in this engagement is in things
Lighthouse's SEO audit does not test:

- which page is built to win a given search phrase (4 of 8 had no owner);
- whether `robots.txt` and `noindex` agree (they did not);
- whether `<lastmod>` is true (it was not);
- whether the structured-data graph is complete (`WebSite` was missing).

Anyone measuring this work with Lighthouse alone will see no difference. That is a limitation of
the instrument, not of the work — and the reason the audit was not run on Lighthouse alone.

## Totals

| | |
|---|---|
| Issues identified | 19 (8 real defects, 5 low/cosmetic, 3 not applicable, 2 instrument artefacts, 1 unverifiable category) |
| **FIXED** | **7** |
| Attempted, measured, reverted | 1 (LCP preload) |
| PARTIALLY FIXED | 1 (`/index.html` — already mitigated by canonical) |
| PENDING — needs business approval | 3 |
| PENDING — risk judgement | 4 |
| NOT APPLICABLE | 3 |
| NOT VERIFIED | 2 categories (Performance, Backlinks) |
| Files modified | 6 source + 1 new manifest + 6 report files |
| Visible content changed | **0 of 54 pages** (`<main>` text byte-identical) |
| Functional regressions | **0** (19/19 registration links, 151/151 links, 97/97 images intact) |
