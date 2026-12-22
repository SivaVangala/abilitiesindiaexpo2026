/*
 * DIRECT registration links, one per participation category.
 * ---------------------------------------------------------------------------
 * Paste the organiser's Tickets99 links in here as they arrive. Paste the WHOLE
 * URL - it is stored and used as given, so nothing is rebuilt or guessed.
 *
 * TWO KINDS OF LINK, and the difference matters
 *   ?ti=…   ONE specific ticket.   Lands the buyer on that exact product.
 *   ?ci=…   A CATEGORY of tickets. Lands the buyer on a page listing the tickets
 *           in that category, where they pick the one they want.
 *   Every link below was opened against the live booking site on 10 Nov 2026 and
 *   what it actually shows is recorded beside it.
 *
 * WHAT THIS FILE CHANGES  (organiser's instruction, 10 Nov 2026)
 *   A category listed here goes STRAIGHT to the booking site. "Visitor
 *   Registration" on the programmes hub no longer opens the visitor page first.
 *
 * WHEN *NOT* TO USE THIS FILE
 *   Categories where the visitor must first choose between options on OUR site -
 *   Cultural Fest and the Seminars passes - and Matrimonial Meet, which the
 *   organiser asked to keep page-then-button. Their links live in content/fees.js
 *   so the page opens first and the button there opens the link.
 *
 *   one thing to register for  -> put the link HERE          (straight through)
 *   a choice to make first     -> put the links in fees.js   (page, then button)
 *
 * Leaving a category out is safe: its button keeps saying "Registration opening
 * soon" and points at the interest form.
 */

/* UNIFIED ON THE EXPO'S OWN BOOKING DOMAIN, 16 Nov 2026, on the organiser's instruction:
   "just remove tickets99 and place register at starting left side of abilitiesindiaexpo".
   This settles the open question recorded above module.exports - BUY and BUY_OWN are now
   deliberately the same host, so every button on the site shows the expo's own name instead of
   the vendor's. ONLY THE HOST CHANGED: every ?ti= / ?ci= token is still exactly as the organiser
   supplied it, which is the rule at the top of this file.

   Proven before the change, not assumed. All nine URLs that moved were opened on BOTH hostnames
   and compared - same status, same byte length, no redirect either way - and the six distinct
   categories were rendered in Chrome on both, showing a buyer the same thing either way
   (Visitor/Free, Awards, Job Seeker, Normal Delegate Pass, Vip Pass, Matrimonial Services).
   The token identifies the ticket; the host in front of it does not.

   BUY is kept as its own constant rather than folded into BUY_OWN so that reverting is one line
   and the two groups stay distinguishable by where they came from. To go back, restore
   'https://abilitiesindiaexpo.tickets99.com/buy/ticket' here AND change content/site.js buyBase
   to match - that is what /register/ hands to the embedded widget. */
const BUY = 'https://register.abilitiesindiaexpo.com/buy/ticket';

/* A SECOND HOSTNAME, from 14 Nov 2026. The organiser began supplying links on the
   expo's own booking domain, register.abilitiesindiaexpo.com, rather than the
   tickets99.com subdomain every earlier link uses.

   It is ONE booking system reached by two names, not two systems. Each token
   supplied on 14 Nov was opened on BOTH hosts and rendered identically - same
   category, same tickets, same prices, 200 with no redirect either way - so the
   token is what identifies the ticket and the host in front of it is
   interchangeable. Proven, not assumed; do not take it on trust if a link ever
   misbehaves, open it on the other host and compare.

   They are stored on the host the organiser actually sent, which is the rule at
   the top of this file: paste what arrives, rebuild nothing. The consequence is
   that the site now points at two booking hostnames at once. That is not broken,
   but it is worth settling - see the note above module.exports. */
const BUY_OWN = 'https://register.abilitiesindiaexpo.com/buy/ticket';

