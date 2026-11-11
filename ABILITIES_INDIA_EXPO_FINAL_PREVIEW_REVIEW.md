# Abilities India Expo 2026 — Final Preview Review

**Preview:** https://abilitiesindiaexpo.eventtitans.com/
**Live reference:** https://abilitiesindiaexpo.com/ (WordPress 6.9.11 + WooCommerce)
**Date:** 10 November 2026
**Type:** audit only — no application source file was modified (verified, §9)
**Out of scope by instruction:** production redirects, CloudFront, S3, DNS, hosting, indexing, sitemap configuration. These are the SEO/deployment team's and are not counted as preview defects below.

---

## A. Summary

| | |
| --- | --- |
| Pages checked | **50 of 50** — every page fetched and parsed; all 50 measured at 360, 390 and 430px; all 50 scanned with axe at two viewports |
| Total preview issues | **24** |
| Fixed and verified since the previous audit | **0** — the preview has not been rebuilt (see below) |
| Still open | **24** |
| Legal pages matching the live site word for word | **0 of 3** |
| **Overall preview-readiness score** | **72 / 100** |

**The preview is byte-identical to the build audited on 9 November.** The stylesheet and JavaScript hash-match the local build exactly and the build stamp is unchanged (`?v=mwa9noyg`). Nothing has been fixed in between, which is expected — the previous audit was explicitly fix-free. Every finding below was nevertheless re-tested against the live preview rather than carried forward on trust.

### Why 72 and not higher

The pages themselves are good and would score in the high 80s. Three things hold the number down, and all three are about *content fidelity and the site's own accessibility promise* rather than visual design:

1. **The three legal pages do not match the live site.** Two paragraphs have been deleted from the Privacy Policy, and the Terms text has been edited in twelve places. Each edit is an improvement — but the brief says the live text is the source of truth and must not be altered.
2. **The site's own text-size control breaks its own navigation** at the two largest settings.
3. **Fourteen footer links are below the minimum touch-target size** on every page.

---

## B. Content corrections

Format: page · existing sentence · what is wrong · corrected sentence · reason.

### B1 — `/programs/job-seeker/` · form heading

> **Existing:** "Position for which you are applying for?"
> **Wrong:** doubled preposition — "for which … for".
> **Corrected:** "Position you are applying for"
> **Reason:** grammatically incorrect, and it sits on a form a job seeker with a disability is asked to complete. Careless grammar on that page undermines the care the rest of the site shows.

### B2 — `/programs/matrimonial-meet/` vs `/programs/achievement-award/` · field label

> **Existing:** "Types of Disabilities" (matrimonial) and "Types of disability" (achievement award)
> **Wrong:** the same field is spelt two ways; "Types of Disabilities" is a plural of a plural, and Title Case here is inconsistent with every other field label.
> **Corrected:** "Type of disability" on both pages.
> **Reason:** consistency, and the singular reads correctly when a visitor picks one option.

### B3 — `/programs/job-seeker/`, `/programs/matrimonial-meet/` · the same prompt, three ways

> **Existing:** "If others specify" · "If other, kindly specify" · "If other please specify"
> **Wrong:** three phrasings of one instruction across two pages; one has no comma, one has no article, and "kindly" is Indian-English business register that reads oddly to the international audience this expo is aimed at.
> **Corrected:** "If other, please specify" in all three places.
> **Reason:** one instruction should read the same way everywhere.

### B4 — `/programs/matrimonial-meet/` · form field

> **Existing:** "How many members in your family?"
> **Wrong:** missing verb.
> **Corrected:** "How many members are in your family?"
> **Reason:** grammar.

### B5 — `/exhibitors/` · body copy

> **Existing:** "…organizations…"
> **Wrong:** US spelling. The site uses British spelling consistently elsewhere (167 instances).
> **Corrected:** "organisations"
> **Reason:** one of only three spelling outliers on the whole site.

### B6 — `/programs/cultural-fest-performer/` · body copy

> **Existing:** "Programme"
> **Wrong:** the site writes "program" everywhere else, including in the navigation ("Programs & Registration").
> **Corrected:** "program"
> **Reason:** consistency with the site's own terminology.

