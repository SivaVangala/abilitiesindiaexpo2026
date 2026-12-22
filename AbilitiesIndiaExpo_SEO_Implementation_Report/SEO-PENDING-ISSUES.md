# SEO — Pending Issues

Everything that was found and **not** fixed, with the reason. Split by what is blocking it:
a business decision, an external account, or a judgement that the risk outweighs the gain.

---

## Blocked on business approval

### P1 — `Event.offers` is absent, and cannot be added without reversing an organiser instruction
**Classification:** PENDING · **Potential gain:** high (event rich results)

Google's `Event` rich result is markedly stronger with `offers`. The site has 16 registration
categories and could emit them.

It must not, as things stand. `build/lib.js` sets `SHOW_FEE_AMOUNTS = false` on the organiser's
instruction of 9 November 2026: **no rupee amount is published anywhere on the site.** A valid
`Offer` needs a `price` or a `priceSpecification`. Emitting one would publish, in machine-readable
form and straight into Google's index, the exact figures the organiser asked to be withheld — and
it would be harder to retract than a visible price, because it would already be in the index.

**Decision needed:** may ticket prices be published in structured data? A middle option exists —
emit `offers` only for the genuinely free categories (Visitor, Matrimonial Meet, Cultural Fest)
with `price: "0"`, which publishes nothing not already on the page as a "Free" badge. That alone
would give several pages a valid priced offer. **Recommended**, on approval.

### P2 — `/terms/`, `/privacy/`, `/refund/` and `/msme-stall-grant/` are `noindex`
**Classification:** PENDING · **Potential gain:** low-to-moderate (trust signals)

Four pages are excluded from search. For a site that takes registrations and payments, an indexable
refund and terms policy is a recognised trust signal, and Google does not penalise such pages.

This looks deliberate rather than accidental, so it was left alone. **Decision needed:** should any
of the four be indexable? One line each in the generator if so.

### P3 — Per-page `og:image`
**Classification:** PENDING · **Potential gain:** moderate (social CTR, not ranking)

All 54 pages share `og-default.png`. A per-programme card would lift click-through when pages are
shared. The machinery is already here — `tools/make-og.js` renders the default card from HTML via
headless Chrome and would extend to a per-page loop.

Not done because it generates 54 new brand assets, which is a design deliverable needing sign-off,
not a technical fix. It affects social sharing only, not rankings.

---

## Blocked on external account access — explicitly out of scope

### P4 — Off-page SEO and backlinks: **NOT VERIFIED**

No backlink data source exists in this environment: no Ahrefs, Majestic, Moz or Semrush
credential, and Google Search Console needs account access the brief rules out.

**No backlink count, referring-domain count, spam score or domain-authority figure appears
anywhere in this report.** Any such number would have been invented.

Recommendations that need no tooling, given the organisation's actual position:

- **Institutional citations are the natural fit and the strongest available.** The expo works with
  the Ministry of MSME scheme, KTPO as venue, and disability-sector bodies. Listings on
  `.gov.in` / `.nic.in` event calendars, state disability-commission pages and NGO partner sites
  are high-trust, topically exact, and legitimately earned.
- **Event aggregators:** AllEvents, Eventbrite India, 10Times, TradeIndia exhibition calendars.
- **Partner reciprocity:** sponsors, exhibitors and the 7 named speakers routinely list the events
  they appear at. A supplied banner and link text makes that easy.
- **The ambassador** (Padma Shri Dr Boniface Prabhu) is a press hook with genuine national reach.
- **Do not buy links**, and do not submit to bulk directories. For a domain this clean, a spam
  profile is a far bigger risk than a thin one.

### P5 — Google Search Console / Bing Webmaster Tools
**Classification:** NOT APPLICABLE here — needs account access

Once live, submit `sitemap.xml`, watch Coverage for the `/register/` entry clearing now the
`robots.txt` conflict is resolved, and check Core Web Vitals field data — which is real-user data
and will differ from the lab figures in this report.

---

## Judged not worth the risk

### P6 — Bulk JPEG → WebP conversion
**Classification:** PENDING · **Measured potential:** ~5.13 MB of JPEG across 58 files

58 JPEGs total 5.13 MB; 7 files exceed 200 KB (largest `shop-hero.webp` 365 KB,
`exhibitor-products.jpg` 265 KB, `short-film-poster.jpg` 245 KB).

Three reasons it was not done unilaterally:

1. **Lighthouse already passes `modern-image-formats`** on every page sampled. The measured
   opportunity was `uses-responsive-images` (57 KB), not format.
2. Every one of these is **client-approved photography**. Re-encoding risks visible artefacts on
   images someone signed off, and "without visibly reducing quality" is a judgement the client
   should make on the actual files.
3. No image library is installed (`sharp`/`jimp` absent). Conversion would go through headless
   Chrome canvas — workable, and `image-ssim` is available to score the result, but it is a
   pipeline to build and verify, not a config change.

**Recommended approach if approved:** convert only the 7 files over 200 KB, verify each at
SSIM ≥ 0.98 against the original, keep originals as fallback. Expected saving 0.8–1.2 MB.

### P7 — `unused-css-rules`: 24 KiB, ~150 ms
**Classification:** PENDING

The single largest measured performance opportunity on the home page. The real fix is splitting
critical CSS, which means a build-time extraction step and a change to how the stylesheet loads.
On a site whose stylesheet is already **34 KB over brotli** and which scores 78–95, that is a
disproportionate risk — the failure mode is an unstyled first paint on every page.

### P8 — `BUILD_ID` busts the asset cache on every build
**Classification:** PENDING · low

`BUILD_ID = Date.now()`, so `site.css?v=…` changes on every build and every returning visitor
re-downloads CSS and JS even when neither changed. A content hash of each file would let unchanged
assets stay cached. Deliberately not changed here: cache-busting touches every page's asset URLs,
and this engagement should not carry that risk alongside the SEO work.

*(Note: the `<lastmod>` fix is unaffected — it strips `?v=…` before hashing, precisely so this
behaviour cannot corrupt the sitemap dates.)*

### P9 — `/index.html` reachable alongside `/`
**Classification:** PARTIALLY FIXED (already mitigated) · low

Returns 200 rather than redirecting to `/`. Already consolidated by a self-referencing canonical,
so Google will pick `/`. A true fix is a CloudFront redirect — an infrastructure change, out of scope.

### P10 — `/programs/workshop/` has only 3 inbound internal links
**Classification:** PENDING · low

The weakest-linked real page; most pages have 5–53. Strengthening it means adding links in visible
copy, which needs content approval. No orphan pages exist other than `404.html` and the two
deliberately `noindex` ones.

---

## Summary

| Classification | Count |
|---|---|
| FIXED | 8 |
| PARTIALLY FIXED | 1 (P9 — mitigated by canonical) |
| PENDING — business approval | 3 (P1, P2, P3) |
| PENDING — risk judgement | 4 (P6, P7, P8, P10) |
| NOT APPLICABLE / external access | 2 (P4, P5) |
| NOT VERIFIED | 1 category — off-page/backlinks |