const DIRECT_LINKS = {
  /* Supplied 19 Nov 2026, the same day the organiser asked for the Fashion Show page.
     CATEGORY link (?ci=), and opened against the live booking site before it was pasted here:
     200, one ticket in the category, named "Fashion Show", priced Rs 2,000. So for now a buyer
     lands on a list of one - correct, but worth re-checking if more ramp-walk tickets are added,
     because a ?ci= link follows whatever the category holds.
     Supplied on the expo's own booking host, which is what BUY_OWN is for. */
  'fashion-show-model': BUY_OWN + '?ci=m2AjvEA22S9j43siQowvgw==',

  /* Supplied 6 Nov 2026. Opens the "Other" section of the booking site, which is
     where the Visitor ticket is filed in Tickets99 - worth confirming with the
     organiser that "Other" is the heading they want a visitor to land on. */
  'visitor': BUY + '?ti=SrpOuwXDF~xRLXnTLfT2Rw==',

  /* Supplied 6 Nov 2026 as "job fair". CATEGORY link, opens "Jobs & careers".
     It used to serve the employer too; from 14 Nov 2026 it is the job seeker's
     alone (see the employer entry below), and a job seeker registers free. */
  'job-seeker': BUY + '?ci=8Ahec~QPU0Sfv4GbciCF4w==',

  /* THE EXHIBITOR LINK, not the Jobs & careers one (organiser, 14 Nov 2026:
     "Replace job employer link should be exhibitor link"). It matches their own
     fee table, which sets the employer row to "See Exhibitor Registration ...
     As per selected stall": an employer at the Job Fair takes an exhibition
     space like any other exhibitor and pays for the size they choose.

     THIS CHANGED WHAT THE EMPLOYER PAYS, so it changed content/fees.js too. The
     employer was published as FREE until today - "There is no fee to register
     as an employer at the Job Fair" - and that entry has been removed, because
     a green "Free" badge above a button that opens a stall checkout starting at
     Rs 22,500 is the site telling the visitor something untrue. The employer
     page now publishes no amount and the rates are seen on the booking page,
     exactly as for 'exhibitor'. The job seeker stays free and is untouched. */
  'employer': BUY_OWN + '?ci=iwRYuJTkIwVgUTwLtbLtFQ==',

  /* Supplied 10 Nov 2026. One CATEGORY link, "Awards", holding both award entries,
     so the entrant picks which award on the booking page. Opened and checked: it
     lists "Achievement Awards Rs 3,000.00" and "Assistive Technology (Innovation)
     Awards Rs 5,000.00", both matching the fees on file in content/fees.js. */
  'achievement-award': BUY + '?ci=AH3-ua5q~4wecb44fGSjCw==',
  'assistive-technology-award': BUY + '?ci=AH3-ua5q~4wecb44fGSjCw==',

  /* Supplied 14 Nov 2026 as the stall booking link, and the first one this
     project has ever had for an exhibitor. CATEGORY link: it opens "Exhibitor"
     listing six exhibition spaces, which is where the size is chosen -
       2M x 2M  Rs 37,500      3M x 6M  Rs 1,50,000
       3M x 2M  Rs 52,500      6M x 6M  Rs 3,00,000
       3M x 3M  Rs 75,000      Table Space Rs 22,500
     Opened and read on both hosts, 14 Nov 2026.

     THOSE RATES ARE NOT PUBLISHED ON THIS SITE. content/fees.js still has no
     'exhibitor' entry, so /programs/exhibitor/ goes on saying "Price shown at
     registration" and the buyer sees the figures on the booking page. Two
     reasons to leave it that way until the organiser says otherwise: the booking
     page states one figure per size with no GST line, so publishing them would
     mean guessing whether 37,500 is inclusive, and this file's job is links, not
     prices. Ask for the GST position and the six rates in writing, then add them
     to fees.js the way every other fee in this project was added. */
  'exhibitor': BUY_OWN + '?ci=iwRYuJTkIwVgUTwLtbLtFQ==',

  /* THE SAME EXHIBITOR LINK, for two stalls that have no ticket of their own
     (organiser, 14 Nov 2026: "For Assistivetech stall / Shopping fest stall give
     link to exhibitors"). Both were blocked below on a rate of their own; the
     answer is that they do not get one - a startup, a college or a maker books
     an exhibition space from the same six sizes as any other exhibitor, and the
     fee follows the size they pick on the booking page. This is the pattern the
     organiser already uses for the Job Fair employer row in their own fee table:
     "See Exhibitor Registration ... As per selected stall".
     No fee is published for either, for the same reason it is not published for
     'exhibitor' - see the note above. */
  'assistive-tech-innovator': BUY_OWN + '?ci=iwRYuJTkIwVgUTwLtbLtFQ==',
  'shopping-fest-seller': BUY_OWN + '?ci=iwRYuJTkIwVgUTwLtbLtFQ==',

  /* Supplied 14 Nov 2026. CATEGORY link, opens "Sponsor" with six tiers -
       Title Sponsor      Gold Sponsor
       Platinum Sponsor   Silver Sponsor
       Diamond Sponsor    Venue Sponsor
     each listed with its own benefits (the Title tier carries "presented by"
     naming, national TV, paper, online and theatre ads, press-meet backdrops,
     main entrance and stage backdrops, food court and exhibition display,
     invitation card, brochure and standees; the lower tiers carry proportional
     subsets of the same).
     Fetched and read on 14 Nov 2026. NO PRICE IS SERVED IN THAT PAGE for any
     tier - the amounts appear only after the buyer signs in - so nothing can be
     published here even if it were wanted, and content/fees.js still has no
     'sponsor' entry. /programs/sponsor/ goes on saying packages are shared on
     enquiry, and the button now opens the tier list instead of the interest
     form. If the organiser wants the six packages and their rates ON this site,
     ask for them in writing; do not transcribe them from a signed-in checkout. */
  'sponsor': BUY_OWN + '?ci=jyiVIc4pzRzSsJkzmXkpwQ==',

  /* Supplied 14 Nov 2026. CATEGORY link, opens "Workshops & Demonstrations":
       5 minutes Workshop    Rs 10,000
       10 minutes Workshop   Rs 20,000
       20 minutes Workshop   Rs 35,000
     Fetched and read on 14 Nov 2026; the three figures are served in the page.

     WHAT THIS LINK REVEALED, and what it changed on this site. Slots sold by the
     minute are bought by whoever is DEMONSTRATING, not by the people watching -
     nobody pays Rs 10,000 to attend a five-minute demo. Until today
     /programs/workshop/ described the opposite audience ("End users and
     families", "hands-on product and service demonstrations by exhibitors"), so
     wiring this link to that page unchanged would have pointed families at a
     Rs 10,000 checkout. The category has been reframed as the presenter's slot
     and moved from "Visit the expo" to "Exhibit & business"; see content/tickets.js.

     STILL TO CONFIRM WITH THE ORGANISER: whether ATTENDING a demonstration is
     included in visitor entry. The visitor ticket carries a line added on
     9 Nov 2026 on the organiser's own instruction - "Workshops & Demonstrations
     are not included - that category is paid and registered separately" - which
     was written when this category was believed to be an attendee pass. If the
     paid thing is the presenter's slot, that line now tells visitors something
     false, and /expo/workshops/ already answers "Do I need to book a workshop?"
     with "Register as a visitor". Both cannot be right. Not changed here,
     because an organiser instruction is not overturned on an inference. */
  'workshop': BUY_OWN + '?ci=qMB0b0nVjIFIs-~YwaDTMA==',

  /* Supplied 14 Nov 2026, the last category to get one. CATEGORY link, opens
     "Business Meets" holding TWO tickets, both priced Free on the page itself:
       B2B              Free
       Investors Meet   Free
     Fetched and read on 14 Nov 2026.

     THIS IS THE ANSWER TO THE "INVESTORS MEET" QUESTION. The organiser said on
     14 Nov that "there are no service charges for these two now", naming B2B
     and Investors Meet, and nothing of that name existed anywhere on this site
     - it was logged as needing a decision on whether it was a new programme or
     part of Business Meets. It is the second ticket inside Business Meets, and
     the free marking in content/fees.js, added the same day, matches what the
     booking page charges for both: nothing. */
  'business-meet': BUY_OWN + '?ci=1-rz8h35pnmTVVOF--RgvA==',

  /* Supplied 14 Nov 2026. CATEGORY link, opens "SHORT FILM FEST" at Rs 10,000 -
     the same figure already in content/fees.js - with the festival's own blurb
     and its 5 to 15 minute duration rule. This category had existed on the
     booking site since at least 10 Nov with no link to reach it. */
  'short-film-entry': BUY_OWN + '?ci=m7T-ZhiF3V8AErLXpyXo9Q==',

  /* --- still needed: NOTHING. ------------------------------------------
     As of 14 Nov 2026 every one of the 15 categories can be registered for.
     Five were settled that day: 'assistive-tech-innovator' and
     'shopping-fest-seller' book through the exhibitor link, and 'sponsor',
     'workshop' and 'business-meet' each got their own.
     Three categories are still deliberately absent from this file because the
     visitor chooses something on our side first - see the list below.      */

  /* --- deliberately NOT here: these open their page first ---------------
     'cultural-fest-performer'  -> options, links in fees.js
     'seminar-delegate'         -> pass chooser, links in fees.js
     'matrimonial-meet'         -> organiser asked for page-then-button    */
};