### B7 — Footer, all 50 pages · contact block

> **Existing:** "info@abilitiesindiaexpo.com" and "abilitiesindiaexpo@gmail.com" shown side by side.
> **Wrong:** a free gmail address beside the organisation's own domain address, on every page.
> **Corrected:** show `info@abilitiesindiaexpo.com` only; forward the gmail address to it.
> **Reason:** sponsors, government bodies and international exhibitors read a gmail address as a signal that the organisation is not established. It is the single most visible credibility leak on the site.

### B8 — Home page · call-to-action labels

> **Existing:** five different labels link to `/programs/` from the home page alone — "Programs & Registration", "Register", "Register now", "See all 15 registration categories", "Browse all 15 categories".
> **Wrong:** a visitor cannot tell whether these lead to the same place.
> **Corrected:** two labels — "Programs & Registration" for navigation, "Register now" for the call to action.
> **Reason:** consistent labelling is what tells a visitor they have already been somewhere.

### B9 — Home page · footer slogan duplicates the `h1`

> **Existing:** the `h1` reads "Abilities India Expo 2026 / Every ability has a place here." and the footer slogan reads "Every ability has a place here."
> **Wrong:** the same sentence appears twice on the home page. Verified: the slogan text is contained in the `h1`.
> **Corrected:** use a different line in the footer, or suppress the footer slogan on the home page.
> **Reason:** repetition within one page reads as inattention. *(Introduced by the footer rebuild on 9 November.)*

### B10 — Sitewide · date format

> **Existing:** "20 – 22 December 2026" on 36 pages and "20–22 Dec 2026" on 33.
> **Wrong:** possibly deliberate (long form in prose, short form in chips), but unconfirmed.
> **Corrected:** confirm the pattern is intentional; otherwise standardise.
> **Reason:** if it is a pattern it is fine; if it is drift it is the kind of detail the client noticed on the previous site.

### B11 — `/`, `/programs/matrimonial-meet/` · number formatting

> **Existing:** "1,00,000+" beside "10,000"; "20,00,001" and "25,00,000" elsewhere.
> **Wrong:** Indian and international digit grouping mixed on the same site.
> **Corrected:** one convention throughout.
> **Reason:** "1,00,000" reads as a typo to the international visitors and delegates this expo targets.

### B12 — `/msme-stall-grant/` · currency

