/*
 * Abilities India Expo — static site build.
 *   npm run build   -> dist/ (pretty URLs: /programs/visitor/ -> dist/programs/visitor/index.html)
 * Content lives in /content, layout + components in build/lib.js. No runtime dependencies.
 */
const fs = require('fs');
const path = require('path');
const L = require('./lib');
const { SITE, CATEGORIES, TICKETS, EXPERIENCES, esc, icon, img, flag, nt, tel } = L;
const FAQ = require('../content/faq');

const DIST = path.join(L.ROOT, 'dist');
const pages = [];
const add = (p) => pages.push(p);
const HOME = ['Home', '/'];
const ev = SITE.event;

/* ======================================================================
   HOME
   ====================================================================== */
const audiences = [
  ['accessibility', 't-red', 'A person with a disability', 'Technology, jobs, culture and free on-site support', '/visitors/#pwd'],
  ['heart-pulse', 't-teal', 'A senior citizen', 'Elderly services, health and evening programs', '/expo/elderly-services/'],
  ['users', 't-purple', 'A family member or caregiver', 'Seminars, care services and support', '/visitors/#families'],
  ['briefcase', 't-purple', 'Looking for a job', 'Meet employers at the Job Fair', '/programs/job-seeker/'],
  ['building-2', 't-ink', 'An employer', 'Hire talent at the Job Fair', '/programs/employer/'],
  ['store', 't-ink', 'An exhibitor or sponsor', 'Stalls, business meets and partnerships', '/exhibitors/'],
  ['palette', 't-red', 'An artist or filmmaker', 'Perform, screen your film or sell your work', '/programs/?cat=stage'],
  ['graduation-cap', 't-teal', 'A professional or NGO', 'Seminars, networking and awards', '/programs/seminar-delegate/'],
];
const expCard = (e) => `<article class="xcard ${e.tone}">
  ${icon(e.icon, 'xcard__ic')}
  <h3><a href="/expo/${e.slug}/">${e.name}</a></h3>
  <p>${e.summary}</p>
  <span class="xcard__grp">${e.group}</span>
</article>`;

add(require('./home-b')(L, FAQ)); // VERSION B home page

/* ======================================================================
   PROGRAMS & REGISTRATION hub + one page per ticket category (16 since 19 Nov 2026)
   ====================================================================== */
/* The "Preview data" card that used to stand here is gone (organiser, 10 Nov 2026). It sat at the top
   of /programs/ - the page the Register button in the header of all 50 pages points at - and told
   every visitor that the category names, prices and registration links were provisional.

   The warning it carried is real and still worth having, so it moves to the BUILD LOG rather than
   disappearing: whoever runs the build is told the ticket data is still the development fixture set,
   while visitors are not. Run `node tools/sync-tickets99.js --write` to replace the fixtures with the
   organiser's own Tickets99 configuration and the line stops appearing. */
if (TICKETS.some(x => x.fixture)) {
  console.warn('  NOTE: ticket data is still the development fixture set (content/tickets.js).\n' +
               '        Names, prices and booking links are NOT the organiser\'s confirmed Tickets99 list.\n' +
               '        Sync before launch:  node tools/sync-tickets99.js --write');
}
add({ path: '/programs/', title: `Programs & Registration | ${SITE.name} 2027`,
  description: `All ${TICKETS.length} ways to take part in one event: visit, exhibit, Job Fair, Cultural and Short Film Fest, awards and more. 12–14 April 2027, KTPO Bengaluru.`,
  trail: [HOME, ['Programs & Registration']], ld: [L.eventLd()],
  body: `${L.pageHero({ kicker: 'One event · ' + TICKETS.length + ' registration categories', title: 'Programs &amp; Registration',
    lead: `Everything here belongs to <strong>one event</strong>: ${nt(SITE.name)} 2027, ${ev.datesLabel}, ${nt(ev.venue.short)}. Choose the category that matches what you want to do.`,
    trail: [HOME, ['Programs & Registration']] })}
<section class="sec sec--tight">
  <div class="wrap">
    <form class="filters" role="search" aria-label="Filter registration categories" onsubmit="return false">
      <div class="filters__search">
        <label for="q">Search categories</label>
        <div class="field">${icon('search')}<input id="q" type="search" autocomplete="off" placeholder="e.g. job, film, exhibit"></div>
      </div>
      <fieldset class="filters__cats">
        <legend>Show</legend>
        <div class="chipset">
          <button type="button" data-filter="all" aria-pressed="true">All</button>
          ${CATEGORIES.map(c => `<button type="button" data-filter="${c.id}" aria-pressed="false">${c.label}</button>`).join('')}
        </div>
      </fieldset>
    </form>
    <p class="results" id="results" role="status" aria-live="polite">Showing all ${TICKETS.length} categories</p>
    ${CATEGORIES.map(c => `<section class="tgroup" data-group="${c.id}" aria-labelledby="g-${c.id}">
      <h2 id="g-${c.id}" class="tgroup__h">${icon(c.icon)} ${c.label}</h2>
      <div class="tgrid">${TICKETS.filter(x => x.category === c.id).map(x => L.ticketCard(x, 3)).join('')}</div>
    </section>`).join('')}
    <p class="empty" id="empty" hidden>No categories match. <button type="button" class="linkish" data-clear>Clear the search</button> or <a href="/contact/">ask us</a>.</p>
  </div>
</section>
<section class="sec sec--tight"><div class="wrap how">
  <h2>How registration works</h2>
  ${L.regPaused() ? L.regSoon() : ''}
  <ol class="steps">
    <li><b>Choose</b> the category that fits you.</li>
    <li><b>Read</b> who it is for and whether it is free or paid.</li>
    <li><b>Register</b> with our secure registration partner.</li>
    <li><b>Pay</b> if the category is paid. Free categories skip this step.</li>
    <li><b>Get confirmation</b> with your e-ticket or QR code.</li>
  </ol>
  <p>Need help? Call or WhatsApp <a href="tel:${tel}">${SITE.contact.phone}</a> — we can register with you.</p>
</div></section>`,
});