/* NO all-categories link is on file.
   One appeared to exist: the token above arrived on 6 Nov 2026 ending in a single
   "=" and, opened that way, listed every category. On 10 Nov the organiser gave the
   same token ending "==" and named it as the Awards category - so the first copy was
   simply TRUNCATED in the message, and the booking site falls back to showing
   everything when it cannot match a token. Nothing was ever wired to it.
   If a genuine "all categories" link is wanted for the site's main Register button,
   it has to be asked for; do not reconstruct one by trimming a token. */
const ALL_CATEGORIES_LINK = null;

/* Accepts a full booking URL, or a bare ti token, and returns a usable URL.
   A bare token is treated as ?ti= because that is the only form ever stored bare
   in this project; paste the full URL for anything else. */
function buildUrl(value) {
  if (!value) return null;
  const v = String(value).trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return /[?&](ti|ci)=/i.test(v) ? v : null;
  return BUY + '?ti=' + encodeURIComponent(v) + '&autoselect=1';
}

/* SETTLED, 16 Nov 2026: ONE BOOKING HOSTNAME, register.abilitiesindiaexpo.com.
   Two were in use - links supplied up to 10 Nov used abilitiesindiaexpo.tickets99.com,
   those from 14 Nov used register.abilitiesindiaexpo.com - so a buyer saw one
   domain on some buttons and another on the rest. The organiser chose their own
   name on 16 Nov and every link now uses it. The tokens were never host-specific
   (see the note on BUY_OWN and the proof recorded at BUY).

   WHAT THIS BUYS AND WHAT IT COSTS, so the trade is on the record rather than
   rediscovered the next time something breaks:
     register.abilitiesindiaexpo.com is the expo's own name. It reads correctly
       beside this site and keeps buyers inside one brand - but it now depends on
       the organiser's DNS and certificate staying healthy, and if either lapses
       EVERY Register button on the site fails at once. Nothing here falls back.
     abilitiesindiaexpo.tickets99.com was the vendor's, and keeping it up was the
       vendor's problem - at the cost of sending buyers to a domain that is not
       the expo's.
   If that domain ever fails, the repair is the one constant at BUY plus
   content/site.js buyBase, and the links work again on the vendor's host
   untouched - the tokens do not change. */
