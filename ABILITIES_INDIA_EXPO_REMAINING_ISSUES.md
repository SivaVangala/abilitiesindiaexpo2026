# Abilities India Expo 2026 — Remaining Issues

**Companion to:** `ABILITIES_INDIA_EXPO_FINAL_PREVIEW_REVIEW.md`
**Date:** 10 November 2026
**Preview:** https://abilitiesindiaexpo.eventtitans.com/ — all 50 pages checked
**Status:** nothing has been changed. This is a list for you to review and implement.

---

## Summary

| Severity | Count |
| --- | --- |
| CRITICAL | 2 |
| HIGH | 4 |
| MEDIUM | 11 |
| LOW | 4 |
| OPTIONAL | 3 |
| **Total** | **24** |

**Fixed and verified since the previous audit: 0.** The preview is byte-identical to the 9 November build — the stylesheet and JavaScript hash-match and the build stamp is unchanged. Nothing was expected to be fixed; every item below was nonetheless re-tested rather than carried forward.

**Preview-readiness: 72 / 100.** Roughly **one day** of work clears everything blocking a client review.

Production redirects, CloudFront, S3, DNS, hosting, indexing and sitemap configuration are **excluded** per the brief — they belong to the SEO/deployment team. They remain unresolved and still block production cutover, but they are not preview defects and are not counted above.

---

## CRITICAL — fix before the client sees the preview

### 1. Restore the two paragraphs deleted from the Privacy Policy
**~10 min · legal content**

The live site is the source of truth. These two paragraphs exist there and are **absent from the preview**:

> "– "Log files" track actions occurring on the Site, and collect data, including your IP address, browser type, Internet service provider, referring/exit pages, and date/time stamps."

> "All direct payment gateways offered by Wix.com and used by our company adhere to the standards set by PCI-DSS as managed by the PCI Security Standards Council, which is a joint effort of brands like Visa, MasterCard, American Express…"

This is the only substantive legal content loss found. Deleting a description of what the site logs, and of how payments are secured, changes what the policy discloses.

**Done when:** both paragraphs appear in `/privacy/` word for word as on live.
**File:** `content/legal.js`

### 2. Decide the position on the 15 edits to the legal text
**Client / legal decision**

The preview has **corrected errors in the live legal text** — typos, broken sentences and US spellings. Every change is an improvement, and every change is something the brief forbids ("Do not change spelling or grammar", "Do not rewrite any sentence").

Terms and Conditions, 12 modified paragraphs:

| Live (source of truth) | Preview |
| --- | --- |
| `https://www.abilitindiaexpo.com/` | `https://www.abilitiesindiaexpo.com/` |
| "Webs("Services")" | "Website ("Services")" |
| "the **pinor**, effective version" | "the **prior**, effective version" |
| "**pnor**" | "**prior**" |
| "will be **uninternad** timely" | "will be **uninterrupted,** timely" |
| "at your own **riskhe** Website" | "at your own **risk. The** Website" |
| "**mages**, sounds" | "**images**, sounds" |
| "**Viebene** are solely the responsibility…" | "are solely the responsibility…" |
| "including **intelectual** property" | "including **intellectual** property" |
| "agree to **indemnity** and hold harmless" (×2) | "agree to **indemnify** and hold harmless" |
| "any **ability** arising out of" | "any **liability** arising out of" |
| "convenience and **organization**, only" | "convenience and **organisation**, only" |
| "as a **rest** of these Terms" | "as a **result** of these Terms" |
| "pursuant to these Terms **the English language.**" | "pursuant to these Terms **of Service shall be in** the English language." |

Refund Policy:

| Live | Preview |
| --- | --- |
| "our event **organized** by Walshal…" | "our event **organised** by Walshal…" |
| "…to **organize**…" | "…to **organise**…" |

Also absent from the preview's Terms: *"spam or bulk under any law prevalling in any country where such communication is received"* and *"lability for any damage or loss caused as a result of such downtime."*

Also in the Refund Policy, the four section labels `1.No Refund Policy:`, `2.Ticket Transfer:`, `3.Event Cancellation:`, `4.Accommodation for Persons with Disabilities:` have moved from inline text into `<h2>` headings. The **words are preserved**; the **numbering is not**.

**Two defensible routes:**
1. **Literal compliance** — restore the live text verbatim, typos included, and raise the corrections with the organiser's legal adviser separately.
2. **Approved correction** — keep the corrected text, and have the organiser formally approve this schedule so the record shows the text was reviewed rather than silently rewritten.

**Not in dispute:** no date, amount, percentage or contact detail was altered, no condition was removed, and no AI-generated legal wording was introduced.

---

## HIGH

### 3. Fix the text-size control's desktop overflow
**~2 h · accessibility · `assets/css/site.css`**