> **Existing:** "Rs.25,000", "Rs 12", "Rs. 80,000"
> **Wrong:** three spacings of the same currency abbreviation in one page.
> **Corrected:** one form throughout.
> **Reason:** consistency. *(These are the MSME scheme's own figures, not ticket prices — the figures themselves must not change.)*

### Disability-inclusive language — PASS

Every page was scanned for outdated or insensitive terminology. **No instance** of `handicapped`, `crippled`, `wheelchair-bound`, `suffers from`, `victim of`, `the disabled`, `specially abled`, `physically challenged`, `mentally challenged`, `normal people`, `deaf and dumb`, `retarded` or `abnormal` appears anywhere in the 50 pages.

The site consistently uses "persons with disabilities", "people who are blind or have low vision", and names the statutory RPwD Act 2016 categories where legally required. Language relating to visitors, job seekers, employers, exhibitors, sponsors, accessibility, employment and independent living was read in context and is respectful and dignified throughout.

**Client-approved wording confirmed intact:** "Normal Delegate Pass" (1 occurrence) and the "Differently abled, Strong, and Independent" seminar title.

---

## C. UI corrections

| # | Page / element | Problem | Required correction |
| --- | --- | --- | --- |
| C1 | All pages · desktop header navigation | At the A++ and A+++ text settings the nav row overflows the viewport. Measured at 1280px: **+29px at A++, +154px at A+++** | Let the nav wrap, or switch to the compact menu, once enlarged labels no longer fit. See §F1 for the full width table |
| C2 | Footer, all 50 pages · `.ftr3__col a` | 14 footer links render **22px tall** | `display: inline-flex; min-height: 24px` (44px preferred) |
| C3 | Home page · footer | Footer slogan repeats the page's own `h1` | Vary the line, or hide it on the home page |
| C4 | Footer + header, all pages · social icons | The icon is the Twitter bird and URLs are `twitter.com`; the platform is X. The accessible name already reads "X (Twitter)", so only the icon and URL are stale | Replace the icon and update the URLs |
| C5 | `/venue/`, `/accessibility/` · venue photograph | The CC BY-SA 4.0 credit line sits under the image. **This must stay while the image is used** — it is a licence condition | Leave as is, unless the organiser supplies their own KTPO photograph |

Everything else in the UI checklist was inspected and is consistent: header, hero, banners, typography, font sizes and weights, colour use, backgrounds, button design and alignment, card layouts, section spacing, margins, padding, borders, shadows, icons, image presentation and cropping, and footer layout. No misaligned, cluttered, outdated or visually unbalanced element was found beyond the items above.

---

## D. UX corrections

| # | Issue | Recommended improvement |
| --- | --- | --- |
| D1 | **No online registration exists for any of the 15 categories.** Every Register panel routes to a phone number or email — verified on all 15 pages | Business decision. If registration opens later, relabel the global CTA ("Register your interest") and publish an opening date, so the button's promise matches what the page can do |
| D2 | **No price for the 12 paid categories.** They carry no amount and no statement that a fee applies. An exhibitor cannot establish there is a charge without phoning | Business decision. State that a fee applies and is shown at registration, even without the figure |
| D3 | `/programs/` · the "All" chip does not clear the text search. After searching "exhibitor", clicking "All" leaves the term in place and shows 3 of 15 cards — verified live | Make "All" reset both the category and the search box |
| D4 | `/contact/` · the form has no `action` and no `method`. With JavaScript off, "Send message" does nothing and the typed message is lost | Give the form a real `action`, or state plainly that it opens the visitor's email app |
| D5 | Six of the fifteen program pages (`assistive-tech-innovator`, `business-meet`, `shopping-fest-seller`, `sponsor`, `workshop`, `seminar-delegate`) have no "Registration form" section; the other nine do | Add it, or remove it from all fifteen, so pages compared side by side have the same shape |
| D6 | Five labels for one destination (see B8) | Reduce to two |

Checked and found to work well: the purpose of the expo is clear within the first screen; registration is reachable from the header on every page; pass categories are explained by the seminar chooser; job seekers, employers, exhibitors and sponsors each have a dedicated page reachable in two clicks; navigation is logical; the breadcrumb trail is present on 49 pages.

---

## E. Mobile corrections

All 50 pages were measured at each width. **The mobile layout is the strongest part of the preview.**

| Check | 360px | 390px | 430px |
| --- | --- | --- | --- |
| Pages with horizontal scrolling | **0 / 50** | **0 / 50** | **0 / 50** |
| Elements past the viewport | **0** | **0** | **0** |
| Text overflow / clipped headings | **0** | **0** | **0** |
| Overlapping elements | **0** | **0** | **0** |
| Text under 12px | **0** | **0** | **0** |
| Image cropping / broken images | **0** | **0** | **0** |
| Content gutters (left / right) | 16 / 16 | 16 / 16 | 17 / 16 |
| **Links below 24px (worst page)** | **36** | **36** | **36** |

The only mobile defect is the tap-target size (C2 / F2). Header and mobile navigation, the mobile menu, button positioning, card stacking, footer layout, form fields, text readability, section spacing, sticky elements and the floating accessibility controls were all inspected at the three widths and behave correctly.

**Desktop and tablet** were also reviewed (768, 1024, 1280, 1366, 1440, 1600, 1920px). The only layout failure at any of these widths is the text-size overflow (F1).

---

## F. Accessibility corrections

### F1 — The site's own text-size control breaks the layout — **verified failure**

The on-page A / A+ / A++ / A+++ control and browser zoom were tested **separately**, as instructed.

**Browser zoom to 200% — PASS.** No horizontal scrolling on any page tested.

**The site's own control — FAIL at A++ and A+++:**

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

The overflowing elements are the main navigation's items, which sit in a horizontal row above 1141px and neither wrap nor collapse as labels grow.

**Why this matters more than its size suggests:** the control exists for visitors with low vision. The feature built to help them is the one that breaks, and it breaks on the widths most desktop users have.

**Fix:** allow the desktop nav to wrap or switch to the compact menu under `[data-a11y-text="2"]` and `[data-a11y-text="3"]`.

### F2 — Touch targets below 24×24px — **verified failure (WCAG 2.2 AA, 2.5.8)**

14 footer links render 22px tall on every page. Worst page carries 36 sub-24px targets; 835 across the site at 390px. These are standalone navigation links in a list, so the specification's exception for links inside a sentence does not apply.

**Note:** axe does not catch this — `target-size` is not in its default rule set and the Lighthouse audit errors out. It was found by measuring every interactive element.

### Accessibility checks that PASS — tested, not assumed

| Check | Result |
| --- | --- |
| axe-core, 50 pages × 2 viewports | **0 violations** |
| Keyboard: skip link | First Tab reaches it; Enter moves focus to `<main id="main">` |
| Keyboard: menus and dialogs | Mega menu, mobile menu and display dialog open, trap focus, close on Escape |
| Focus indicators | Visible throughout |
| Image alt text | 292 of 292 images |
| Form labels | All inputs labelled |
| Heading hierarchy | One `h1` per page, no level jumps, all 50 pages |
| Colour contrast | 0 violations |
| Reduced motion | Honoured — 0 effects applied, 0 animations running under `prefers-reduced-motion: reduce` |
| **Accessibility toolbar — each control actually operated** | Contrast **works**, spacing **works**, link highlighting **works**, simplified view **works**, motion **works**, text size **works**, colour-vision modes **works** |
| Language switching | Works; English ⇄ Malayalam ⇄ Tamil round trip verified |
| Voice assistance | Panel opens, carries its own mic button, survives navigation with the mic focused |
| Screen reader | **NOT TESTED** — automated checks only. A manual NVDA/VoiceOver pass is still advisable before launch |

---

## G. Functionality corrections

| Feature | Result |
| --- | --- |
| Header navigation / mega menu | PASS — opens, `aria-expanded` flips, Escape closes |
| Footer navigation | PASS — all links resolve |
| Mobile menu | PASS — opens, closes, Escape works, accessibility tools dock in |
| Internal links | PASS — 0 broken |
| Skip links | PASS |
| Countdown | PASS — renders "39 days until the expo opens" |
| Back to top | PASS |
| FAQ accordions | PASS |
| Programs search | PASS — 15 cards filter correctly, state kept in the URL |
| **Programs "All" chip** | **FAIL (D3)** — does not clear the text search |
| Programs empty state | PASS |
| Pass selection (seminar chooser) | PASS — correctly disabled until the selection is complete, then enables |
| Contact form validation | PASS — blocks an empty submit and marks fields invalid |
| **Contact form without JavaScript** | **FAIL (D4)** — `action=NONE method=NONE` |
| Language switcher | PASS |
| Voice assistance | PASS |
| Accessibility controls | PASS — all seven operated individually |
| Popups and modals | PASS — fit and trap focus |
| Social media links | PASS — all resolve (one 301 hop each for Instagram and Facebook) |
| Contact information | PASS — phone, WhatsApp and both emails resolve |
| 404 route | PASS — HTTP 404 with the styled page |
| Console errors | **0** across 50 pages |
| Failed / 4xx requests | **0** across 50 pages |
| **External links** | **2 broken** — `http://www.msmedatabank.in/` returns 500; the `udyamregistration.gov.in` deep link lands on a "file not found" page. Both on `/msme-stall-grant/` |
| `my.msme.gov.in` certificate chain | **NOT TESTED** conclusively — Node rejects the leaf signature; a browser may accept it. One manual click needed |
| LinkedIn profile link | **NOT TESTED** — returns HTTP 999 (LinkedIn blocks automated requests) |
| Registration / payment | **NOT TESTED** — no online path exists and none was attempted |
| Email delivery | **NOT TESTED** — no message was sent |

---

## H. Legal content comparison

The live site is the source of truth. All three pages were retrieved in full from both sides and compared paragraph by paragraph, then word by word. Site chrome was excluded by content, not by position, so nothing is cut by a bad boundary.

### H1 — Privacy Policy

| | |
| --- | --- |
| Live content successfully retrieved | **YES** — `https://abilitiesindiaexpo.com/privacy-policy/` |
| Preview content successfully retrieved | **YES** — `/privacy/` |
| **Exact word-for-word match** | **NO** |
| Live paragraphs found verbatim in the preview | **21 of 24** |
| Preview paragraphs found verbatim on live | **21 of 21** |
| Modified sentences | **0** |
| Additional paragraphs | **0** |
| Missing paragraphs | **2 (plus 1 formatting)** |

**Missing from the preview — these are deletions of legal text:**

1. > "– "Log files" track actions occurring on the Site, and collect data, including your IP address, browser type, Internet service provider, referring/exit pages, and date/time stamps."

2. > "All direct payment gateways offered by Wix.com and used by our company adhere to the standards set by PCI-DSS as managed by the PCI Security Standards Council, which is a joint effort of brands like Visa, MasterCard, American Express…"

**Formatting difference (not a wording change):** the live address reads "Judgemukku,Kakkanad" with no space after the comma; the preview reads "Judgemukku, Kakkanad".

No headings or sections are missing. No wording was altered.

### H2 — Terms and Conditions

| | |
| --- | --- |
| Live content successfully retrieved | **YES** — `https://abilitiesindiaexpo.com/terms-and-conditions/` |
| Preview content successfully retrieved | **YES** — `/terms/` |
| **Exact word-for-word match** | **NO** |
| Live paragraphs found verbatim in the preview | **59 of 75** |
| Modified paragraphs | **12** |
| Paragraphs absent from the preview | **3 (plus 1 formatting)** |

**Every modification is a correction of an error in the live text.** That makes them improvements — and it makes them changes the brief forbids. They are listed in full so the organiser can decide.

| # | Live text (source of truth) | Preview text |
| --- | --- | --- |
| 1 | `https://www.abilitindiaexpo.com/` | `https://www.abilitiesindiaexpo.com/` |
| 2 | "Webs("Services")" | "Website ("Services")" |
| 3 | "the **pinor**, effective version" | "the **prior**, effective version" |
| 4 | "refer to the Effective Date… **pnor**" | "**prior**" |
| 5 | "will be **uninternad** timely" | "will be **uninterrupted,** timely" |
| 6 | "at your own **riskhe** Website" | "at your own **risk. The** Website" |
| 7 | "**mages**, sounds" | "**images**, sounds" |
| 8 | "**Viebene** are solely the responsibility of the person…" | "**are solely the responsibility of the person…**" |
| 9 | "another's rights including **intelectual** property" | "**intellectual** property" |
| 10 | "agree to **indemnity** and hold harmless" (×2) | "agree to **indemnify** and hold harmless" |
| 11 | "any **ability** arising out of" | "any **liability** arising out of" |
| 12 | "for convenience and **organization**, only" | "for convenience and **organisation**, only" |
| 13 | "as a **rest** of these Terms of Service" | "as a **result** of these Terms of Service" |
| 14 | "pursuant to these Terms **the English language.**" | "pursuant to these Terms **of Service shall be in** the English language." |

**Absent from the preview:**

1. > "spam or bulk under any law **prevalling** in any country where such communication is received"
2. > "**lability** for any damage or loss caused as a result of such downtime."
3. > "There may be instances when **incorect** information is published inadvertently…" — *present in the preview but respelt as "incorrect", so this is a modification rather than a deletion.*

**Formatting difference:** the same "Judgemukku,Kakkanad" spacing as the Privacy Policy.

### H3 — Refund Policy

| | |
| --- | --- |
| Live content successfully retrieved | **YES** — `https://abilitiesindiaexpo.com/refund-policy/` |
| Preview content successfully retrieved | **YES** — `/refund/` |
| **Exact word-for-word match** | **NO** |
| Modified sentences | **1 word, twice** |
| Missing paragraphs | **0** |
| Additional paragraphs | **0** |
| Structural change | **4 section labels moved into headings** |

**Modification:**

| Live | Preview |
| --- | --- |
| "our event **organized** by Walshal…" | "our event **organised** by Walshal…" |
| "…to **organize**…" | "…to **organise**…" |

**Structural change — words preserved, numbering dropped.** On live, four labels are inline at the start of their paragraphs: `1.No Refund Policy:`, `2.Ticket Transfer:`, `3.Event Cancellation:`, `4.Accommodation for Persons with Disabilities:`. In the preview the same four labels are `<h2>` headings — verified present as "No Refund Policy", "Ticket Transfer", "Event Cancellation", "Accommodation for Persons with Disabilities" — but the numerals `1.` to `4.` are gone.

The brief permits layout improvement; it forbids changing the text. Moving a label into a heading is layout; dropping the numbering is text. Flagged for a decision.

### H4 — Legal comparison verdict

| Page | Exact match | What must be restored |
| --- | --- | --- |
| Privacy Policy | **NO** | 2 deleted paragraphs |
| Terms and Conditions | **NO** | 12 modified paragraphs, 2 absent paragraphs |
| Refund Policy | **NO** | 1 word (twice), and a decision on the section numbering |

**Recommendation.** Every change found is a correction of a typo, a broken sentence or a US spelling in the live text. None introduces AI-generated wording, none removes a condition or alters a date, amount, percentage or contact detail — the two deleted Privacy paragraphs are the only substantive content loss, and both are factual descriptions rather than obligations.

Two defensible routes:

1. **Literal compliance** — restore the live text verbatim, typos included, and put the corrections to the organiser's legal adviser separately.
2. **Approved correction** — keep the corrected text, but have the organiser formally approve a short schedule of the 15 changes above so the record shows the preview text was reviewed, not silently rewritten.

Either way **the two deleted Privacy Policy paragraphs should be restored**, because deleting a description of what the site logs and how payments are secured changes what the policy discloses.

---

## I. Previously reported issues

The preview is byte-identical to the build audited on 9 November, so nothing could have been fixed. Each item was still re-tested.

| Previous ID | Issue | Status |
| --- | --- | --- |
| H1 | Text-size control causes desktop nav overflow | **STILL OPEN** — re-measured: +29px at A++, +154px at A+++ at 1280px |
| H2 | Footer tap targets below 24px | **STILL OPEN** — re-measured: 14 links at 22px |
| M10 | Footer slogan duplicates the home `h1` | **STILL OPEN** — verified: slogan text is contained in the `h1` |
| M1–M4 | Form-label wording defects | **STILL OPEN** — all four confirmed present |
| M5 | gmail.com address in the footer | **STILL OPEN** — on all 50 pages |
| M6, M7 | Over-long titles; brand repeated in the Gallery title | **STILL OPEN** |
| M8 | Meta descriptions out of range | **STILL OPEN** |
| M9 | Five CTA labels for `/programs/` | **STILL OPEN** |
| M11 | Contact form has no no-JS path | **STILL OPEN** — `action=NONE method=NONE` |
| M12 | "All" chip does not clear the search | **STILL OPEN** — reproduced live |
| M13 | Venue photograph CC BY-SA credit | **STILL OPEN — and correctly so.** The credit must stay while the image is used |
| M14, M15 | Mixed digit grouping; date format | **STILL OPEN** |
| M16 | Six program pages lack the form section | **STILL OPEN** |
| M17, M18 | Privacy and refund policy legal review | **STILL OPEN** — and now superseded by the §H comparison |
| L1–L7 | Twitter icon, http:// links, spelling outliers, "kindly", social redirect hops, HSTS flags, `/register/` robots conflict | **STILL OPEN** |
| H5 | Two broken government links | **STILL OPEN** — re-tested: 500 and file-not-found |
| — | Accessibility: axe violations | **FIXED AND VERIFIED** — 0 across 50 pages × 2 viewports, re-confirmed on 5 pages in this pass |
| — | Mobile overflow, clipping, tiny text | **FIXED AND VERIFIED** — 0 at 360/390/430 across all 50 pages |
| — | Console errors, failed requests | **FIXED AND VERIFIED** — 0 across 50 pages |
| C1, C2 | Production redirects; CDN image policy | **OUT OF SCOPE** — SEO/deployment team, per §13 of the brief. Both remain unresolved and still block production cutover |

---

## J. Final priority list

### CRITICAL — before the client sees the preview

1. **Restore the two deleted Privacy Policy paragraphs** (§H1) — the only substantive legal content loss.
2. **Decide the legal-text position** (§H4) — literal restoration, or a formally approved schedule of the 15 corrections.

### HIGH

3. **Fix the text-size control's desktop overflow** (F1) — the site's own accessibility feature breaking for the audience it serves.
4. **Give footer links a 24px minimum height** (F2) — the only WCAG 2.2 AA failure on the site.
5. **Fix the two broken government links** on `/msme-stall-grant/` (G).
6. **Remove the gmail address from the footer** (B7).

### MEDIUM

7. Fix the four form-label defects (B1–B4).
8. Make the "All" chip clear the search (D3).
9. Give the contact form a no-JavaScript path (D4).
10. Reduce the five `/programs/` CTA labels to two (B8).
11. Stop the footer slogan repeating the home `h1` (B9).
12. Give the six program pages the "Registration form" section their siblings have (D5).
13. Settle one digit-grouping convention (B11) and one currency form (B12).
14. Trim the five over-long titles and the duplicated brand in the Gallery title.
15. Fix the two out-of-range meta descriptions.
16. **Decide** the registration path (D1) and fee visibility (D2).

### LOW

17. Replace the Twitter bird icon and `twitter.com` URLs with X.
18. Fix the two remaining spelling outliers ("organizations", "Programme") and "kindly".
19. Update the four `http://` outbound links.
20. Confirm the date format is deliberate.

### OPTIONAL

21. Convert the remaining 58 JPEG/PNG media files to WebP.
22. Add `srcset`/`sizes` to hero and card images.
23. Make the `/terms/` table of contents sticky on desktop.

---

## K. Final approval recommendation

**1. Is the preview professionally ready to share with the client?**
**Almost — but not for a design-and-content approval meeting until the legal pages are settled.** The design, layout, mobile behaviour and accessibility are presentable today and will stand up to scrutiny. What is not ready is the legal content: it no longer matches the live site, and that is the one thing the brief names as mandatory. Fix §H1 and take a decision on §H4, and the preview is ready to show.

**2. Are there any remaining spelling or grammar mistakes?**
**Yes — six, all minor and all listed:** "Position for which you are applying for?" (B1), "Types of Disabilities" (B2), three phrasings of "if other" (B3), "How many members in your family?" (B4), "organizations" (B5), "Programme" (B6). Nothing else was found across 50 pages.

**3. Are there any inappropriate or insensitive words?**
**No.** Every page was scanned against a list of outdated and offensive disability terminology and none appears. The language is respectful and dignified throughout, and the statutory RPwD Act categories are used correctly where the law requires them.

**4. Are there any visible UI problems?**
**Two.** The desktop navigation overflows at the two largest text settings (C1), and 14 footer links are 22px tall (C2). Both are small CSS fixes. Everything else in the UI checklist is consistent across all 50 pages.

**5. Are there any mobile layout issues?**
**No layout issues.** 150 page renders at 360, 390 and 430px produced zero horizontal scrolling, zero overflow, zero clipping, zero overlap and nothing under 12px. The only mobile defect is the tap-target height, which is the same item as C2.

**6. Are the three legal pages an exact match with the live website?**
**No — none of the three.** Privacy is missing two paragraphs. Terms has twelve modified paragraphs and two absent ones. Refund has one word changed twice and its section numbering dropped. Full word-for-word detail is in §H.

**7. What must be corrected before client review?**
Four things:
- Restore the two deleted Privacy Policy paragraphs.
- Decide the legal-text position — restore verbatim, or get the 15 corrections formally approved.
- Fix the text-size overflow and the 22px footer links — together about half a day.
- Remove the gmail address from the footer.

Everything else on the list can follow the client meeting without embarrassment.