/* A SECOND registration route for a category that has two of them. Rendered as an
   extra button under the main Register button on that category's page, and beside
   the main one on the pages that lead to it. Keep this for genuinely separate
   products - it is not a place to list variations of one ticket, which is what the
   booking site's own category pages are for. */
const SECOND_LINKS = {
  /* Supplied 14 Nov 2026. CATEGORY link, opens "Special Sponsorship", which is a
     different list from the six tiers behind the main Sponsor button:
       Cultural Fest Sponsorship         Rs 10,00,000
       Seminar & Workshop Sponsorship    Rs  5,00,000
       Well-Wisher Sponsor               Rs  1,00,000
     Fetched and read on 14 Nov 2026. Unlike the six-tier Sponsor category, this
     one DOES serve its prices without signing in - the three figures above are
     from the page itself. They are still not published on this site, because no
     price is published anywhere on it (build/lib.js SHOW_FEE_AMOUNTS is false)
     and one category breaking that rule would be the odd one out. If the
     organiser wants sponsorship amounts shown, that is a decision about the
     whole site, not about this link. */
  'sponsor': {
    label: 'Special Sponsorship',
    url: BUY_OWN + '?ci=z5xzODZmGMlbwIb7swy3NA==',
    note: 'Cultural Fest, Seminar & Workshop and Well-Wisher sponsorships.',
  },
};

/* ADVERTISING, supplied 16 Nov 2026 with the rate card that is now on /sponsorship/.
   Three CATEGORY links, each opening its own list on the booking site. They are NOT in
   DIRECT_LINKS because that map is keyed by the fifteen participation categories in
   content/tickets.js, and advertising is not one of them: nobody registers as an
   advertiser, they buy a slot or a size. The rates themselves are in build/build.js
   beside the sponsorship tiers.

   Stored exactly as the organiser sent them, which is the rule at the top of this file.
   They have not been opened and checked against the booking site the way the links above
   were, so what each category lists there is unconfirmed - worth doing before launch. */
const AD_LINKS = {
  'adv-standee': BUY_OWN + '?ci=AW7MSUHTqlc4AopkubPHxQ==',       // sent as STANDEES
  'adv-digital': BUY_OWN + '?ci=GwHVGvMWPCX6WuuWawcGcw==',       // sent as DIGITAL STANDEES
  'adv-led': BUY_OWN + '?ci=zqceEuMUGvTd0FFdbW-wLw==',           // sent as AD''S
};

module.exports = { DIRECT_LINKS, SECOND_LINKS, ALL_CATEGORIES_LINK, AD_LINKS, buildUrl, BUY, BUY_OWN };