The site's own A++ and A+++ settings make the desktop navigation overflow the viewport.

| Width | A++ | A+++ |
| --- | --- | --- |
| 1920px | +65px | +223px |
| 1366px | ok | +70px |
| 1280px | +29px | +154px |
| 1200px | +23px | +140px |
| 1141px | ok | +52px |

Browser zoom to 200% passes cleanly, so this is specific to the on-page control. Below 1141px the compact menu takes over and there is no problem.

This is the feature built for visitors with low vision, and it is the feature that breaks for them.

**Fix:** let the nav wrap, or switch to the compact menu, under `[data-a11y-text="2"]` and `[data-a11y-text="3"]`.
**Done when:** no horizontal scrolling at any text size at any width.

### 4. Give footer links a 24px minimum target height
**~20 min · accessibility · WCAG 2.2 AA 2.5.8 · `assets/css/site.css`**

14 footer links render 22px tall on every page. Worst page carries 36 sub-24px targets; 835 across the site at 390px. They are standalone navigation links in a list, so the inline-text exception does not apply.

**Fix:** `display: inline-flex; min-height: 24px` on `.ftr3__col a`. 44px would be better.
**Note:** axe cannot see this — `target-size` is not in its default rule set and the Lighthouse audit errors. Verify by measuring.

### 5. Fix the two broken government links
**~20 min · `/msme-stall-grant/`**

- `http://www.msmedatabank.in/` → **HTTP 500**
- `udyamregistration.gov.in/Government-India/Ministry-MSME-registration.htm` → **302 to a file-not-found page**
- `my.msme.gov.in/MyMsme/Reg/COM_MatuDomAppForm.aspx` → certificate chain not verifiable by script. **Needs one manual browser check**

This page tells small businesses how to claim a government stall grant; broken government links there undermine the offer.

### 6. Remove the gmail address from the footer
**~10 min · `content/site.js`**

`abilitiesindiaexpo@gmail.com` sits beside `info@abilitiesindiaexpo.com` on all 50 pages. A free gmail address next to the organisation's own domain is the most visible credibility leak on the site for sponsors, government bodies and international exhibitors.

**Fix:** show the domain address only; forward gmail to it.

---

## MEDIUM

| # | Issue | Existing → Corrected | Effort | File |
| --- | --- | --- | --- | --- |
| 7 | `/programs/job-seeker/` heading, doubled preposition | "Position for which you are applying for?" → **"Position you are applying for"** | 5 min | `build/pages-b5.js:44` |
| 8 | Same field spelt two ways, and a plural of a plural | "Types of Disabilities" / "Types of disability" → **"Type of disability"** on both | 5 min | `build/pages-b5.js:30,56` |
| 9 | One prompt, three phrasings | "If others specify" / "If other, kindly specify" / "If other please specify" → **"If other, please specify"** | 5 min | `build/pages-b5.js:43,44` |
| 10 | Missing verb | "How many members in your family?" → **"How many members are in your family?"** | 5 min | `build/pages-b5.js:57` |
| 11 | `/programs/` — "All" chip does not clear the text search. After searching "exhibitor", clicking All leaves the term and shows 3 of 15 cards | Make "All" reset both filters | 15 min | `assets/js/site.js` |
| 12 | `/contact/` — form has no `action`/`method`; with JS off the message is lost | Give it a real `action`, or say it opens the mail app | 1 h | `build/lib.js` |
| 13 | Five CTA labels for one destination: "Programs & Registration", "Register", "Register now", "See all 15 registration categories", "Browse all 15 categories" | Reduce to two | 30 min | `build/lib.js`, `build/home-b.js` |
| 14 | Home page — footer slogan repeats the page's own `h1` ("Every ability has a place here.") | Vary the footer line, or hide it on the home page | 15 min | `build/lib.js` |
| 15 | Six program pages lack the "Registration form" section their nine siblings have (`assistive-tech-innovator`, `business-meet`, `shopping-fest-seller`, `sponsor`, `workshop`, `seminar-delegate`) | Add it, or remove from all fifteen | 1 h | `build/pages-b5.js` |
| 16 | Mixed digit grouping: "1,00,000+" beside "10,000"; "20,00,001", "25,00,000" | One convention for an international audience | 30 min | `content/` |
| 17 | Five titles over 60 chars (`/accessibility/`, `/expo/medical-tourism-fest/`, `/expo/shopping-fest/`, `/programs/assistive-technology-award/` at 62; `/gallery/` at 65, which also repeats the brand twice); `/register/` description 39 chars, `/msme-stall-grant/` 164 | Trim titles to 60, bring descriptions into 70–160 | 30 min | page definitions |

### ⚑ Needs a business decision, not a developer

