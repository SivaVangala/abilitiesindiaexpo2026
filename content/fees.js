/*
 * PARTICIPATION FEES — supplied by the organiser on 5 November 2026, plus the pass list from
 * their registration form. Keyed by ticket slug (see content/tickets.js).
 *
 * Rule for this file: quote the organiser, never compute on their behalf.
 *   gst: 18   → they stated "+18% GST" AND gave the inclusive total, so `total` is theirs too.
 *   gst: null → they gave a bare figure with no GST line. The page then prints
 *               "+ GST as applicable" and NO total, rather than inventing one.
 * The three gst:null rows (Music group, and both award entry fees) are on the pending list in
 * docs/client-report/pending-questions.md awaiting the organiser's confirmation.
 */

const FEES = {
  /* ---- Seminars: two pass types, three days, 9.30 am – 5.30 pm ---- */
  'seminar-delegate': {
    heading: 'Seminar passes and fees',
    /* Reworded 10 Nov 2026 when the stepped chooser was removed: the old line told the visitor to
       "choose a single-day pass or a pass for all three days" on a page that no longer offers that
       choice. It now says where the choice is actually made, so the Register button is not a
       surprise. Single day / all three days, and the student and PwD rates, are picked on the
       booking page. */
    intro: 'Seminars run from 9.30 am to 5.30 pm on each day of the expo. Pick the pass you want below — the duration, and the student and disability rates, are chosen on the registration page.',
    groups: [
      {
        name: 'VIP Pass', icon: 'crown', tone: 't-amber',
        /* One button for the whole pass type. The booking page lists Single Day and All Three
           Days and the buyer picks there, so the site does not ask them to choose first
           (organiser, 10 Nov 2026 - the three-step chooser that used to be here made the same
           choice twice). Verified: this link opens "Vip Pass" with both durations. */
        url: 'https://register.abilitiesindiaexpo.com/buy/ticket?ci=kmqyi91ttqy4fKWhTjOI2g==',
        rows: [
          { what: 'Single day', base: 10000, gst: 18, total: 11800 },
          { what: 'All three days', base: 30000, gst: 18, total: 35400 },
        ],
        includesTitle: 'What the VIP Pass includes',
        includes: [
          'Premium front-row seating with a personalised name board',
          'The opportunity to interact with VIPs',
          'Access to an exclusive VIP dining area',
          'Breakfast, buffet lunch and evening refreshments',
        ],
      },
      {
        name: 'Delegate Pass', icon: 'ticket', tone: 't-purple',
        /* Verified: this link opens "Normal Delegate Pass" listing all six combinations -
           NGO / Company / Individual, Student and Person With A Disability, each at Single Day
           and All Three Days - which is exactly what this group describes. */
        url: 'https://register.abilitiesindiaexpo.com/buy/ticket?ci=NbDpBvoWkhB~TMP2-UoQ3A==',
        rows: [
          { what: 'Single day', base: 5000, gst: 18, total: 5900 },
          { what: 'All three days', base: 15000, gst: 18, total: 17700 },
          { what: 'Student — single day', base: 3000, gst: 18, total: 3540 },
          { what: 'Student — all three days', base: 9000, gst: 18, total: 10620 },
          { what: 'Person with a disability — single day', base: 3000, gst: 18, total: 3540 },
          { what: 'Person with a disability — all three days', base: 9000, gst: 18, total: 10620 },
        ],
        includesTitle: 'What the Delegate Pass includes',
        includes: [
          'Seating behind the VIP area',
          'Breakfast, buffet lunch and evening refreshments',
        ],
      },
    ],
  },

  /* ---- Matrimonial Meet: FREE from 30 November 2026 ----
     It was Rs 1,000 + 18% GST = Rs 1,180, the organiser's figure of 5 Nov 2026. They dropped the fee
     on 30 Nov 2026, so this entry is now marked up exactly like the Visitor, Job Seeker and Business
     Meet entries below - `free: true` plus a note - and that one flag is what prints the "Free" badge
     on every matrimonial card, the Price row in the Register panel, and the free line on the page.
     The old amounts are NOT left behind as a commented-out row: a figure lying in this file is the
     kind of thing a later SHOW_FEE_AMOUNTS build switches back on. It is in git if it is ever needed.

     `url` HERE RATHER THAN IN tickets99-links.js, deliberately. Every other free category registers
     straight through from its card, but the organiser asked for this one to open its page first with
     the button on the page doing the booking (see content/tickets99-links.js), and that is still what
     they want now the fee has gone. The free block in build/lib.js renders this link as its Register
     button; before it did, marking this category free would have silently removed the only way to
     register from the page, because the link used to hang off the fee row that `free` replaces. */
  'matrimonial-meet': {
    free: true,
    heading: 'Registration fee',
    freeNote: 'There is no fee to register a profile or to attend the meet.',
    /* Link supplied 6 Nov 2026; opens the MATRIMONIAL SERVICES ticket. */
    url: 'https://register.abilitiesindiaexpo.com/buy/ticket?ti=y0~pOQ4w1M9Ph5msBf371g==',
    bookLabel: 'Register for the Matrimonial Meet',
  },

  /* ---- Cultural Fest: FREE from 1 December 2026 ----
     Every performance option was paid until today: Music Rs 2,000 + 18% = Rs 2,360, Music group
     Rs 5,000, Group dance Rs 5,000 + 18% = Rs 5,900, Fashion Show Rs 2,000. The organiser dropped
     all four fees on 1 Dec 2026, the day after the Matrimonial Meet. As there, the amounts are
     deleted rather than commented out, so a later SHOW_FEE_AMOUNTS build cannot resurrect them.

     THE ROWS STAY, which is the whole difference from the Matrimonial Meet. That category had one
     option, so `free` plus a single `url` says everything. This one has FOUR, each a different
     ticket on the booking site, and the rows are both the only place a performer learns which entry
     categories exist and the only way to reach the right one. Four links cannot collapse into one
     button, so build/lib.js renders a free block WITH its option rows - see the three shapes of
     free documented at feeBlock. With no amounts left, each row is now a name and a Register button.

     The ?ti= / ?ci= tokens below are untouched and still exactly as the organiser supplied them;
     only the money is gone. Fashion Show keeps the ?ci= CATEGORY form it arrived in and still opens
     the same ticket as /programs/fashion-show-model/ - one fashion show, two ways in. */
  'cultural-fest-performer': {
    free: true,
    heading: 'Performance registration fees',
    freeNote: 'There is no fee to enter any of the performances below. Pick the one you are entering.',
    groups: [{
      rows: [
        { what: 'Music', ti: 'sdfR-Q8znS5sre06IN6iyQ==' },
        { what: 'Music group', ti: 'HFhchjfhU77DNuaVM20lXA==' },
        /* ITS OWN TICKET SINCE 14 Nov 2026. This row used to carry the "perform showcase" CATEGORY
           link, which only dropped the entrant into the Perform & showcase section to find Group
           dance among the other tickets. The ?ti= below opens the Group Dance ticket itself, read
           that day as "CULTURAL FEST - Group Dance - Cinematic/Wheelchair dance/Classical dance",
           which is this row exactly, down to the three styles named in it. */
        { what: 'Group dance — cinematic, wheelchair or classical',
          url: 'https://register.abilitiesindiaexpo.com/buy/ticket?ti=WBFBUZ~Kh0dq6NKEHfITIA==' },
        /* BELOW GROUP DANCE, and below it on purpose (organiser, 19 Nov 2026: "post fashion show
           below group dance"). The Fashion Show is one of the Cultural Fest's own stage programmes,
           so a performer reading this list had no way to register for it from here - the only route
           was the separate /expo/fashion-show/ page added the same day. Both routes exist and both
           open the SAME booking link, which is the point. */
        { what: 'Fashion Show',
          url: 'https://register.abilitiesindiaexpo.com/buy/ticket?ci=m2AjvEA22S9j43siQowvgw==' },
      ],
    }],
  },

  /* ---- Short Film Fest ---- */
  'short-film-entry': {
    heading: 'Entry fee',
    groups: [{ rows: [{ what: 'Short Film Fest entry', base: 10000, gst: null, total: null }] }],
  },

  /* ---- Awards: the jury selects from the entries ---- */
  'assistive-technology-award': {
    heading: 'Entry fee',
    intro: 'Entries are selected by the award jury.',
    groups: [{ rows: [{ what: 'Assistive Technology (Innovation) Awards — startups, companies and individuals', base: 5000, gst: null, total: null }] }],
  },
  'achievement-award': {
    heading: 'Entry fee',
    intro: 'Entries are selected by the award jury.',
    groups: [{ rows: [{ what: 'Achievement Awards — NGOs and individuals', base: 3000, gst: null, total: null }] }],
  },

  /* ---- Free to register ---- */
  /* These notes are printed after a bold "Free" (build/lib.js, .fees__freeline), so they must ADD to
     that word rather than repeat it. Reworded 10 Nov 2026: the job seeker and employer pages both
     read "Free Job Fair registration is free. There is no fee to take part." - the word free three
     times in one line - and the two pages carried the same sentence although an employer registers
     to recruit, not to look for work. The visitor line said it twice. */
  /* No service charge, confirmed by the organiser on 14 Nov 2026. This was the open
     "any fee to take part in the pre-arranged buyer meetings?" question in
     docs/client-report/pending-questions.md. A free category still needs its own
     registration link before the button can open anything - see tickets99-links.js. */
  'business-meet': { free: true, heading: 'Registration fee', freeNote: 'There is no fee for either registration — B2B or the Investors Meet.' },
  /* FREE FROM 1 Dec 2026, with the rest of the Cultural Fest. This is the Fashion Show's OWN
     category (T16), the second of its two routes - the first is the Fashion Show row inside
     'cultural-fest-performer' above, and both open the same booking link. It had no entry in this
     file at all while it was paid, which meant /programs/fashion-show-model/ fell through to
     build.js's bare "This category is free." fallback for free fixtures and showed no Free badge
     anywhere. An entry here is what gives it the same green badge and free line as every other free
     category. It needs no `url`: its link is in content/tickets99-links.js and registers straight
     through from the card, which is what the organiser asked for on 17 Nov 2026. */
  'fashion-show-model': { free: true, heading: 'Registration fee', freeNote: 'There is no fee to register and walk the ramp.' },
  'job-seeker': { free: true, heading: 'Registration fee', freeNote: 'There is no fee to register or to take part in the Job Fair.' },
  /* 'employer' WAS HERE AND IS DELIBERATELY GONE (organiser, 14 Nov 2026). It read
     "There is no fee to register as an employer at the Job Fair", which stopped being
     true the moment the employer's Register button was pointed at the exhibitor stall
     booking - see content/tickets99-links.js. With no entry here the page prints no
     price at all and the employer sees the stall rates on the booking page, which is
     what every other paid category on this site does. Do not put a free row back
     without changing that link too; the two have to agree. */
  'visitor': { free: true, heading: 'Registration fee', freeNote: 'Entry to the expo halls and all the fests costs nothing.' },
};


/* The seminar pass chooser that used to live here was REMOVED on 10 Nov 2026 at the
   organiser's request. It asked for pass type, then category, then duration - and the
   booking page it handed over to then asked for exactly the same thing again, because the
   Tickets99 categories already list every combination. Making the same choice twice is worse
   than making it once, so the site now shows the two pass types with what each includes, and
   one Register button each; the buyer picks their category and duration on the booking page.
   The rates below are kept: they are the organiser's own figures and are what the published
   fee list is built from, should prices be shown again (build/lib.js SHOW_FEE_AMOUNTS).
   The previous version of this file is in git if the stepped chooser is ever wanted back. */

/* The lowest amount a person could actually pay, for the "From ₹x" badge.
   A row with no stated GST contributes its base figure — the only number the organiser gave. */
function feeFrom(slug) {
  const f = FEES[slug];
  if (!f || f.free) return null;
  const amounts = f.groups.flatMap(g => g.rows.map(r => r.total != null ? r.total : r.base));
  if (!amounts.length) return null;
  return { min: Math.min(...amounts), exact: amounts.length === 1, approx: f.groups.some(g => g.rows.some(r => r.total == null)) };
}

module.exports = { FEES, feeFrom };