TICKETS.forEach(tk => {
  const c = L.catOf(tk.category);
  const url = L.bookingUrl(tk);
  const exps = EXPERIENCES.filter(e => e.tickets.includes(tk.slug));
  const related = TICKETS.filter(x => x !== tk && x.category === tk.category).slice(0, 3);
  const trail = [HOME, ['Programs & Registration', '/programs/'], [tk.name]];
  /* 32, not 38. The suffix " | Abilities India Expo 2027" is 28 characters: any name longer
     than 32 produces a title over 60 and Google truncates it. At 38 the Assistive Technology
     Award entry page came out at 62 characters. Names over the cut-off stand alone, which is
     fine - each already begins with the programme name a searcher typed. */
  add({ path: `/programs/${tk.slug}/`, title: tk.name.length > 32 ? tk.name : `${tk.name} | ${SITE.name} 2027`,
    description: `${tk.summary} Part of ${SITE.name} 2027, 12–14 Apr, KTPO Bengaluru.`.slice(0, 158),
    trail, ld: [L.eventLd({ url: `${SITE.baseUrl}/programs/${tk.slug}/` })],
    body: `${L.pageHero({ kicker: `${c.label} · part of ${nt(SITE.name)} 2027`, title: esc(tk.name), lead: esc(tk.summary), trail,
      /* The calendar and pin icons say what these two are to anyone who can see them. A listener
         gets "Dates to be announced. KTPO, Bengaluru." with nothing to say what either IS, which is
         what the organiser heard when testing the read-aloud (10 Nov 2026). The labels below are
         visually hidden, so the badges look the same, and they fix the same gap for a real screen
         reader - the icon-only badge was never announced properly there either.
         `speech-prefix` marks sr-only text that the read-aloud keeps (NOT `speak-label`,
         which already names the read-aloud buttons own label and must stay unspoken); see assets/js/site.js. */
      extra: `<div class="tmeta">${L.priceBadge(tk)}<span class="badge"><span class="sr-only speech-prefix">Event dates: </span>${icon('calendar-days')} ${ev.datesLabel}</span><span class="badge"><span class="sr-only speech-prefix">Location: </span>${icon('map-pin')} ${nt(ev.venue.short)}</span></div>` })}
<section class="sec">
  <div class="wrap tdetail">
    <div class="prose">
      ${tk.fixture ? `<div class="notice" role="note">${icon('info')}<p><b>Preview.</b> This category is based on the current website. The organiser will confirm the final name and details before launch.</p></div>` : ''}
      <h2>Who should register</h2>
      <ul class="ticks">${tk.whoFor.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
      <h2>Highlights</h2>
      <ul class="ticks">${tk.highlights.map(w => `<li>${esc(w)}</li>`).join('')}</ul>
      ${tk.eligibility ? `<h2>Eligibility</h2><p>${esc(tk.eligibility)}</p>` : ''}
      ${/* A category with no fee data of its own used to get a "Price and payment" section here. With
            no amounts published that section only restated that the fee appears at registration, so
            it is dropped for paid categories; a free one still says so, because that is information. */''}
      ${tk.slug === 'workshop' ? L.workshopRates() : ''}
      ${L.FEES[tk.slug] ? (L.FEES[tk.slug].chooser ? L.passChooser(tk.slug) : L.feeBlock(tk.slug))
        : (tk.priceType === 'free' ? '<h2>Price and payment</h2>\n      <p>This category is free.</p>' : '')}
      ${L.termsBlock(tk)}
      ${exps.length ? `<h2>Related experiences</h2><ul class="links">${exps.map(e => `<li><a href="/expo/${e.slug}/">${e.name}</a></li>`).join('')}</ul>` : ''}
    </div>
    <aside class="regbox" id="register" aria-labelledby="reg-h">
      <h2 id="reg-h">Register</h2>
      <dl>
        <div><dt>Event</dt><dd>${nt(SITE.name)} 2027</dd></div>
        <div><dt>Category</dt><dd>${esc(tk.name)}</dd></div>
        <div><dt>Dates</dt><dd>${ev.datesLabel}</dd></div>
        <div><dt>Venue</dt><dd>${nt(ev.venue.name)}, Bengaluru</dd></div>
        ${/* The Price row only appears when there is something to say: "Free". With no amounts
              published, a paid category would otherwise print a row whose value is blank. The pass
              chooser keeps its own link, because that is navigation, not a price — on the seminar
              page it is how a visitor reaches the chooser from the Register panel. */''}
        ${L.priceBadge(tk) ? `<div><dt>Price</dt><dd>${L.priceBadge(tk)}</dd></div>` : ''}
        ${L.FEES[tk.slug] && L.FEES[tk.slug].chooser ? `<div><dt>Passes</dt><dd><a class="regbox__fees" href="#fees">Choose your pass</a><span class="regbox__chosen" data-pass-summary></span></dd></div>` : ''}
      </dl>
      ${url && !L.regPaused() ? L.registerAction(tk, { big: true }) + `<p class="regbox__note">You will continue with our registration partner.</p>`
        : `<p class="status status--soon">${icon('calendar-clock')} ${(L.regPaused() ? esc(ev.regNote) : 'Online registration opens soon.')}</p><p>To register your interest now, call or WhatsApp <a href="tel:${tel}">${SITE.contact.phone}</a> or email <a href="mailto:${SITE.contact.emails[0]}?subject=${encodeURIComponent('Registration interest: ' + tk.name)}">${SITE.contact.emails[0]}</a>.</p>`}
      ${/* A SECOND registration route, when the category has one (content/tickets99-links.js
            SECOND_LINKS). Sponsor has two separate lists on the booking site - the six tiers and
            Special Sponsorship - and one button cannot reach both. It is drawn below the main
            button and styled as the quieter of the two, because it is the narrower offer. */''}
      ${tk.secondBook && !L.regPaused() ? `<p class="regbox__second"><a class="btn btn--line" href="${esc(tk.secondBook.url)}" rel="noopener">${esc(tk.secondBook.label)} <span class="sr-only">(opens the registration site)</span>${icon('external-link')}</a></p>
      <p class="regbox__note">${esc(tk.secondBook.note)}</p>` : ''}
      <p class="regbox__help">${icon('accessibility')} Need support at the venue? Tell us when you register.</p>
    </aside>
  </div>
</section>
${related.length ? `<section class="sec sec--mist"><div class="wrap"><h2>Other ${c.label.toLowerCase()} categories</h2><div class="tgrid">${related.map(x => L.ticketCard(x, 3)).join('')}</div><p class="mt"><a class="btn btn--line" href="/programs/">All ${TICKETS.length} categories ${icon('arrow-right')}</a></p></div></section>` : ''}`,
  });
});

/* Embedded checkout (only used when site.tickets99.mode === 'embed') */
add({ path: '/register/', title: `Register | ${SITE.name} 2027`, description: `Register for ${SITE.name} 2027.`, noindex: true,
  trail: [HOME, ['Programs & Registration', '/programs/'], ['Register']],
  body: `${L.pageHero({ title: 'Register', lead: L.regPaused() ? 'Here is every category of the expo, and what each one is for. Registration itself opens soon.' : 'Choose the category that matches what you want to do. Registration is handled securely by our registration partner.', trail: [HOME, ['Programs & Registration', '/programs/'], ['Register']] })}
<section class="sec sec--tight"><div class="wrap">
  ${L.regPaused() ? L.regSoon() : ''}
  <div id="t99" data-tickets='${esc(JSON.stringify(TICKETS.map(x => ({ slug: x.slug, name: x.name, ti: x.ti }))))}' data-buy="${esc(SITE.tickets99.buyBase || '')}" data-origin="${esc(SITE.tickets99.embedOrigin || '')}">
    ${CATEGORIES.map(c => `<section class="tgroup" aria-labelledby="rg-${c.id}">
      <h2 id="rg-${c.id}" class="tgroup__h">${icon(c.icon)} ${c.label}</h2>
      <div class="tgrid">${TICKETS.filter(x => x.category === c.id).map(x => L.ticketCard(x, 3)).join('')}</div>
    </section>`).join('')}
  </div>
  <p class="status">${icon('info')} Not sure which one fits? Call or WhatsApp <a href="tel:${tel}">${SITE.contact.phone}</a> and we can register with you.</p>
</div></section>`,
});

/* ======================================================================
   EXPLORE THE EXPO hub + experience pages
   ====================================================================== */
add({ path: '/expo/', title: `Explore the Expo — Fests, Job Fair, Awards & Seminars`,
  description: 'Assistive Technology, Accessible Tourism, Medical Tourism, Shopping, Cultural and Short Film Fests, Job Fair, Business Meets, Awards, Seminars and Elderly Services.',
  trail: [HOME, ['Explore the Expo']],
  body: `${L.pageHero({ kicker: "What's on", title: 'Explore the Expo', lead: `Everything that happens at ${nt(SITE.name)} 2027 — all in one event, ${ev.datesLabel}.`, trail: [HOME, ['Explore the Expo']] })}
<section class="sec"><div class="wrap">
  ${['Fests', 'Stage', 'Opportunities', 'Learn', 'Care'].map(g => `<section class="tgroup" aria-labelledby="eg-${g}"><h2 id="eg-${g}" class="tgroup__h">${g}</h2><div class="xgrid">${EXPERIENCES.filter(e => e.group === g).map(expCard).join('')}</div></section>`).join('')}
</div></section>
${L.ctaBand('Ready to take part?', 'All experiences are part of one registration journey.', '/programs/', 'Programs &amp; Registration')}`,
});