| # | Decision |
| --- | --- |
| 18 | **Registration path.** None of the 15 categories has an online registration route — every Register panel sends the visitor to a phone number or email. If registration opens later, the global "Register" CTA should say so |
| 19 | **Fee visibility.** The 12 paid categories publish no price and no statement that a fee applies. An exhibitor cannot establish there is a charge without phoning. `SHOW_FEE_AMOUNTS` in `build/lib.js` restores every amount in one line |
| 20 | **Venue photograph.** The KTPO image on `/venue/` and `/accessibility/` is CC BY-SA 4.0 and its credit is a **licence condition, not a style choice**. It can only be removed if the photograph is replaced with one the organiser owns |

---

## LOW

| # | Issue | Effort |
| --- | --- | --- |
| 21 | Social icon is the Twitter bird and URLs are `twitter.com`; the platform is X. The accessible name already reads "X (Twitter)", so only the icon and URL are stale | 20 min |
| 22 | Spelling outliers against the site's British spelling: "organizations" (`/exhibitors/`), "Programme" (`/programs/cultural-fest-performer/`); plus "kindly" on `/programs/job-seeker/` and `/msme-stall-grant/` | 15 min |
| 23 | Four outbound links still use `http://` (`/privacy/`, `/msme-stall-grant/`); all four already redirect to HTTPS | 10 min |
| 24 | Confirm the date format is deliberate — "20 – 22 December 2026" on 36 pages, "20–22 Dec 2026" on 33. Long form in prose and short in chips may be intentional | 15 min |

---

## OPTIONAL

| # | Suggestion | Effort |
| --- | --- | --- |
| 25 | Convert the remaining 58 JPEG/PNG media files to WebP | 1–2 h |
| 26 | Add `srcset`/`sizes` to hero and card images | 3–4 h |
| 27 | Make the `/terms/` table of contents sticky on desktop | 1 h |

---

## Suggested order

**Before the client meeting — about half a day**
1. Restore the two Privacy Policy paragraphs (#1)
2. Take the legal-text decision (#2) — can run in parallel
3. Text-size overflow (#3)
4. Footer tap targets (#4)
5. Footer gmail address (#6)
6. Broken government links (#5)

**Same week — about half a day**
7. Four form-label fixes (#7–#10)
8. "All" chip (#11)
9. Footer slogan (#14)
10. CTA labels (#13)
11. Titles and descriptions (#17)

**Send now, independent of development**
12. Decisions #18, #19, #20, and the legal position in #2

---

## Verified as correct — do not change

Tested in this pass, not assumed:

- **Disability-inclusive language** — 0 instances of outdated or offensive terminology across 50 pages
- **"Normal Delegate Pass"** — client-approved, 1 occurrence, intact
- **"Differently abled, Strong, and Independent"** — the organiser's own seminar title, intact
- **RPwD Act 2016 statutory categories** — "Leprosy cured persons", "Acid attack victims" are the legally correct wording
- **The CC BY-SA credit** on the KTPO photograph — required while that image is used
- **Accessibility** — 0 axe violations across 50 pages × 2 viewports; all seven accessibility controls operated individually and all work; reduced motion honoured; 200% browser zoom clean
- **Mobile layout** — 0 horizontal scrolling, 0 overflow, 0 clipping, 0 text under 12px at 360, 390 and 430px across all 50 pages
- **Technical health** — 0 console errors, 0 failed or 4xx requests across all 50 pages
- **Images** — 292 of 292 with alt text and explicit dimensions; 0 broken

---

## Not tested

Reported as NOT TESTED rather than assumed to pass:

| Item | Why |
| --- | --- |
| Screen-reader behaviour | Automated checks only; a manual NVDA/VoiceOver pass is still advisable |
| Registration and payment | No online path exists; nothing was submitted |
| Contact form delivery | The form hands off to the visitor's mail client; no message was sent |
| `my.msme.gov.in` certificate chain | Node rejects the leaf signature; a browser may accept it. One manual click needed |
| LinkedIn profile link | Returns HTTP 999 — LinkedIn blocks automated requests |
| The five machine-translated languages | Hindi, Kannada, Malayalam, Tamil, Telugu — the build reports 0 reviewed translated pages. The switcher works; the translated wording has not been read by a speaker |
| Production domain behaviour | Out of scope per the brief, and the domain still serves the previous site |

---

## Scope statement

Audit only. No HTML, CSS, JavaScript, Razor, configuration, legal content, image or asset was modified. No registration or pricing setting was changed. Nothing was committed, pushed or deployed. No production infrastructure was touched or investigated beyond reading the live reference pages needed for the legal comparison.

Git working tree verified before and after: **identical**, apart from the two report files this review was asked to produce.
