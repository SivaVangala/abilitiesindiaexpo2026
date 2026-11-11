# Missing and pending details — Abilities India Expo 2026

Everything the site still needs from the organiser, and what each page does **right now** while it
waits, so nothing is sitting in an unknown state.

Last updated: 5 November 2026

---

## TOP PRIORITY — booking links

The registration system is now connected and three links have been supplied: the **VIP seminar
pass**, **Cultural Fest Music** and **Cultural Fest Music group**. Those three options go straight
to payment. Everything else still shows **"Registration opening soon"**, because a booking link
cannot be derived — each one has to be copied out of the registration system.

| Still needed | Category | Note |
| --- | --- | --- |
| **5 seminar passes** | `/programs/seminar-delegate/` | NGO / Company / Individual, Student and PwD, each at single-day and three-day. |
| **VIP, second duration** | `/programs/seminar-delegate/` | One VIP link was supplied but there are two VIP prices — ₹11,800 single day and ₹35,400 for three days. If those are separate products, the second link is missing. Both currently point at the one link. |
| **Group dance** | `/programs/cultural-fest-performer/` | ₹5,900 — cinematic, wheelchair or classical. |
| **Matrimonial Meet** | `/programs/matrimonial-meet/` | ₹1,180. |
| **Short Film entry** | `/programs/short-film-entry/` | ₹10,000. |
| **Achievement Award** | `/programs/achievement-award/` | ₹3,000. |
| **Assistive Technology Award** | `/programs/assistive-technology-award/` | ₹5,000. |
| **Visitor, Job Seeker, Employer** | three pages | These are **free**, so they need a free-registration link, not a payment one. |
| **The 6 unpriced categories** | see section 1 | These need a price before they can have a link at all. |

**Also to confirm:** the booking page asks the visitor to sign in with a mobile OTP *before* it shows
the ticket name or price, so the three supplied links could not be checked from this side. Someone
with an account should open each one and confirm the right product and amount appear at checkout.

---

## 1. PRICING — 6 of 15 registration categories have no price at all

These pages publish a category, a description and a Register button, but the price badge reads
**"Price shown at registration"** because no figure has ever been supplied.

| Category | Page | What is missing |
| --- | --- | --- |
| **Exhibitor Stall Booking** | `/programs/exhibitor/` | **Stall rates.** The registration form already offers 2m×2m, 3m×2m, 3m×3m, table space and "other" — but there is no price for any of them. No per-sqm rate, no shell-scheme vs bare-space rate, no early-bird. The Exhibitors page just says "please contact us". |
| **Assistive Technology Fest — Startup & College Exhibit** | `/programs/assistive-tech-innovator/` | Is this a free or discounted stall for startups and colleges, or the standard rate? |
| **Business Meet** | `/programs/business-meet/` | Any fee to take part in the pre-arranged buyer meetings? |
| **Shopping Fest — Maker Stall** | `/programs/shopping-fest-seller/` | Stall fee for individual makers, NGOs and self-help groups. Is it subsidised for makers with disabilities? |
| **Sponsor & Associate** | `/programs/sponsor/` | **Sponsorship packages and rates.** The page says "packages are shared on enquiry" and publishes none. Tiers, benefits and prices all missing. |
| **Workshops & Demonstrations** | `/programs/workshop/` | Fee, or confirm free. Note the seminar copy says attendance certificates are available for workshops — is a workshop pass separate from a seminar pass? |

**Confirmed and published:** Visitor (free), Job Fair job seeker and employer (free), Seminars
(VIP and Delegate passes), Cultural Fest, Matrimonial, both Awards, Short Film Fest.

---

## 2. PRICING — three fees where GST was not stated

The organiser gave "+18% GST" and the inclusive total for every other fee, but not these:

| Fee | As supplied | Published as |
| --- | --- | --- |
| Cultural Fest — Music group | `Music group - 5000` | ₹5,000 **+ GST as applicable**, no total |
| Assistive Technology (Innovation) Awards | `rs5000` | ₹5,000 **+ GST as applicable**, no total |
| Achievement Awards | `rs3000` | ₹3,000 **+ GST as applicable**, no total |
| Short Film Fest entry | `10000` | ₹10,000 **+ GST as applicable**, no total |

Does 18% GST apply, making them ₹5,900, ₹5,900, ₹3,540 and ₹11,800? No total has been computed
on the organiser's behalf.

**Short Film Fest also needs:** is the ₹10,000 **per film or per team**? The page states a team may be
up to 5 + 2 members, so entrants will ask.