EXPERIENCES.forEach(e => {
  const trail = [HOME, ['Explore the Expo', '/expo/'], [e.name]];
  const tks = e.tickets.map(L.ticketBySlug).filter(Boolean);
  add({ path: `/expo/${e.slug}/`, title: `${e.name} | ${SITE.name} 2027, Bengaluru`, description: `${e.summary}`.slice(0, 158), trail,
    body: `${L.pageHero({ kicker: e.kicker, title: e.name, lead: e.summary, trail })}
<section class="sec"><div class="wrap pbody${e.image ? '' : ' pbody--single'}">
  <div class="prose">${e.body}${e.list ? `<h2>${e.list.title}</h2><ul class="ticks cols">${e.list.items.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}</div>
  ${e.image ? `<figure>${img(e.image, e.imageAlt || '')}</figure>` : ''}
</div></section>
${tks.length ? `<section class="sec sec--mist"><div class="wrap"><h2>Register for this</h2><div class="tgrid">${tks.map(x => L.ticketCard(x, 3)).join('')}</div></div></section>` : ''}`,
  });
});

/* ======================================================================
   INFORMATION PAGES
   ====================================================================== */
const simple = (p, title, description, hero, body, opts = {}) => add({ path: p, title: `${title} | ${SITE.name} 2027`, description, trail: [HOME, [hero.crumb || title]], ...opts,
  body: `${L.pageHero({ ...hero, title: hero.title || title, trail: [HOME, [hero.crumb || title]] })}\n${body}` });

simple('/visitors/', 'Visitors', 'Who should visit Abilities India Expo 2027, what you will experience, free on-site support and how to register.',
  { kicker: 'Plan your visit', lead: 'Persons with disabilities, senior citizens, families, professionals and organisations from many states will visit the expo.' },
  `<section class="sec"><div class="wrap prose-wide">
  <h2 id="pwd">If you have a disability</h2><p>Try assistive technology at the Assistive Technology Fest, meet employers at the Job Fair, enjoy the Cultural Fest every evening and use free on-site support — sign language interpreters, personal care, medical service and accessible restrooms.</p>
  <h2 id="families">For families and caregivers</h2><p>Attend seminars on planning for special-needs children, accessible home design, respite and home care, and explore services for elderly relatives. Seminars need a VIP or Delegate pass; everything else in the halls is free to visit.</p>
  <h2>Who visits</h2>
  <div class="vgroups">
    <div><h3>People and families</h3><ul class="ticks"><li>Persons with disabilities, the elderly and their families</li><li>End users of disability products</li><li>Students, schools, colleges and universities</li></ul></div>
    <div><h3>Health and rehabilitation</h3><ul class="ticks"><li>Medical specialists, therapists and physiotherapists</li><li>Centres, clinics and hospitals for rehabilitation</li><li>Healthcare professionals, paramedical staff and consultants</li></ul></div>
    <div><h3>Community and government</h3><ul class="ticks"><li>NGOs and associations of persons with disabilities</li><li>Government, procurement officials and policy makers</li><li>Educators, social workers and volunteers</li></ul></div>
    <div><h3>Business and trade</h3><ul class="ticks"><li>Dealers, distributors and online/offline traders</li><li>Purchase managers from corporate India</li><li>Accessible and medical tourism companies</li></ul></div>
    <div><h3>Design and built environment</h3><ul class="ticks"><li>Engineers, architects and designers</li><li>Mall owners and facility managers</li></ul></div>
    <div><h3>Wellness and fitness</h3><ul class="ticks"><li>Fitness clubs, gyms, yoga and aerobics centres</li><li>Spas, salons and wellness studios</li><li>Dieticians, nutritionists and trainers</li></ul></div>
  </div>
  <h2>Before you come</h2>
  <ul class="ticks"><li>${(L.regPaused() ? 'Registration opens soon — see <a href="/programs/visitor/">Visitor Registration</a> for what it will ask.' : 'Register online — choose <a href="/programs/visitor/">Visitor Registration</a>.')}</li><li>Tell us about any access needs when you register.</li><li>Read <a href="/accessibility/">accessibility at the venue</a>.</li><li>Daily timings: to be announced ${flag('Organiser to confirm')}</li></ul>
</div></section>
${L.ctaBand('Register to visit', `${ev.datesLabel} · ${ev.venue.short}`, null, null, L.bookBtn(L.ticketBySlug('visitor'), 'Visitor Registration', 'btn'))}`);

simple('/exhibitors/', 'Exhibitors', 'Exhibit at Abilities India Expo 2027: why exhibit, exhibitor categories, business meets and the MSME stall grant.',
  { kicker: 'Showcase success', lead: 'Show your technologies and services to visitors, buyers, distributors and partners — and to the people they are built for.' },
  `<section class="sec"><div class="wrap pbody">
  <div class="prose">
    <h2>Why exhibit</h2>
    <ul class="ticks cols"><li>Meet a large audience from many states</li><li>Gain consumer confidence</li><li>Increase brand awareness</li><li>Generate revenue</li><li>Strengthen bonds with existing customers</li><li>Network face to face with industry peers</li><li>Showcase new products</li><li>Increase sales through live demonstrations</li><li>Speak directly to your audience</li><li>Stay competitive in your market</li></ul>
    <h2>Exhibitor categories</h2>
    <div class="vgroups">
      <div><h3>Mobility &amp; daily living</h3><ul class="ticks"><li>Mobility products and orthopaedic aids</li><li>Accessible living</li><li>Household and nutrition</li><li>Personal hygiene and care</li><li>Clothing and protective aids</li></ul></div>
      <div><h3>Sensory &amp; communication</h3><ul class="ticks"><li>Hearing aids</li><li>Speech therapy</li><li>Optics and ophthalmology</li><li>Communication equipment and software</li></ul></div>
      <div><h3>Health &amp; therapy</h3><ul class="ticks"><li>Medical equipment</li><li>Hospitals and nursing homes</li><li>Physiotherapy and physical training</li><li>Nursing and medical care</li><li>Dental products and services</li><li>Addiction counselling services</li></ul></div>
      <div><h3>Fitness, sport &amp; wellness</h3><ul class="ticks"><li>Exercise, leisure and sports equipment</li><li>Fitness equipment and services</li><li>Yoga and wellness services</li></ul></div>
      <div><h3>Made by persons with disabilities</h3><ul class="ticks"><li>Paintings and handicrafts</li><li>Garments</li><li>Agricultural products</li><li>Other products</li></ul></div>
      <div><h3>Learning</h3><ul class="ticks"><li>Education, coaching and training</li></ul></div>
    </div>
    <h2 id="msme">MSME stall grant</h2>
    <p>The Office of the Development Commissioner (MSME) supported a previous edition with financial assistance on stall rent for eligible micro and small enterprises, applied for on the official MSME portal. ${flag('Organiser to confirm whether this applies to 2027, and the deadline')}</p>
    <p><a href="${SITE.msmePortal}">MSME portal application form</a></p>
  </div>
  <figure>${img('Trade-Show.webp', 'Busy exhibition hall with visitors walking between stalls')}</figure>
</div></section>
<section class="sec sec--mist"><div class="wrap"><h2>Exhibitor registrations</h2><div class="tgrid">${['exhibitor', 'assistive-tech-innovator', 'business-meet', 'shopping-fest-seller'].map(s => L.ticketCard(L.ticketBySlug(s), 3)).join('')}</div></div></section>`);

simple('/sponsors/', 'Sponsors & Partners', 'Sponsor or partner with Abilities India Expo 2027 and support inclusion, accessibility and opportunity.',
  { kicker: 'Partner with purpose', lead: 'Put your organisation behind inclusion — alongside the people, institutions and companies building a more accessible India.' },
  `<section class="sec"><div class="wrap prose-wide">
  <h2>Ways to partner</h2>
  <div class="vgroups">
    <div><h3>${icon('megaphone')} Sponsor</h3><p>Support the expo and reach visitors, exhibitors, media and decision makers.</p></div>
    <div><h3>${icon('handshake')} Associate with us</h3><p>NGOs, institutions, associations and government bodies can join as associate partners.</p></div>
    <div><h3>${icon('award')} Support the awards</h3><p>Help recognise achievers and assistive technology innovators.</p></div>
  </div>
  <p>There are six sponsorship packages and three Special Sponsorships. <a href="/sponsorship/">See what each one includes, and the rates</a>.</p>
  <p class="mt"><a class="btn btn--red" href="/programs/sponsor/">Sponsor &amp; Associate Enquiry ${icon('arrow-right')}</a>
  ${(() => { const sp = L.ticketBySlug('sponsor'); return sp && sp.secondBook && !L.regPaused() ? `<a class="btn btn--line" href="${esc(sp.secondBook.url)}" rel="noopener">${esc(sp.secondBook.label)} <span class="sr-only">(opens the registration site)</span>${icon('external-link')}</a>` : ''; })()}</p>
  <h2>Partners of the 1st Edition</h2>
  <ul class="partners">${[['partner1.png', 'MSME Development & Facilitation Office, Government of India'], ['partner2.png', 'Kerala Startup Mission'], ['partner3.png', 'K-DISC'], ['partner4.png', 'K Chittilappilly Foundation'], ['partner5.png', 'NCPEDP'], ['partner6.png', 'Aster Medcity']].map(([f, a]) => `<li>${img(f, a)}</li>`).join('')}</ul>
</div></section>
${L.ctaBand('Start a conversation', 'Tell us about your organisation and goals.', '/programs/sponsor/', 'Sponsor &amp; Associate Enquiry')}`);


/* SPONSORSHIP. Rewritten 16 Nov 2026 from the organiser's own brochure, "sponsorship details
   (5).pdf" - four pages, received that day. It supersedes what was read off Tickets99 on the
   14th, which was incomplete, and it settles three things that had been open:

     - RATES. All nine are published here for the first time. Every one is quoted exactly as the
       brochure quotes it, including the "+ 18% GST" that the brochure prints beside each figure.
       NOTE THIS IS THE ONLY MONEY ON THE WHOLE SITE: SHOW_FEE_AMOUNTS is false in build/lib.js
       and no ticket price appears anywhere. Sponsorship is deliberately the exception, because
       the organiser publishes these rates themselves in a brochure they hand to prospects. If
       they would rather the website stayed silent on money, delete the fee line in the renderer
       below and the rates vanish from the page without touching the data.

     - SILVER, VENUE AND WELL-WISHER now have their benefits. Tickets99 published none for these
       three, so the page used to say "shared on enquiry" for them.

     - SEMINAR & WORKSHOP. Tickets99 gave it the Cultural Fest benefits word for word, which was
       plainly a copy-paste in their listing; the page left it blank rather than reprint the
       error. The brochure confirms that and gives the real ones - a speaking slot of 5-10
       minutes is the distinctive benefit, and it is nothing like the Cultural Fest list.

   VVIP vs VIP IS NOT A TYPO: the brochure honours Title and Platinum by a VVIP and the other
   four by a VIP. Kept as printed.

   Nothing on this page is written by us. Every line is the brochure, repunctuated into sentences
   and nothing more. */
const SPONSOR_TIERS = [
  ['Title Sponsor', '#9a7406', '₹1 crore', 'The expo is presented by the Title Sponsor and mentioned in every major communication.',
    ['TV advertisements (national)', 'Newspaper advertisements (national)', 'Online media advertisements (national)',
     'Logo at the press meet backdrops', 'Presence of the Title Sponsor at the press meets', 'Theatre advertisements',
     'Logo at the main entrance of the venue', 'Logo on the stage backdrops in the seminar, workshop and cultural fest halls',
     'Display in the food courts', 'Display in the exhibition area', 'Standees inside and outside the venue',
     'Logo recognition on the invitation card and brochure', '10 delegates and 2 speakers'], '6m × 6m', 'VVIP'],
  ['Platinum Sponsor', '#4f4185', '₹50 lakhs', 'Proportional coverage across the expo.',
    ['TV advertisements (national)', 'Newspaper advertisements (national)', 'Online media advertisements (national)',
     'Logo at the press meet backdrops', 'Theatre advertisements', 'Main entrance branding',
     'Stage backdrops in the seminar, workshop and cultural fest halls', 'Display in the food courts',
     'Display in the exhibition area', 'Logo recognition on the invitation card, entry pass and brochure',
     '5 delegates and 1 speaker'], '3m × 6m', 'VVIP'],
  ['Diamond Sponsor', '#1b5e8a', '₹25 lakhs', 'Proportional coverage across the expo.',
    ['TV advertisements (national)', 'Newspaper advertisements (national)', 'Online media advertisements (national)',
     'Logo at the press meet backdrops', 'Theatre advertisements', 'Main entrance branding',
     'Stage backdrops in the seminar, workshop and cultural fest halls', 'Display in the food courts',
     '5 delegates'], '3m × 3m', 'VIP'],
  ['Gold Sponsor', '#b8231b', '₹10 lakhs', 'Proportional coverage across the expo.',
    ['Online media advertisements (national)', 'Logo at the press meet backdrops', 'Theatre advertisements',
     'Display in the venue', 'Stage backdrops in the seminar, workshop and cultural fest halls',
     'Display in the food courts', '2 delegates'], '3m × 3m', 'VIP'],
  ['Silver Sponsor', '#5d5a72', '₹5 lakhs', 'Proportional coverage across the expo.',
    ['Online media advertisements (national)', 'Display in the venue',
     'Stage backdrops in the seminar, workshop and cultural fest halls', 'Display in the food courts',
     '1 delegate'], '3m × 2m', 'VIP'],
  ['Venue Sponsor', '#1f7a63', '₹3 lakhs', 'Proportional coverage across the expo.',
    ['Display in the venue', 'Stage backdrops in the seminar, workshop and cultural fest halls',
     'Display in the food courts', '1 delegate'], '3m × 2m', 'VIP'],
];
const SPONSOR_SPECIAL = [
  ['Cultural Fest Sponsorship', '#c2410c', '₹10,00,000', 'Celebrate talent, diversity and the power of inclusion.',
    ['Logo on the cultural fest stage backdrops and branding', 'Acknowledgement during the event',
     'Brand visibility in digital promotions and on social media',
     'The opportunity to present greetings or sponsor a performance', '2 complimentary delegate passes'], null, 'VIP'],
  ['Seminar & Workshop Sponsorship', '#6d28a8', '₹5,00,000', 'Knowledge sharing for a more inclusive world.',
    ['Logo on the seminar and workshop backdrops and branding', 'Acknowledgement during the session',
     'A speaking opportunity of 5 to 10 minutes during the session', '2 complimentary delegate passes'], null, 'VIP'],
  ['Well-Wisher Sponsorship', '#0e7490', '₹1 lakh', 'Support inclusion and empowerment for a more accessible society.',
    ['Certificate of Appreciation', 'The opportunity to display brochures or promotional material',
     'Support a meaningful cause and be part of the change'], null, null],
];

/* ADVERTISING AT THE VENUE. The organiser's rate card, received 16 Nov 2026, with the three
   booking links they supplied beside it. Three products, three sizes or lengths each.

   THE AMOUNTS ARE STORED EXCLUSIVE OF GST AND THE TOTAL IS WORKED OUT HERE, not typed twice.
   The organiser wrote both figures for eight of the nine rows (5,000 + 18% = 5,900 and so on)
   and left the ninth, 2ft x 4ft digital, without a total. Every total they did write is exactly
   1.18 times the amount, so the page derives all nine the same way and the missing one comes out
   at Rs 47,200 - arithmetic on their own figure, not a rate anyone invented. If they ever price a
   row at something other than amount + 18%, it has to stop being derived and be stored as given.

   Deriving it also means the GST rate lives in one place. Should it change, change RATE_GST.

   This is the second block of money on an otherwise priceless site - SHOW_FEE_AMOUNTS is false in
   build/lib.js and no ticket price appears anywhere. Same reason as the sponsorship rates above:
   the organiser publishes these themselves in a rate card they hand to buyers. */
/* RATE_GST, inr and rateRows live in build/lib.js, so the workshop page uses the same ones. */
const ADVERTISING = [
  ['LED walls', '#b45309', 'tv',
    'Your film on every LED wall in the venue, across all three days.',
    [['30 seconds', 5000], ['60 seconds', 10000], ['2 minutes', 20000]],
    'adv-led', 'Book LED wall advertising'],
  ['Standees and roll-ups', '#15803d', 'image',
    'Printed standees and roll-ups outside Hall A and Hall B, in place for all three days.',
    [['1ft × 2ft', 10000], ['2ft × 4ft', 20000], ['4ft × 8ft', 50000]],
    'adv-standee', 'Book standees and roll-ups'],
  ['Digital standees and roll-ups', '#1d4ed8', 'monitor',
    'Digital standees and roll-ups outside Hall A and Hall B, in place for all three days.',
    [['1ft × 2ft', 20000], ['2ft × 4ft', 40000], ['4ft × 8ft', 100000]],
    'adv-digital', 'Book digital standees and roll-ups'],
  /* Not a poster but the same kind of purchase: paid time in front of the expo audience, booked
     by the organisation presenting. The rates are L.WORKSHOP_SLOTS, shared with the workshop
     registration page so the two can never disagree, and the link is the workshop category's own
     (content/tickets99-links.js), not one of the three advertising ones. */
  ['Workshop and demonstration slots', '#6d28a8', 'presentation',
    'Your own slot on the workshop stage to demonstrate a product or service to the hall.',
    L.WORKSHOP_SLOTS,
    'workshop', 'Book a workshop slot',
    `Need longer than 20 minutes? Call <a href="tel:${L.WORKSHOP_MORE_PHONE.dial}">${L.WORKSHOP_MORE_PHONE.show}</a>.`],
];
/* One card per advertising product. Both figures are shown because a buyer comparing a rate card
   needs the amount, and the one they will actually be invoiced is the one with GST in it. */
const adCard = ([name, tone, ic, where, rates, slug, cta, note]) => `<div class="spon" style="--tone: ${tone}">
  <h3>${icon(ic)} ${name}</h3>
  <p>${where}</p>
  ${L.rateRows(rates)}
  ${note ? `<p class="rate-note">${icon('phone')} ${note}</p>` : ''}
  ${(() => { const tk = L.ticketBySlug(slug);
    const u = L.regPaused() ? null : (L.AD_LINKS[slug] || (tk && L.bookingUrl(tk)));
    return u ? `<p class="spon__book"><a class="btn btn--line btn--sm" href="${esc(u)}" rel="noopener">${cta} <span class="sr-only">(opens the registration site)</span>${icon('external-link')}</a></p>` : ''; })()}
</div>`;
/* One card per package. Drop the fee line here and every rate leaves the site at once. */
/* The tone is the colour the brochure gives that package - gold for Title, purple for Platinum,
   deep blue for Diamond and so on - carried through to the card edge and the rate. It is the
   second item in each row above. */
const sponCard = ([name, tone, fee, intro, benefits, stall, honour]) => `<div class="spon" style="--tone: ${tone}">
  <h3>${name}</h3>
  <p class="spon__fee">${fee} <span>+ 18% GST</span></p>
  <p>${intro}</p>
  <ul class="ticks">${benefits.map(x => `<li>${x}</li>`).join('')}</ul>
  ${stall ? `<p class="spon__stall">${icon('store')} Stall ${stall} for display of products, literature and banners</p>` : ''}
  ${honour ? `<p class="spon__vip">${icon('award')} Honoured by a ${honour}</p>` : ''}
</div>`;

/* ADVERTISING IS PART OF THE SITE, not an option (owner, 17 Nov 2026). It was behind
   AIE_VENUE_ADS from 16 Nov so one deploy could ship the language work alone; the cost was that
   every build without the variable - which is every Build and F5 in Visual Studio - quietly took
   the page, the menu entry and the footer link away again. The flag is gone. The three booking
   links were checked against Tickets99 on 16 Nov (LED 30s/60s/2min, printed standees, digital
   standees), each resolving to its own category page rather than the catch-all. */
simple('/sponsorship/', 'Sponsorship',
    'Sponsorship packages for Abilities India Expo 2027: Title, Platinum, Diamond, Gold, Silver and Venue tiers, plus Cultural Fest and Seminar sponsorships.',
  { kicker: 'Partner with purpose', crumb: 'Sponsorship',
    lead: 'Six sponsorship packages, three Special Sponsorships and advertising at the venue are open for the 2nd Edition. Every rate below is exclusive of 18% GST.' },
  `<section class="sec"><div class="wrap prose-wide spon-wrap">
  <h2 id="packages">Sponsorship packages</h2>
  <div class="spons">${SPONSOR_TIERS.map(sponCard).join('')}</div>

  <h2 id="special">Special Sponsorships</h2>
  <p>Each of these supports one part of the programme.</p>
  <div class="spons">${SPONSOR_SPECIAL.map(sponCard).join('')}</div>

  <h2 id="ads">Advertising at the venue</h2>
  <p>LED walls, standees and roll-ups and digital standees are sold separately from the
     sponsorship packages and can be booked on their own.</p>
  <p class="spon-actions"><a class="btn btn--line" href="/advertising/">See advertising rates ${icon('arrow-right')}</a></p>

  <h2 id="book">How to sponsor</h2>
  <p>${(L.regPaused() ? 'Packages are booked on the registration site, which opens again with the rest of registration. Talk to the team in the meantime.' : 'Choose a package on the registration site, or talk to the team first.')}</p>
  <!-- A div, not a <p>: the phone "Read more" script in assets/js/site.js clamps any <p> inside
       main that runs past 90 characters down to two lines. Counting the screen-reader text this
       row is 99, so on a phone it was being turned into a two-line -webkit-box with overflow
       hidden - which threw away the flex gap and left the two pills sitting edge to edge, with a
       stray "Read more" button under them. Keep it a div. 16 Nov 2026. -->
  <div class="spon-actions">${(() => { if (L.regPaused()) return L.regSoon(); const sp = L.ticketBySlug('sponsor');
    const a = sp && sp.bookUrl ? `<a class="btn btn--red" href="${esc(sp.bookUrl)}" rel="noopener">Sponsorship packages <span class="sr-only">(opens the registration site)</span>${icon('external-link')}</a>` : '';
    const c = sp && sp.secondBook ? `<a class="btn btn--line" href="${esc(sp.secondBook.url)}" rel="noopener">${esc(sp.secondBook.label)} <span class="sr-only">(opens the registration site)</span>${icon('external-link')}</a>` : '';
    return a + c; })()}</div>
  <h2>Talk to the team</h2>
  <ul class="ticks">
    <li>Call or WhatsApp <a href="tel:${tel}">${SITE.contact.phone}</a></li>
    <li>Email <a href="mailto:${SITE.contact.emails[0]}">${SITE.contact.emails[0]}</a></li>
  </ul>
</div></section>
${L.ctaBand('Associate with us', 'Tell us about your organisation and what you want from the expo.', '/programs/sponsor/', 'Sponsor &amp; Associate Enquiry')}`);

/* ADVERTISING AT THE VENUE — its own page (organiser, 16 Nov 2026: a page of its own, linked
   from the Sponsorship menu). The rates and the renderer are ADVERTISING and adCard above; this
   page is the only place they are printed, so there is one copy of the figures on the site and
   /sponsorship/ links here rather than repeating them.
   The menu entry in build/lib.js and this page are built together, always, so the navigation
   can never offer a page that does not exist. */
  simple('/advertising/', 'Advertising at the venue',
    'Advertising rates for Abilities India Expo 2027: LED walls, printed and digital standees, and workshop demonstration slots. Every rate shown with 18% GST.',
    { kicker: 'Be seen at the expo', crumb: 'Advertising',
      lead: 'Four ways to put your brand in front of every visitor, sold separately from the sponsorship packages. Each rate is the amount before tax; the figure beneath it is what you pay with 18% GST.' },
    `<section class="sec"><div class="wrap prose-wide spon-wrap">
    ${/* The cards are h3, so the rate card needs an h2 of its own: without it the first heading
         after the page h1 was an h3 and the heading order skipped a level (axe heading-order,
         found by npm run qa, 17 Nov 2026). */ ''}
    <h2 id="rates">Rates</h2>
    <div class="spons spons--4">${ADVERTISING.map(adCard).join('')}</div>

    <h2>What you supply</h2>
    <ul class="ticks">
      <li>LED walls: your finished film, cut to the length you book — 30 seconds, 60 seconds or 2 minutes.</li>
      <li>Standees and roll-ups: print-ready artwork at the size you book.</li>
      <li>Digital standees: your artwork or a short looping film.</li>
      <li>Workshop slots: your own presenter and whatever you are demonstrating. The hall, the stage and the audience are ours.</li>
    </ul>
    <p>Deadlines and file formats are confirmed by the team once a slot is booked.</p>

    <h2 id="book">Book advertising</h2>
    <p>${(L.regPaused() ? 'Each product is booked on its own category on the registration site, which opens again with the rest of registration.' : 'Each product is booked on its own category on the registration site.')}</p>
    <div class="spon-actions">${L.regPaused() ? L.regSoon() : ADVERTISING.map(([name, tone, ic, where, rates, slug, cta]) => {
      const tk = L.ticketBySlug(slug);
      const u = L.regPaused() ? null : (L.AD_LINKS[slug] || (tk && L.bookingUrl(tk)));
      return u ? `<a class="btn btn--line" href="${esc(u)}" rel="noopener">${cta} <span class="sr-only">(opens the registration site)</span>${icon('external-link')}</a>` : '';
    }).join('')}</div>

    <h2>Talk to the team</h2>
    <ul class="ticks">
      <li>Call or WhatsApp <a href="tel:${tel}">${SITE.contact.phone}</a></li>
      <li>Email <a href="mailto:${SITE.contact.emails[0]}">${SITE.contact.emails[0]}</a></li>
      <li><a href="/sponsorship/">Sponsorship packages</a> — if you want the expo presented by your brand rather than advertised in it</li>
    </ul>
  </div></section>
  ${L.ctaBand('Advertise at the expo', 'Tell us which spaces you want and we will hold them while the paperwork is done.', '/programs/sponsor/', 'Sponsor &amp; Associate Enquiry')}`);

simple('/accessibility/', 'Accessibility & Visitor Assistance', 'Accessibility at Abilities India Expo 2027: free on-site services, venue access at KTPO Bengaluru, and how to request support.',
  { kicker: 'Plan an accessible visit', crumb: 'Accessibility', lead: 'Support for visitors with disabilities is free and part of the plan. Here is what is available and how to ask for help.' },
  `<section class="sec"><div class="wrap prose-wide">
  <h2>Free services at the expo</h2>
  <div class="vgroups">
    <div><h3>${icon('hand')} Sign language interpreters</h3><p>Available at the venue for visitors who are deaf or hard of hearing.</p></div>
    <div><h3>${icon('hand-helping')} Personal care service</h3><p>Help with personal care during your visit.</p></div>
    <div><h3>${icon('cross')} Medical service</h3><p>Medical support on site throughout the expo.</p></div>
    <div><h3>${icon('accessibility')} Accessible restrooms</h3><p>Accessible restrooms at the venue.</p></div>
  </div>
  <h2 id="venue">The venue</h2>
  <p><strong>${nt(ev.venue.name)}</strong>, Bengaluru, Karnataka. <a href="${ev.venue.mapUrl}">Open in Google Maps</a>.</p>
  <p>${flag('Organiser to confirm with the venue')} Step-free routes and entrances, accessible parking and drop-off points, lifts, seating and rest areas, quiet space, assistance-animal policy and public transport options will be listed here.</p>
  <h2>Request support</h2>
  <ul class="ticks"><li>Tell us your access needs when you register.</li><li>Or call / WhatsApp <a href="tel:${tel}">${SITE.contact.phone}</a> or email <a href="mailto:${SITE.contact.emails[0]}">${SITE.contact.emails[0]}</a> before your visit.</li><li>Look for the help desk at the entrance on the day ${flag('Organiser to confirm')}</li></ul>
  <h2>This website</h2>
  <p>This website is designed to work with screen readers, keyboards, zoom and voice control. Read our <a href="/accessibility-statement/">accessibility statement</a>.</p>
</div></section>`);

simple('/about/', 'About the Expo', 'About Abilities India Expo and its founder Simon George — mission, journey and recognition.',
  { kicker: 'Our story', crumb: 'About', title: 'About the Expo', lead: `${SITE.name} is organised by ${nt(SITE.organiser.name)} and led by its founder, ${nt(SITE.organiser.founder)}.` },
  `<section class="sec"><div class="wrap journey">
  <div class="founder">
    <div class="founder__img">${img('simon-george-2026.webp', 'Simon George seated in his powered wheelchair, wearing a red shirt, his hand on the control')}</div>
    <div><h2 class="h3">Simon George</h2><p>Managing Director &amp; Chairman, ${nt(SITE.organiser.name)}</p></div>
  </div>
  <div class="prose">
    <h2>Mission</h2>
    <p>${SITE.motto}</p>
    <h2>Led by lived experience</h2>
    <p>Simon George was paralysed below the waist in 1986 while studying B.Tech at MA College of Engineering, Kothamangalam, Kerala. Since then he has worked for the empowerment of persons with disabilities. Governments have acted on his suggestions, and the High Court of Kerala and many offices made their buildings accessible following his efforts.</p>
    <ol class="tl">
      <li class="t-purple"><span class="yr">1986</span><div><h3>A turning point</h3><p>Paralysed below the waist while studying engineering.</p></div></li>
      <li class="t-teal"><span class="yr">2015</span><div><h3>National recognition</h3><p>NCPEDP-Mphasis Universal Design Award (New Delhi, 14 Aug 2015) and the Accessible India Award (Kochi, 12 Sep 2015).</p></div></li>
      <li class="t-purple"><span class="yr">2018</span><div><h3>Shaping policy</h3><p>Presentations on accessible tourism (Government of Kerala) and accessible road transport (New Delhi); memorandum on accessible tourism to the Union Minister for Tourism.</p></div></li>
      <li class="t-teal"><span class="yr">2022</span><div><h3>International</h3><p>Delegate from India at the Dubai Accessible Travel and Tourism International Summit.</p></div></li>
      <li class="t-red"><span class="yr">2025</span><div><h3>1st Edition</h3><p>${SITE.firstEdition.venue}, ${SITE.firstEdition.dates}.</p></div></li>
      <li class="t-red is-now"><span class="yr">2027</span><div class="card"><h3>2nd Edition</h3><p>${nt(ev.venue.name)}, Bengaluru. ${ev.datesLabel}.</p></div></li>
    </ol>
    <p>A documentary about his work, made by film students from Norway, won international awards.</p>
  </div>
</div></section>`);

/* Fallback definition only — pages-b.js replaces this page with the full two-ambassador layout. */
simple('/ambassadors/', 'Ambassadors', 'Padma Shri Dr Boniface Prabhu, wheelchair tennis world champion, is Brand Ambassador of Abilities India Expo 2027.',
  { kicker: 'Voices for ability', lead: 'People who champion the abilities of every person.' },
  `<section class="sec"><div class="wrap amb">
</div></section>`);


simple('/gallery/', 'Gallery', 'Photo gallery from Abilities India Expo — moments from the 1st Edition in Kochi, with captions and descriptions for every image.',
  { kicker: 'Moments', lead: 'Highlights from the 1st Edition, Kochi 2025.' },
  `<section class="sec"><div class="wrap prose-wide"><p>${flag('Gallery awaiting approved photos with captions from the organiser')}</p><p>Every photo will have a caption and a text description, and the gallery will be fully usable by keyboard and screen reader.</p></div></section>`);

simple('/media/', 'Media Coverage', 'Media coverage and press information for Abilities India Expo.',
  { kicker: 'Press', crumb: 'Media Coverage', title: 'Media Coverage', lead: 'Print, broadcast and online media — state, national and international — cover the expo.' },
  `<section class="sec"><div class="wrap prose-wide"><h2>Media enquiries</h2><p>Email <a href="mailto:${SITE.contact.emails[0]}">${SITE.contact.emails[0]}</a> or call <a href="tel:${tel}">${SITE.contact.phone}</a>.</p><p>${flag('Press clippings and video links to be supplied by the organiser')}</p></div></section>`);

simple('/faq/', 'Frequently Asked Questions', 'Answers about dates, venue, registration, tickets, refunds and accessibility at Abilities India Expo 2027.',
  { kicker: 'Help', crumb: 'FAQs', lead: 'Quick answers. Can’t find yours? Call or WhatsApp us.' },
  `<section class="sec"><div class="wrap prose-wide">${L.faqList(FAQ, 2)}</div></section>`,
  { ld: [{ '@type': 'FAQPage', mainEntity: FAQ.flatMap(g => g.items.filter(i => !i.verify)).map(i => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })) }] });

const a = SITE.contact.address;
simple('/contact/', 'Contact', 'Contact Abilities India Expo — phone, WhatsApp, email and office address in Kochi.',
  { kicker: 'Get information', lead: 'Questions about visiting, exhibiting, sponsoring or accessibility? Reach us the way that suits you.' },
  `<section class="sec"><div class="wrap contact">
  <ul class="contact__ways">
    <li>${icon('phone')}<span><b>Call</b><a href="tel:${tel}">${SITE.contact.phone}</a></span></li>
    <li>${icon('message-circle')}<span><b>WhatsApp</b><a href="https://wa.me/${SITE.contact.whatsapp}">Chat on WhatsApp</a></span></li>
    <li>${icon('mail')}<span><b>Email</b>${SITE.contact.emails.map(e => `<a href="mailto:${e}">${e}</a>`).join('<br>')}</span></li>
    <li>${icon('map-pin')}<span><b>Address</b><address>${nt(SITE.organiser.name)},<br>${a.line},<br>${a.city} – ${a.postcode}, ${a.region}</address><a href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent('Valamkottil Towers, Judgemukku, Kakkanad, Kochi 682021')}" target="_blank" rel="noopener">Open in Google Maps</a></span></li>
  </ul>
  ${/* Without JavaScript this form used to do nothing at all: no action, no method, so pressing
        "Send message" discarded whatever had been typed (audit, 10 Nov 2026). The <noscript> block
        below gives that visitor a working route — the same address the form hands off to — instead
        of a button that silently loses their message. The form itself is unchanged, so the
        JavaScript path and its accessible validation behave exactly as before. */''}
  <noscript><p class="notice" role="note">${icon('info')} This form needs JavaScript to open your email app. With JavaScript switched off, please email <a href="mailto:${SITE.contact.emails[0]}">${SITE.contact.emails[0]}</a> or call <a href="tel:${tel}">${SITE.contact.phone}</a> instead.</p></noscript>
  <form class="form" id="contact-form" novalidate data-mailto="${SITE.contact.emails[0]}">
    <p class="full kicker">Have questions?</p><h2 class="full">Send message</h2>
    <p class="full form__req">Fields marked <span aria-hidden="true">*</span><span class="sr-only">with an asterisk</span> are required.</p>
    <div class="full" id="form-errors" tabindex="-1" hidden></div>
    <div><label for="f-name">Your name <span aria-hidden="true">*</span></label><input id="f-name" name="name" autocomplete="name" required aria-describedby="e-name"><p class="err" id="e-name" hidden></p></div>
    <div><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel"></div>
    <div class="full"><label for="f-email">Email <span aria-hidden="true">*</span></label><input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="e-email"><p class="err" id="e-email" hidden></p></div>
    <div class="full"><label for="f-address">Address</label><input id="f-address" name="address" autocomplete="street-address"></div>
    <div class="full"><label for="f-topic">Topic</label><select id="f-topic" name="topic"><option>Visiting</option><option>Exhibiting</option><option>Sponsoring or partnering</option><option>Accessibility support</option><option>Job Fair</option><option>Media</option><option>Something else</option></select></div>
    <div class="full"><label for="f-msg">Message <span aria-hidden="true">*</span></label><textarea id="f-msg" name="message" required aria-describedby="e-msg"></textarea><p class="err" id="e-msg" hidden></p></div>
    <div class="full"><button class="btn" type="submit">Send message ${icon('send')}</button><p class="hint">This opens your email app with the message ready to send. ${flag('Server-side form handler to be connected')}</p></div>
  </form>
</div></section>`);

const policy = (p, title, crumb, body) => simple(p, title, `${title} of ${SITE.name}, organised by ${SITE.organiser.name}.`, { kicker: 'Policy', crumb, lead: '' },
  `<section class="sec"><div class="wrap prose-wide">${body}</div></section>`, { noindex: true });
policy('/privacy/', 'Privacy Policy', 'Privacy', `<div class="notice" role="note">${icon('info')}<p><b>Draft for the organiser’s legal review.</b> The current live policy wrongly says the site is hosted on Wix and must be replaced.</p></div>
<h2>What this website collects</h2><p>This website does not use advertising or tracking cookies. If you change display options, your choices are stored only in your own browser (local storage) and are never sent to us.</p>
<h2>Registration and payments</h2><p>Registrations and payments are handled by our registration partner, under its own privacy policy. ${flag('Name the registration partner and link its privacy policy')}</p>
<h2>Fonts and maps</h2><p>Fonts are loaded from Google Fonts, and venue links open Google Maps. ${flag('Organiser to decide whether to self-host fonts')}</p>
<h2>Translation</h2><p>Where pages are machine-translated, only the website’s own published text is sent to Google Cloud Translation when the site is built. Text you type into forms is never sent for translation.</p>
<h2>Contact</h2><p>${SITE.organiser.name}, ${a.line}, ${a.city} – ${a.postcode}. Email <a href="mailto:${SITE.contact.emails[0]}">${SITE.contact.emails[0]}</a>.</p>`);
policy('/terms/', 'Terms & Conditions', 'Terms', `<div class="notice" role="note">${icon('info')}<p><b>Awaiting organiser-approved text.</b> The live terms are dated 26 July 2023 and refer to the previous website.</p></div><p>${flag('Organiser / legal to supply')}</p>`);
policy('/refund/', 'Refund Policy', 'Refund policy', `<p>Summary of the organiser’s current refund policy for event tickets. ${flag('Organiser to confirm it still applies to the 2027 registrations')}</p>
<ol class="steps steps--plain"><li><b>No refunds.</b> All ticket sales are final and are not refunded, including when a ticket holder cannot attend.</li><li><b>Transfers allowed.</b> You may transfer your ticket to another person. Tell the organiser the new attendee’s details.</li><li><b>If the event is cancelled,</b> all ticket holders are informed by email.</li><li><b>Accessibility.</b> The organiser is committed to an inclusive event. Please share your access needs in advance.</li></ol>`);

simple('/accessibility-statement/', 'Accessibility Statement', 'Accessibility statement for the Abilities India Expo website — standards, features, known limitations and how to report a problem.',
  { kicker: 'Our commitment', lead: 'We want everyone to be able to use this website, including people who use screen readers, keyboards, magnification, voice control or switch devices.' },
  `<section class="sec"><div class="wrap prose-wide">
  <h2>Standard</h2><p>We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. Conformance has not yet been independently verified. ${flag('Statement to be finalised after the QA report and organiser approval')}</p>
  <h2>What we have done</h2>
  <ul class="ticks"><li>Semantic structure: one main heading per page, landmarks and a working “Skip to main content” link.</li><li>Every feature works with a keyboard, with a clearly visible focus indicator.</li><li>Text contrast meets WCAG AA; colour is never the only way information is shown.</li><li>Pages reflow at 400% zoom and support 200% text size.</li><li>Forms have visible labels, clear errors and helpful instructions.</li><li>We respect your device’s reduced-motion setting.</li><li>Optional display settings: text size, contrast, spacing, underlined links and a simplified view.</li></ul>
  <h2>Known limitations</h2>
  <ul class="ticks"><li>Registration and payment take place with our registration partner. Its forms and payment providers are tested separately; see the QA report.</li><li>Some partner logos and older photos are awaiting full descriptions.</li><li>Languages other than English are in preparation.</li></ul>
  <h2>Report a problem</h2><p>If anything on this website is hard to use, tell us: call <a href="tel:${tel}">${SITE.contact.phone}</a> or email <a href="mailto:${SITE.contact.emails[0]}">${SITE.contact.emails[0]}</a>. We will respond and help you register another way.</p>
</div></section>`);

/* 404 */
add({ path: '/404.html', file: '404.html', title: `Page not found | ${SITE.name}`, description: 'Page not found.', noindex: true,
  body: `${L.pageHero({ title: 'We can’t find that page', lead: 'The page may have moved during our website update.', trail: [HOME, ['Page not found']] })}
<section class="sec sec--tight"><div class="wrap"><ul class="links big"><li><a href="/programs/">Programs &amp; Registration</a></li><li><a href="/expo/">Explore the Expo</a></li><li><a href="/accessibility/">Accessibility</a></li><li><a href="/contact/">Contact us</a></li></ul></div></section>` });

/* ======================================================================
   WRITE
   ====================================================================== */
require('./pages-b')(L, pages);
require('./pages-b2')(L, pages);
require('./pages-b3')(L, pages); // styled FAQ + policy pages
require('./pages-b4')(L, pages); // page audit fixes // Knowledge Day-style programme pages + venue, MSME, media, gallery, international, terms // VERSION B creative Exhibitors / Visitors
require('./pages-b5')(L, pages); // live-site parity: registration form details, full legal text, no pending notices
/* Clearing dist/ used to be a single fs.rmSync, which throws EPERM and kills
   the whole build when ONE file is held open by another program - the MSME PDF
   sitting in a Chrome PDF tab does it every time, and it leaves dist/ half
   deleted, which looks like a corrupt build rather than a locked file.
   Delete what can be deleted, keep a list of what could not, and carry on:
   every stale file that matters is rewritten below anyway, and a file still
   held open is by definition one that already exists with the same content. */
const undeletable = [];
const clear = (dir) => {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    let st; try { st = fs.lstatSync(p); } catch { undeletable.push(p); continue; }
    if (st.isDirectory()) { clear(p); try { fs.rmdirSync(p); } catch { /* not empty: something inside is locked */ } }
    else { try { fs.unlinkSync(p); } catch { undeletable.push(p); } }
  }
};
clear(DIST);
if (undeletable.length) {
  console.log(`  NOTE: ${undeletable.length} file(s) are open in another program and were left in place:`);
  undeletable.slice(0, 5).forEach(p => console.log(`    ${path.relative(DIST, p)}`));
  console.log('    They are kept as they are. Close whatever holds them if you need them refreshed.');
}
/* Same reasoning as the clear above: one file open in another program must not
   kill the build. A source file that cannot be read is skipped, and if the copy
   from a previous build is still sitting in dist/ (the tolerant clear leaves
   locked files alone) the site keeps working. Anything genuinely missing is
   caught by the publish script's snapshot gate before it can reach the bucket. */
const uncopied = [];
const copyDir = (src, dst) => {
  fs.mkdirSync(dst, { recursive: true });
  for (const f of fs.readdirSync(src)) {
    const s = path.join(src, f), d = path.join(dst, f);
    let st; try { st = fs.statSync(s); } catch { uncopied.push(s); continue; }
    if (st.isDirectory()) { copyDir(s, d); continue; }
    try { fs.copyFileSync(s, d); } catch { uncopied.push(s); }
  }
};
copyDir(path.join(L.ROOT, 'assets'), path.join(DIST, 'assets'));
if (uncopied.length) {
  console.log(`  NOTE: ${uncopied.length} asset(s) could not be read (open elsewhere) and were not refreshed:`);
  /* existsSync() reports false for a locked file as readily as for a missing
     one, so it cannot tell those apart here - opening it is the only honest
     test, and the publish script's snapshot gate is the real safety net. */
  uncopied.slice(0, 5).forEach(p => {
    const inDist = path.join(DIST, path.relative(L.ROOT, p));
    let state = 'NOT IN dist/ - the build is incomplete';
    try { fs.openSync(inDist, 'r'); state = 'previous copy kept in dist/'; }
    catch (e) { if (e.code !== 'ENOENT') state = 'previous copy kept in dist/ (also locked)'; }
    console.log(`    ${path.relative(L.ROOT, p)}  (${state})`);
  });
}
/* fonts.css is inlined at the top of the single stylesheet (one request, no third-party font host).
   The sheet is minified because low-end phones spend real time parsing it: the stylesheet carries
   several rounds of override blocks and is ~230 KB unminified. Comment-stripping and whitespace
   collapsing only — no rule rewriting, so the cascade is untouched. */
const minifyCss = (css) => {
  /* One left-to-right pass, because comments and strings can hide each other: an apostrophe inside a
     comment ("Google's") must not open a string, and a /* inside a string must not open a comment.
     Strings and url() payloads are parked so the whitespace pass cannot touch them — one cursor rule
     carries an inline SVG, and content:" \2713" depends on its space surviving. */
  const kept = [];
  let out = '', i = 0;
  const n = css.length;
  while (i < n) {
    const c = css[i];
    if (c === '/' && css[i + 1] === '*') { const e = css.indexOf('*/', i + 2); i = e < 0 ? n : e + 2; continue; }
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < n && css[j] !== c) j += css[j] === '\\' ? 2 : 1;
      out += `\u0000${kept.push(css.slice(i, Math.min(j + 1, n))) - 1}\u0000`;
      i = j + 1; continue;
    }
    if ((c === 'u' || c === 'U') && /^url\(/i.test(css.slice(i, i + 4))) {
      const e = css.indexOf(')', i);
      if (e > -1) { out += `\u0000${kept.push(css.slice(i, e + 1)) - 1}\u0000`; i = e + 1; continue; }
    }
    out += c; i++;
  }
  return out
    .replace(/\s+/g, ' ')                      // runs of whitespace -> one space
    .replace(/\s*([{};,>])\s*/g, '$1')         // padding around block/selector punctuation
    .replace(/;\}/g, '}')                      // trailing semicolon before a close brace
    .trim()
    .replace(/\u0000(\d+)\u0000/g, (m, k) => kept[+k]);
};
/* A minifier that silently eats rules would ship an unstyled site, so fail the build instead. */
const braces = (s) => (s.match(/\{/g) || []).length;
const cssSrc = fs.readFileSync(path.join(L.ROOT, 'assets/fonts/fonts.css'), 'utf8') + '\n' + fs.readFileSync(path.join(L.ROOT, 'assets/css/site.css'), 'utf8');
const cssMin = minifyCss(cssSrc);
if (braces(cssMin) !== braces(cssSrc.replace(/\/\*[\s\S]*?\*\//g, ''))) {
  throw new Error(`CSS minify dropped rules: ${braces(cssSrc)} blocks in, ${braces(cssMin)} out. Shipping this would unstyle the site.`);
}
fs.writeFileSync(path.join(DIST, 'assets/css/site.css'), cssMin);
fs.rmSync(path.join(DIST, 'assets/fonts/fonts.css'));

const today = new Date().toISOString().slice(0, 10);

/* ---------------------------------------------------------------------------
   HONEST <lastmod> DATES.

   This used to stamp `today` on every URL in the sitemap, on every build. That is
   the one thing the specification tells you not to do: Google treats lastmod as the
   date of the last SIGNIFICANT content change, and a file where all 48 URLs change
   date every time anything is rebuilt carries no information. Google’s documented
   response is to stop trusting the field for the whole site - so the pages that
   really did change lose the signal along with the ones that did not.

   Instead each page’s rendered HTML is hashed and kept in content/page-lastmod.json.
   A page keeps its recorded date until its own hash changes. The manifest is a source
   file, not a build artefact, so it survives the dist/ wipe and travels with the repo;
   deleting it simply re-stamps everything with today’s date and starts again.

   TWO THINGS ARE STRIPPED BEFORE HASHING, because they change on every build without
   any page having changed:
     ?v=<BUILD_ID> on the stylesheet and script (BUILD_ID is Date.now()), and
     the lastmod dates themselves, which are not in the page HTML anyway.
   Miss the first and every page is "modified" on every build, which is exactly the
   bug this replaces.
   --------------------------------------------------------------------------- */
const LASTMOD_FILE = path.join(L.ROOT, 'content', 'page-lastmod.json');
let lastmod = {};
try { lastmod = JSON.parse(fs.readFileSync(LASTMOD_FILE, 'utf8')); } catch (e) { lastmod = {}; }
const stableHash = (html) => require('crypto').createHash('sha1')
  .update(html.replace(/\?v=[a-z0-9]+/g, '')).digest('hex').slice(0, 16);

const nextLastmod = {};
for (const p of pages) {
  const out = p.file ? path.join(DIST, p.file) : path.join(DIST, p.path, 'index.html');
  const html = L.layout(p);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  const h = stableHash(html);
  const prev = lastmod[p.path];
  nextLastmod[p.path] = (prev && prev.hash === h) ? prev : { hash: h, date: today };
}
const changed = Object.keys(nextLastmod).filter(k => nextLastmod[k].date === today && (!lastmod[k] || lastmod[k].hash !== nextLastmod[k].hash));
fs.writeFileSync(LASTMOD_FILE, JSON.stringify(nextLastmod, null, 1) + '\n');
if (changed.length && Object.keys(lastmod).length) console.log(`  lastmod: ${changed.length} page(s) changed content this build`);

fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.filter(p => !p.noindex).map(p => `  <url><loc>${SITE.baseUrl}${p.path}</loc><lastmod>${(nextLastmod[p.path] || {}).date || today}</lastmod></url>`).join('\n')}
</urlset>
`);
/* NO `Disallow: /register/` HERE ANY MORE, and it must not come back while the page
   carries <meta name="robots" content="noindex">. The two directives contradict each
   other: a crawler that is forbidden to fetch the URL can never read the noindex on it,
   so Google keeps the address in its index as a bare, description-less result instead of
   dropping it. Allowing the crawl is what lets the noindex do its job. The page is still
   kept out of the sitemap and out of the search results - by the noindex, which is the
   directive that actually removes a page. */
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.baseUrl}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, 'pages.json'), JSON.stringify(pages.map(p => ({ path: p.path, title: p.title, description: p.description, noindex: !!p.noindex })), null, 2));
/* Translated pages (tools/translate.js cache + organiser overrides) for languages marked published */
const pageKey = (pp) => (pp === '/' ? 'index' : pp.replace(/^\/|\/$/g, '').replace(/\//g, '__').replace(/\.html$/, ''));
for (const lg of L.LANGS.filter(l => l.code !== 'en' && l.published)) {
  let n = 0;
  for (const p of pages.filter(x => !x.file && x.path !== '/register/')) {
    const ov = path.join(L.ROOT, 'i18n', 'overrides', lg.code, pageKey(p.path) + '.html');
    const cache = path.join(L.ROOT, 'i18n', 'content', lg.code, pageKey(p.path) + '.json');
    const main = fs.existsSync(ov) ? fs.readFileSync(ov, 'utf8') : fs.existsSync(cache) ? JSON.parse(fs.readFileSync(cache, 'utf8')).html : null;
    if (main == null) continue;
    let html = fs.readFileSync(path.join(DIST, p.path, 'index.html'), 'utf8')
      .replace('<html lang="en">', `<html lang="${lg.code}">`)
      .replace(/(<main id="main" tabindex="-1">)[\s\S]*(<\/main>)/, (m, a, z) => a + main + z)
      .replace(/<link rel="canonical" href="[^"]+">/, `<link rel="canonical" href="${SITE.baseUrl}/${lg.code}${p.path}">`)
      .replace(/ aria-current="true">English/, '>English')
      .replace(new RegExp(`(lang="${lg.code}" hreflang="${lg.code}")`), '$1 aria-current="true"');
    if (!lg.reviewed) html = html.replace('<meta name="description"', '<meta name="robots" content="noindex">\n<meta name="description"');
    const out = path.join(DIST, lg.code, p.path, 'index.html');
    fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, html); n++;
  }
  console.log(`  ${lg.code}: ${n} translated page(s)${lg.reviewed ? '' : ' (unreviewed — noindex)'}`);
}

/* Pre-compressed copies (served by http-server -g -b; the .NET host compresses dynamically) */
const zlib = require('zlib');
/* A file held open by another program makes statSync throw EPERM here too.
   Skipping it is safe: the list is only used to pick text files to pre-compress,
   and the locked one (a PDF in a Chrome tab) is not a text file anyway. */
const walk = (d) => fs.readdirSync(d).flatMap(f => {
  const p = path.join(d, f);
  let st; try { st = fs.statSync(p); } catch { return []; }
  return st.isDirectory() ? walk(p) : [p];
});
let skippedZip = 0;
walk(DIST).filter(f => /.(html|css|js|xml|txt|json|svg)$/.test(f)).forEach(f => {
  try {
    const buf = fs.readFileSync(f);
    fs.writeFileSync(f + '.gz', zlib.gzipSync(buf, { level: 9 }));
    fs.writeFileSync(f + '.br', zlib.brotliCompressSync(buf));
  } catch { skippedZip++; }
});
if (skippedZip) console.log(`  NOTE: ${skippedZip} file(s) in use were left uncompressed; they are served as-is.`);
/* Pictures that are not in the S3 bucket. They still work - mediaUrl() leaves
   them on their local /assets path - but they are served from the site's own
   files rather than the picture bucket, which is almost never intended. */
if (L.MEDIA_UNMAPPED && L.MEDIA_UNMAPPED.size) {
  console.log(`  WARNING: ${L.MEDIA_UNMAPPED.size} picture(s) are not in the S3 bucket and are still served locally:`);
  [...L.MEDIA_UNMAPPED].sort().forEach(f => console.log(`    ${f}`));
  console.log('    Upload them to s3://abilities-india-expo/<folder>/ then: node tools/refresh-media-map.js');
}

console.log(`Built ${pages.length} pages -> dist/`);
