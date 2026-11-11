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
        url: 'https://abilities-india-expo-2026-2nd-edition.tickets99.com/buy/ticket?ci=kmqyi91ttqy4fKWhTjOI2g==',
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
        url: 'https://abilities-india-expo-2026-2nd-edition.tickets99.com/buy/ticket?ci=NbDpBvoWkhB~TMP2-UoQ3A==',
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

  /* ---- Matrimonial Meet ---- */
  'matrimonial-meet': {
    heading: 'Registration fee',
    /* Link supplied 6 Nov 2026; opens the MATRIMONIAL SERVICES ticket. It sits here rather than in
       tickets99-links.js because the organiser asked for this one to open its page first, with the
       button on the page doing the booking. */
    groups: [{ rows: [{ what: 'Matrimonial Services registration', base: 1000, gst: 18, total: 1180,
      url: 'https://abilities-india-expo-2026-2nd-edition.tickets99.com/buy/ticket?ti=y0~pOQ4w1M9Ph5msBf371g==' }] }],
  },

  /* ---- Cultural Fest: per performance type ---- */
  'cultural-fest-performer': {
    heading: 'Performance registration fees',
    groups: [{
      rows: [
        { what: 'Music', base: 2000, gst: 18, total: 2360, ti: 'sdfR-Q8znS5sre06IN6iyQ==' },
        { what: 'Music group', base: 5000, gst: null, total: null, ti: 'HFhchjfhU77DNuaVM20lXA==' },
        /* No link of its own was supplied for Group dance. The "perform showcase" link the
           organiser sent (6 Nov 2026) opens the Perform & showcase section - the same section the
           two tickets above sit in, confirmed by opening all three - so it lands the entrant in the
           right place to pick Group dance, rather than leaving the row with no way to register.
           Replace this with a Group-dance-specific ?ti= link when the organiser supplies one. */
        { what: 'Group dance — cinematic, wheelchair or classical', base: 5000, gst: 18, total: 5900,
          url: 'https://abilities-india-expo-2026-2nd-edition.tickets99.com/buy/ticket?ci=mxCcXkF5qp325zotHhrmQw==' },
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
  'job-seeker': { free: true, heading: 'Registration fee', freeNote: 'There is no fee to register or to take part in the Job Fair.' },
  'employer': { free: true, heading: 'Registration fee', freeNote: 'There is no fee to register as an employer at the Job Fair.' },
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