---

## 3. Dates, deadlines and payment

- **No registration deadline exists for any category.** No closing date for stall booking, award
  entries, film entries or cultural performances.
- **Award timeline.** The jury selects the winners — when do entries close, when are shortlists and
  winners announced, and when is the ceremony during the three days?
- **Refund and cancellation policy.** The current text is carried over from a previous edition and is
  flagged as needing confirmation that it still applies to the 2026 registrations.
- **The registration partner is not named.** User-visible copy says "our registration partner"
  throughout. The privacy policy needs the partner's name and a link to its own privacy policy.
- **The contact form has no server-side handler.** Pressing Send opens the visitor's email app
  instead of submitting. A real form endpoint is needed before launch.

---

## 4. Event information

- **Expo opening hours are unknown.** `timings` is empty in the site data, and the FAQ answer "What
  are the opening hours?" is marked unverified. The seminar day is now confirmed as 9.30 am – 5.30 pm,
  but the exhibition hall hours have never been supplied.
- **Venue accessibility detail is a placeholder.** Step-free routes and entrances, accessible parking
  and drop-off, lifts, seating and rest areas, the quiet space, the assistance-animal policy and
  public transport all need confirming with KTPO. The page currently promises this information
  without giving it.
- **Companion and caregiver policy.** Does a companion need a separate registration or pay anything?
  FAQ answer unverified.
- **MSME stall grant for 2026.** The grant route is hidden as of today because the published approval
  is the 2023 one for Adlux, Angamaly. Needed to switch it back on: the 2026 approval text, the
  current application link and the application deadline.

---

## 5. Photographs and media

- **Resolution — much improved, not yet finished.** 62 of the 108 images in the project are now
  1000px wide or more (it was 4 of 103), after higher-resolution originals were brought across from
  the redesign working copy. Ten are 1400px or wider. A full-width hero still wants roughly 1600px,
  and more again on a high-resolution screen, so the photographs that remain are still being enlarged
  about 1.2 to 1.5 times. The build refuses any hero photograph narrower than 1000px and shows the
  plain graphic hero instead; **37 of the 49 pages now carry a photograph**, up from 24.
  **What would still fix it: originals at 2000px wide or more** for each of the twelve program areas,
  the venue, and the award and matrimonial events, plus a landscape portrait of the ambassador.
- ~~**The Medical Tourism photograph needs replacing outright**~~ **Done** — the foot-massage crop is
  gone, replaced by a 1344x752 photograph of an Ayurvedic treatment room.
- **AI-generated pictures of disabled people have been taken off the page heads.** Six of them ran
  across seven pages (Programs, Exhibitors, About, Accessibility, Contact, FAQ). Generated pictures
  of disabled people, on a site whose subject is disability representation, are not something this
  event can stand behind, and they were the first thing a visitor met on each page. Real 1st-Edition
  photographs are there instead, including a genuine exhibitor-stall photograph on /exhibitors/.
  **/visitors/ keeps its AI image at the organiser request**, and the awards and matrimonial ticket
  cards still use AI images because the only real award photographs in the project are 245px wide.
  The unused ai-*.jpg files are still on disk pending a decision to delete them.
- **Gallery** is awaiting approved photographs with captions.
- **Media / press** page is awaiting press clippings and video links.
- **Five programme pages have no gallery at all:** Assistive Technology Fest, Short Film Fest,
  Matrimonial Meet, Awards, Elderly Services.
- **Real photographs for Awards and Matrimonial.** Both pages now use AI-generated images, because
  the only genuine award-ceremony photographs in the project are 245px wide — too small to use. A
  high-resolution ceremony photograph would replace both.
- **The 2026 teaser video** is generic office stock footage with no disability representation.
  Placement was approved in principle but paused pending a decision on that specific film. The two
  painter films are ready for `/media/`.

---

## 6. Contradictions to resolve

- ~~**"Free seminars" vs the paid passes.**~~ **Resolved** — the organiser confirmed seminars are
  paid and only visiting is free. All four occurrences were removed and the Visitor page now states
  the exclusion explicitly.
- **Exhibitor count: 1,000+ or 10,000+.** The site says 1,000+, matching the live site and the Trade
  India listing. The organiser said "10,000 plus" in conversation. Raised twice. (The one page that
  wrote it as "1000" without the separator has been brought into line, but the underlying figure is
  still unconfirmed.)
