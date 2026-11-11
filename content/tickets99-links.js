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

const BUY = 'https://abilities-india-expo-2026-2nd-edition.tickets99.com/buy/ticket';

const DIRECT_LINKS = {
  /* Supplied 6 Nov 2026. Opens the "Other" section of the booking site, which is
     where the Visitor ticket is filed in Tickets99 - worth confirming with the
     organiser that "Other" is the heading they want a visitor to land on. */
  'visitor': BUY + '?ti=SrpOuwXDF~xRLXnTLfT2Rw==',

  /* Supplied 6 Nov 2026 as "job fair". This is a CATEGORY link: it opens
     "Jobs & careers", which holds both the job-seeker and the employer tickets,
     so the visitor picks their role there. Both of our pages use it until the
     organiser supplies a separate link for each. */
  'job-seeker': BUY + '?ci=8Ahec~QPU0Sfv4GbciCF4w==',
  'employer': BUY + '?ci=8Ahec~QPU0Sfv4GbciCF4w==',

  /* Supplied 10 Nov 2026. One CATEGORY link, "Awards", holding both award entries,
     so the entrant picks which award on the booking page. Opened and checked: it
     lists "Achievement Awards Rs 3,000.00" and "Assistive Technology (Innovation)
     Awards Rs 5,000.00", both matching the fees on file in content/fees.js. */
  'achievement-award': BUY + '?ci=AH3-ua5q~4wecb44fGSjCw==',
  'assistive-technology-award': BUY + '?ci=AH3-ua5q~4wecb44fGSjCw==',

  /* --- still needed: no link supplied -----------------------------------
     'short-film-entry'            SHORT FILM FEST exists as a category on the
                                   booking site, but no link was supplied.
     'exhibitor'                   needs a stall rate first
     'assistive-tech-innovator'    needs a rate first
     'business-meet'               needs a fee decision first
     'shopping-fest-seller'        needs a stall rate first
     'sponsor'                     needs package rates first
     'workshop'                    needs a fee decision first
     The booking site has no "Exhibit & business" section at all yet, so those
     six cannot be linked until they are created in Tickets99.            */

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

module.exports = { DIRECT_LINKS, ALL_CATEGORIES_LINK, buildUrl, BUY };
