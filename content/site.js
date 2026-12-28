/*
 * Verified site facts. Source for every value: the live abilitiesindiaexpo.com (audited 28 Oct 2026).
 * Anything marked verify:true MUST be confirmed by the organiser before launch (shown on pages as a review flag).
 */
const USE_ORIGINAL_MOTTO = false;   // true puts the organiser's original motto wording back

const SITE = {
  baseUrl: 'https://abilitiesindiaexpo.com',      // canonical origin for SEO tags and the sitemap
  /* Where the photographs and the video are served from: the shared S3 bucket
     abilities-india-expo (ap-south-1, Tickets99 account), which Version A uses
     too. Every picture in this project was checked byte-for-byte against the
     bucket copy before this was switched on, so both versions can safely point
     at the same files.

     The bucket sorts pictures into subject folders - banners, gallery, logos,
     people, awards, programmes, video-posters - so there is no single prefix to
     swap. content/s3-media-map.json says which folder each file name is in, and
     is generated FROM the bucket by tools/refresh-media-map.js.

     The local files under assets/img and assets/media stay in the repo: the
     build still reads them for intrinsic width and height. Only the URLs
     written into the pages come from here.

     Set this to '' (or build with AIE_MEDIA_BASE=) to serve everything from
     /assets again. If you change it, change Site:MediaOrigin in
     host/AbilitiesIndiaExpo.Web/appsettings.json to match, or the host's
     Content-Security-Policy blocks every picture on the site. */
  /* SWITCHED BACK ON 11 Nov 2026, after the blocker below was removed.

     It had been set to '' because the preview's CloudFront response-headers
     policy (aie-preview-headers, 0080409c-1560-4ac9-857f-a3ed7d227523) did not
     name this bucket in img-src and had no media-src at all, so S3 URLs blanked
     every photo and stopped the video on the live preview.

     That policy now carries both directives:
         img-src   'self' data: <this bucket> <google translate hosts>
         media-src 'self' <this bucket>
     which matches what host/AbilitiesIndiaExpo.Web/Program.cs builds from
     Site:MediaOrigin, so the .NET host and the CDN agree. Checked against the
     live header, and 99 of 99 images plus the video render under it.

     If images ever vanish on a deploy again, check that policy first - the URLs
     themselves will look perfectly fine, and curl and a link check both pass,
     because neither enforces CSP.

     Visual Studio note: its GenerateStaticSite target runs the build WITHOUT
     AIE_MEDIA_BASE, so it now writes S3 URLs into dist/. That is correct again
     rather than dangerous, since the CDN serves them. Build with
     AIE_MEDIA_BASE= for a fully self-contained local copy. */
  mediaBase: 'https://abilities-india-expo.s3.ap-south-1.amazonaws.com',
  name: 'Abilities India Expo',
  edition: '2nd Edition',
  tagline: 'Transforming Disability into Ability Through Innovation, Inclusion and Opportunity',
  positioning: 'Multifaceted International Expo for Persons with Disabilities (Divyangjan) & the Elderly',
  /* The motto, in one place. The home page and the About page each carried their
     own wording of it, both ungrammatical ("the underprivileged and distressed
     life", "help to start a new life"). They read from these two fields now.

     ORGANISER TO APPROVE. Two changes were made to the live site's wording:
       1. Grammar. "the underprivileged and distressed life" -> "an ...", and
          "help to start a new life" -> "help them start a new one" (the original
          repeated "life" twice and left the infinitive dangling).
       2. Framing. The original said the expo's purpose was "to take them out of
          an underprivileged and distressed life", which describes disabled and
          elderly people as a condition to be removed from. That reads badly next
          to this site's own line - "every ability has a place here". The
          replacement keeps the founder's meaning (opportunity, independence, a
          new start) without defining the audience by deficit.

     The original wording is kept below. Set USE_ORIGINAL_MOTTO at the top of this
     file to true if the organiser prefers it; nothing else changes. */
  motto: 'Empowering persons with disabilities and elderly people — opening the way to independence, opportunity and a new start.',
  mottoLong: 'Empowering persons with disabilities and elderly people is the main objective of Abilities India Expo — opening the way to independence, opportunity and a new start.',
  mottoOriginal: 'Empowering persons with disabilities and elderly people — to take them out of an underprivileged and distressed life, and help them start a new one.',
  mottoLongOriginal: 'Empowering persons with disabilities and elderly people is the main objective of Abilities India Expo — to take them out of an underprivileged and distressed life, and help them start a new one.',
  format: 'Both B2B and B2C',

  event: {
    /* NEW DATES CONFIRMED BY THE ORGANISER, 22 Dec 2026: 12, 13 and 14 April 2027, at KTPO.

       This replaces the December 2026 dates and the postponement that followed them. Every trace
       of the postponement has been taken off the site - the announcement band on the home page,
       the notice on the Explore and Venue pages, the poster dialog, the "Postponed to February"
       stand-in date strings (datesValue / datesStatus / datesNote / datesNoteShort), the
       EventPostponed status in the structured data and the postponement clause in the refund
       policy. datesLabel is once again the ONE place a date is written as words.

       startDate and endDate drive the home page countdown and the schema.org Event, and both are
       back to normal: the countdown counts down to 12 April 2027 and the Event declares
       EventScheduled with real dates, so the event rich result can return.

       The edition now reads 2027 across the site to match - it read 2026 while this was a
       December 2026 event. THE ORGANISER'S OWN ARTWORK STILL SAYS 2026, and the Short Film Fest
       poster has "20, 21, 22 DECEMBER 2026" printed into it, so that poster stays off its page
       until re-dated artwork arrives (content/experiences.js, datesOnArtwork). */
    startDate: '2027-04-12',
    endDate: '2027-04-14',
    datesLabel: '12 – 14 April 2027',

    /* REGISTRATION IS OPEN AGAIN, 28 Dec 2026. The pause that ran from 11 Dec 2026 is lifted and
       every way in is back exactly where it was - the header Register button, the ticket cards,
       the Register panel on each category page, the fee rows, the pass chooser, the hero and
       CTA-band buttons, the Register page, the advertising and sponsorship buttons, and the
       links that open the registration partner. Nothing had been deleted while it was paused;
       this one flag put them all back.

       CHECKED BEFORE FLIPPING IT, because the whole site depends on one external host and
       nothing here falls back (see content/tickets99-links.js at BUY). All 19 distinct booking
       URLs the site can produce - the 12 in DIRECT_LINKS, the second Sponsor link, the three
       advertising links and the seminar, matrimonial and Cultural Fest links in content/fees.js
       - were fetched on 28 Dec 2026: every one answered 200 on register.abilitiesindiaexpo.com
       with no redirect, and each one rendered its OWN category rather than the whole-catalogue
       fallback a bad token produces. Verified by the ticket names served in each page (Visitor;
       Job Seeker; the six exhibitor stall sizes; both awards; the six sponsor tiers; the three
       workshop slots; B2B and Investors Meet; SHORT FILM FEST; the three special sponsorships;
       standees, digital standees and AD slots; the VIP and Delegate pass options; MATRIMONIAL
       SERVICES REGISTRATION; Music, Music group, Group Dance and Fashion Show). The booking
       site's own title now reads "Abilities India Expo 2027 2nd Edition", so it carries the
       April 2027 dates too. Re-run that check before any future launch; do not assume it.

       TO PAUSE AGAIN: set this back to true. regStatus and regNote below are kept for exactly
       that, and are what every gated button prints in place of itself. */
    registrationPaused: false,
    regStatus: 'Registration opens soon',
    regNote: 'Online registration opens soon.',

    timings: null,                     // NOT published on the live site
    timingsVerify: true,
    venue: {
      name: 'KTPO International Exhibition and Convention Centre',
      short: 'KTPO, Bengaluru',
      locality: 'Whitefield, Bengaluru',
      region: 'Karnataka',
      country: 'IN',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=KTPO+International+Exhibition+and+Convention+Centre+Bengaluru',
      /* Turn-by-turn navigation, as opposed to mapUrl which just shows the place.
         Both are built from Google's documented ?api=1 endpoints and resolve on
         their own. Never put a shortened link here: the one that used to be
         hard-coded on the venue page resolved to a Google search, not a map. */
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=KTPO+International+Exhibition+and+Convention+Centre%2C+Whitefield%2C+Bengaluru',
    },
    eligibility: null,                 // who may attend / age policy — not published
  },

  firstEdition: { venue: 'Rajiv Gandhi Indoor Stadium, Kochi, Kerala', dates: '31 January – 2 February 2025', time: '11 AM – 8 PM' },

  /* Forward-looking figures. They appear in exactly one place, the numbers band on the home
     page (build/home-b.js), and the icon beside each one is positional - statIcons there is a
     four-item array indexed by position, so REORDERING THIS LIST SILENTLY SWAPS THE ICONS.

     REVISED BY THE ORGANISER, 4 Dec 2026, downwards on two of the four:
       Exhibitors  1,000+ -> 300+
       Speakers       50+ -> 30+
       Sessions 30+ -> Sections 10+   (a different thing counted, not a smaller count; the icon
                                       moved with it, 'presentation' -> 'layout-grid')
     Expected visitors was not changed and still reads 1,00,000+.

     TWO FIGURES ELSEWHERE ON THE SITE NOW DISAGREE WITH THESE, and neither was in the
     instruction, so neither was touched:
       /exhibitors/  "more than 1,000 exhibitors from different states of India"
                     (build/pages-b.js) - directly contradicts 300+ here;
       /visitors/    50,000+ expected visitors - the older conflict with 1,00,000+ above.
     Both are on the pending list for the organiser (section 10). */
  stats: [
    { value: '1,00,000+', label: 'Expected visitors', verify: true },
    { value: '300+', label: 'Exhibitors', verify: true },
    { value: '10+', label: 'Sections', verify: true },
    { value: '30+', label: 'Speakers', verify: true },
  ],

  organiser: {
    name: 'Walshal Abilities And Assistive Technologies Private Limited',
    url: 'https://www.walshal.com/',
    founder: 'Simon George',
  },
  contact: {
    phone: '+91 8848367546',
    whatsapp: '918848367546',
    /* ONE address for the whole site (organiser's instruction, 12 Nov 2026).
       info@abilitiesindiaexpo.com was removed and every place that showed it - header,
       footer, schema.org record, contact form, registration-interest links, media and
       press enquiries, and the contact block on the legal pages - now shows the Gmail
       address instead.

       This REVERSES the earlier arrangement, in which info@ was primary and the Gmail
       address sat beside it in the footer. Three of this project's own audit documents
       recommended the opposite - dropping the Gmail address as a credibility risk in
       front of sponsors and government bodies (see ABILITIES_INDIA_EXPO_REMAINING_ISSUES.md
       M5). The organiser has decided the other way, presumably because the Gmail inbox is
       the one actually being read. Those documents are left as the record of what was
       advised; this is what was chosen.

       Kept as an ARRAY because build/build.js maps over it for the contact page's email
       list, so a second address can be added back by appending one here. Nothing indexes
       past [0] any more - the four places that used to read emails[1] for press and legal
       enquiries now read emails[0] - so adding one will not silently split the site
       between two addresses again. */
    emails: ['abilitiesindiaexpo@gmail.com'],
    address: {
      line: 'No. 4/461, 2nd Floor, Suite # 1995, Valamkottil Towers, Judgemukku, Kakkanad',
      city: 'Kochi', postcode: '682021', region: 'Kerala', country: 'IN',
    },
  },
  msmePortal: 'https://my.msme.gov.in/MyMsme/Reg/COM_MatuDomAppForm.aspx',
  /* The MSME stall grant carried over from the previous edition: the approval text and the portal
     link are both 2023, for a different venue. Set true again once the organiser supplies the 2026
     approval and link. While false: no link from the Exhibitors page or the Expo menu, and
     /msme-stall-grant/ is still built (so an old bookmark does not 404) but is noindex. */
  msmeGrantActive: false,

  /* Tickets99 — ONE parent event. All values are public (no secrets in the browser).
   *  - uniqueCode: the event's Tickets99 UniqueCode (URL slug)            -> organiser/Tickets99 admin
   *  - buyBase:    booking page. Main site form:  https://www.tickets99.com/buy/{uniqueCode}/ticket
   *                Subdomain / CNAME form:        https://{code}.tickets99.com/buy/ticket
   *  - mode:       'link'  -> open Tickets99 (works today, no Tickets99 change)
   *                'embed' -> iframe on /register/ (needs this domain in Tickets99 frame-ancestors = a Tickets99 deploy)
   * Per-ticket `ti` (encrypted TicketDetailId) is copied from the Tickets99 admin "ticket URL" — it cannot be computed here.
   */
  tickets99: {
    /* THE EVENT WAS RENAMED ON TICKETS99 (organiser, 12 Nov 2026).
       abilities-india-expo-2026-2nd-edition -> abilitiesindiaexpo, in both the
       slug and the booking subdomain. The old host had not merely changed name,
       it had stopped working: checked on 12 Nov 2026,
         https://abilities-india-expo-2026-2nd-edition.tickets99.com/buy/ticket?ti=...
       answered 200 but 302'd to https://www.tickets99.com/ - the Tickets99 front
       page - so every registration button on this site was dropping the buyer on
       a generic homepage with their ticket lost. The new host serves the same
       ?ti= and ?ci= tokens directly, with no redirect.

       The TOKENS THEMSELVES DID NOT CHANGE. Only the host and the slug moved, so
       every ?ti=/?ci= value already in content/fees.js and
       content/tickets99-links.js stays exactly as the organiser supplied it. */
    uniqueCode: 'abilitiesindiaexpo',
    buyBase: 'https://register.abilitiesindiaexpo.com/buy/ticket',
    mode: 'link',
    embedOrigin: null,
  },

  // verified on the live abilitiesindiaexpo.com header/footer (28 Oct 2026)
  social: [
    { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/profile.php?id=100089079331446' },
    { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/abilitiesindiaexpo' },
    /* URL moved to x.com (10 Nov 2026): twitter.com 301s there anyway, so this removes a redirect
       hop on 100 link instances and points at the canonical domain. The ICON is deliberately still
       the bird — Lucide carries no X brand mark (its "X" is the close cross), so swapping it would
       put a plain ✕ in the social row. Replacing it needs a brand SVG from the organiser. The
       accessible name already reads "X (Twitter)", so screen-reader users hear the current name. */
    { name: 'X (Twitter)', icon: 'twitter', url: 'https://x.com/AbilitiesIndia' },
    { name: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/company/abilities-india-expo/' },
  ],
};

if (USE_ORIGINAL_MOTTO) {
  SITE.motto = SITE.mottoOriginal;
  SITE.mottoLong = SITE.mottoLongOriginal;
}

module.exports = SITE;