- **Five Indian languages are offered but do not exist.** The accessibility panel lists Hindi,
  Kannada, Malayalam, Tamil and Telugu. Choosing one hands the page to Google's website translator,
  which rewrites it live and adds its own toolbar — there are no reviewed translations behind it.
  Two honest options: commission proper translations, or remove the menu until they exist. For a
  Kochi-based organiser, Malayalam visitors meeting rough machine output is worse than English only.
  **A decision is needed; nothing has been changed.**
- **Simon George's title.** The home page says *Founder & Chairman*; the live site says *Managing
  Director & Chairman*.
- **Programme names.** The organiser's headings are **MATRIMONIAL SERVICE**, **JOB FAIR & CAREER
  OPPORTUNITIES** and **SEMINARS & WORKSHOPS**; the site uses *Matrimonial Meet*, *Job Fair*,
  *Seminars* and *Workshops*. Should the site adopt the organiser's names? They appear in the
  navigation, breadcrumbs and URLs, so it is worth changing once.
- **Should Seminars and Workshops be one page?** The organiser's copy treats them as one
  ("SEMINARS & WORKSHOPS"); the site has two separate pages. The workshop attendance-certificate note
  is currently on both.
- **The registration form labels the VIP options as "Delegate pass".** Under "Select Your VIP Pass",
  both options read *"Single day Delegate pass — 10000…"*. The written fee list calls these the VIP
  Pass, and the site follows the written list.

---

## 7. Boniface Prabhu

- **Who is the fourth person** in the honours collage, bottom right? Not named in the source material,
  so the caption names only the three who are identified.
- **Wheelchair Tennis Academy: founded 2001 or 2002?** The PDF gives both years, so no year is shown.
- **"Wheelchair Tennis World Champion"** is published as the organiser bills him. The honours list on
  the same page records *Asia's number one, 2006* and *two gold and one silver at the 1996 World
  Wheelchair Games* — no world championship title. Should the body copy be brought in line?

---

## 8. Legal and compliance

- **Privacy policy, terms and refund policy** need the organiser's or their lawyer's final text. The
  current pages are summaries of the previous edition's wording.
- **The Terms carried "Effective Date: July 26, 2023"** — more than three years before the event they
  govern. The date has been corrected to 5 November 2026 so it is no longer visibly wrong, but that
  is a cosmetic repair: a document written in 2023 almost certainly describes arrangements that have
  since changed, and the 4,700-word body still needs a read-through against this edition.
- **The contact address has changed on the site.** `info@abilitiesindiaexpo.com` is now the primary
  address in the header, the footer and the structured data; the Gmail address was there before and
  remains visible in the footer so nothing sent to it is lost. **Confirm `info@` is monitored** — if
  it is not, enquiries will go unanswered and it should be switched back.
- **Accessibility statement** is to be finalised after independent testing.
- **The 15 content mistakes** from the live-site audit remain unfixed — the privacy policy naming the
  wrong platform and covering GDPR only, two different registered addresses, the 1,00,000+ vs 50,000+
  contradiction, duplicate Dubai text and 13 undescribed photos on
  `/about/`, among others.

---

## 9. Trade India — removed at the client's request

The client asked for **Trade India removed from the site entirely — no text and no
link anywhere**. Done, and it was a short job: the name was never rendered on any
page and there was never an outbound link to tradeindia.com. The only trace was a
`marketedBy: 'Trade India'` field in the site data that nothing read, and that has
been deleted.

Two consequences worth recording:

- **The "missing Trade India credit" item from the live-site audit is now moot** and
  has been struck from section 8. The live site credits Trade India as marketing
  partner; this site will not.
- **The 1,000+ exhibitor figure loses its corroboration.** That number was being
  carried partly because it matched the Trade India listing (see section 6). The
  organiser said "10,000 plus" in conversation. With Trade India out of the picture
  the figure now rests on the live site alone and still needs confirming.

**The venue page's "Get directions to the venue" link WAS the Trade India link.**
It pointed at `share.google/fsICWG0DNoR5gCULs`, which your own information tracker
already records as resolving to
`tradeindia.com/tradeshows/146788/abilities-india-expo.html`. So a visitor who asked
a disability expo for directions to the venue was handed a third-party trade-fair
listing instead of a map. The shortener has since decayed — today it redirects to a
Google *search* for its own id — so by now it did not even reach the listing.

That link now opens Google Maps navigation to KTPO, with a second link beside it
showing the venue on the map. Both are built from Google's documented ?api=1
endpoints, and **no shortened link is used anywhere on the site** — a shortener
cannot be checked by reading it, and this is what happens when one drifts.
