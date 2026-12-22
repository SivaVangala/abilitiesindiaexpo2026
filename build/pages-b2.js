/* VERSION B — programme pages in the Knowledge Day layout, plus venue, MSME grant, media, gallery,
   international expo and terms. Every live-site page has a page here. */
module.exports = function pagesB2(L, pages) {
  const { SITE, EXPERIENCES, icon, img, flag, nt, esc, tel } = L;
  const HOME = ['Home', '/'];
  const ev = SITE.event;
  const TONES = ['t-red', 't-purple', 't-teal', 't-amber', 't-blue', 't-green'];

  /* A SHORT SPEAKER BIOGRAPHY DOES NOT REACH THE BOTTOM OF ITS PORTRAIT.
     Reported 18 Nov 2026, organiser: "there was space below the content" on Sakti Bagchi's
     card. Measured, the cause is fixed and is not a styling accident: the portrait column
     is capped at 460px, so at 3:4 the photograph is 609px tall at EVERY desktop width,
     while the text column widens with the viewport and so grows shorter. Above 1536px the
     wrapper stops widening and both settle, Bagchi's bio at 496px against the portrait's
     609px - the 114px of dead space in the screenshot.

     It is a short-bio problem, not a general one. Measured text-column heights against the
     609px portrait, at 1536px and wider:
         Cruz      1159 chars   653px   overfills by 44px   (portrait stretches, no gap)
         Rajkumar  1068 chars   653px   overfills by 44px   (portrait stretches, no gap)
         Bagchi     754 chars   496px   SHORT by 114px
     Break-even is near 1000 characters, so that is the threshold. Erring high is the safe
     direction: a bio just over it keeps the normal size and merely overfills a little,
     which the portrait absorbs by stretching, while a bio just under it gets the larger
     size and overfills at worst - and overfilling leaves no hole.

     The size itself is in site.css under .kspk__txt--short, fitted to the same measurements
     and applied only above 1100px, because below that the columns stack and no longer have
     to match. Do not "fix" this by hard-coding a size on one speaker: the next biography
     the organiser sends will be a different length again. */
  const SHORT_BIO = 1000;
  const bioChars = (s) => (s.bio || []).join(' ').length;

  const ribbon = (third) => `<section class="ribbon" aria-label="Event details">
  <div class="wrap ribbon__row">
    <div class="t-red">${icon('calendar-days')}<span><small>Dates</small><b>${ev.datesLabel}</b></span></div>
    <a class="t-purple" href="${ev.venue.mapUrl}" target="_blank" rel="noopener">${icon('map-pin')}<span><small>Venue · opens Google Maps</small><b>${nt('KTPO')}, Bengaluru</b></span></a>
    <div class="t-teal">${icon(third[0])}<span><small>${third[1]}</small><b>${third[2]}</b></span></div>
    <a class="t-amber" href="/accessibility/">${icon('hand-helping')}<span><small>On site</small><b>Free support</b></span></a>
  </div>
</section>`;
  const subnav = (items) => `<nav class="subnav" aria-label="On this page"><div class="wrap"><ul>${items.map(([id, ic, l]) => `<li><a href="#${id}">${icon(ic)}${l}</a></li>`).join('')}</ul></div></nav>`;
  const faqBlock = (faq) => `<div class="faq">${faq.map(([q, a]) => `<details><summary>${esc(q)}${icon('plus', 'faq__ic')}</summary><div class="faq__a"><p>${esc(a)}</p></div></details>`).join('')}</div>`;
  const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  const gal = (list) => `<ul class="kgal">${list.map(([f, a]) => `<li><figure>${img(f, a)}</figure></li>`).join('')}</ul>`;
  const put = (p) => { const i = pages.findIndex(x => x.path === p.path); if (i > -1) pages[i] = p; else pages.push(p); };

  /* The named speakers already on the page, restated for the Event node as schema.org
     Person. Nothing new is published: these are the same names and roles the card above
     prints, so the structured data says exactly what the visible page says, which is the
     only condition under which it is allowed to say anything at all.
     NO contact details, NO image and NO sameAs: the speakers' numbers, inboxes and the one
     LinkedIn URL that came in on a CV are deliberately absent from this site (see the
     //speakers note in content/experiences.js), and a JSON-LD block is still the page.
     Any programme with a speakers list gets this; one without returns nothing and its Event
     node is unchanged. */
  const speakerPerformers = (e) => {
    const people = (e.speakers && e.speakers.people) || [];
    if (!people.length) return {};
    return { performer: people.map(s => ({
      '@type': 'Person',
      name: (s.honorific ? s.honorific + ' ' : '') + s.name,
      jobTitle: s.role,
    })) };
  };

  /* ---------------- Programme pages ---------------- */
  EXPERIENCES.forEach(e => {
    const path = `/expo/${e.slug}/`;
    const trail = [HOME, ['Explore the Expo', '/expo/'], [e.name]];
    const tks = e.tickets.map(L.ticketBySlug).filter(Boolean);
    const first = tks[0];
    /* WHERE THE TWO BIG "REGISTER" BUTTONS GO (hero, and the band at the foot of the page).
       Both used to open /programs/<slug>/ - another page of ours - and the visitor then had to
       press Register a second time. They now open the booking site directly wherever the category
       has a link; L.bookBtn keeps the page hop by itself for the three categories that have none.

       WHICH CATEGORY A BUTTON SELLS is tickets[0] by default, and that was wrong on one page.
       registerTicket and ctaTicket override it:

         Workshops  registerTicket: visitor. tickets[0] there is the PRESENTER'S slot at Rs 10,000,
                    but the page is written for the people who come to WATCH - "See how it works.
                    Try it yourself", step 1 "Choose Visitor", and the FAQ answers "Do I need to
                    book a workshop?" with "Register as a visitor". So its Register button was
                    aimed at the wrong audience, not merely one click too far: a family following
                    it would have reached a Rs 10,000 presenter checkout. The presenter's slot is
                    still one click away in the Take part cards below, and step 1 names it.
         Cultural Fest  ctaTicket: the performer. tickets[0] is Visitor, so the closing band,
                    which reads "Register as a performer", was sending artists to visitor entry.

       Every other page's target already matched its own step 1; checked all fourteen, 17 Nov 2026. */
    const bookTk = (e.registerTicket && L.ticketBySlug(e.registerTicket)) || first;
    const ctaTk = (e.ctaTicket && L.ticketBySlug(e.ctaTicket)) || bookTk;
    const pageBtn = (tk, label, cls) => L.regPaused() ? L.regSoon() : (tk ? L.bookBtn(tk, label, cls)
      : `<a class="${cls}" href="/programs/">${label} ${icon('arrow-right')}</a>`);
    const links = [['about', 'info', 'About']];
    /* Speakers sit directly after About, before Highlights: the named people are the strongest
       reason to attend, so they come near the top rather than below the topic list. */
    if (e.speakers && e.speakers.people.length) links.push(['speakers', 'mic', e.speakers.title || 'Speakers']);
    if (e.highlights.length) links.push(['highlights', 'sparkles', 'Highlights']);
    if (e.details) links.push(['details', 'layout-list', 'In detail']);
    if (e.fullList) links.push(['list', 'list-checks', 'Full list']);
    links.push(['benefits', 'star', 'Benefits']);
    /* Fees come from the organiser's list and only exist for some programmes; the visitor ticket is
       left out here because free entry is stated on the visitor registration page itself. */
    /* No prices on a programme page — only the conditions of taking part. */
    const termTks = [...new Map(tks.filter(x => x.terms && x.terms.length).map(x => [x.terms.join('|'), x])).values()];
    if (termTks.length) links.push(['terms', 'scale', 'Terms']);
    if (e.infoPanel) links.push(['info-panel', 'clock', e.infoPanel.title]);
    links.push(['take-part', 'ticket', 'Take part']);
    if (e.gallery.length) links.push(['gallery', 'images', 'Gallery']);
    links.push(['faq', 'circle-help', 'FAQ']);
    /* SEO METADATA OVERRIDES, `metaTitle` and `metaDesc`, both optional.
       They exist because the two fields this used to read are not interchangeable with each
       other: `e.title` is metadata, used nowhere but the <title> tag, while `e.summary` IS
       VISIBLE - it is the lead under the page heading, the card text on /expo/ and the card
       text on the home page. Retuning a description for search by editing `summary` would
       silently rewrite approved copy in three places on the site. So a page that needs a
       different sentence for the SERP gets `metaDesc` and the visible summary stays put.
       Set them only where a page has to rank for a phrase its own copy does not use; every
       experience without them is unchanged. See content/experiences.js. */
    put({ path, title: e.metaTitle || e.title, description: e.metaDesc || e.summary, trail,
      ld: [L.eventLd({ url: SITE.baseUrl + path, ...speakerPerformers(e) }), faqLd(e.faq)],
      body: `${L.pageHero({ kicker: e.kicker, title: e.name, lead: e.headline, trail,
        extra: `<div class="hero__actions">${first ? pageBtn(bookTk, 'Register', 'btn btn--red') : ''}<a class="btn btn--white" href="#about">Learn more</a></div>` })}
${ribbon(['users', 'Part of', `${nt(SITE.name)} 2027`])}
${subnav(links)}
<section class="sec" id="about" aria-labelledby="ab-h">
  <div class="wrap kabout">
    <div>
      <p class="kicker">About</p>
      <h2 id="ab-h">${e.headline}</h2>
      ${e.intro.map(p => `<p>${p}</p>`).join('')}
      <p class="kabout__who-h">Who it’s for</p>
      <ul class="kwho">${e.who.map(w => `<li>${icon('check')}${w}</li>`).join('')}</ul>
    </div>
    <figure class="kabout__img ${e.tone}">${img(e.image, e.imageAlt || e.name)}</figure>
  </div>
</section>
${e.video ? `<section class="sec sec--tight" aria-labelledby="vd-h"><div class="wrap kvideo"><h2 id="vd-h" class="sr-only">${e.video.title}</h2><video controls preload="none" playsinline poster="${L.mediaUrl(`/assets/img/${e.video.poster}`)}" aria-label="${e.video.title}"><source src="${L.mediaUrl(`/assets/media/${e.video.src}`)}" type="video/mp4"></video></div></section>` : ''}
${/* SPEAKERS. Generic: any programme page carrying a `speakers` block in content/experiences.js
     gets this, so an awards jury or a fest judge uses the same shape.

     The proportions are taken from .amb-b on the Ambassadors page, which solves the same
     portrait-beside-a-long-bio problem and measures zero dead space: a 460px portrait (about a
     third of the row) and paragraphs that FILL their column. The first version of this section
     used a 330px portrait and capped the prose at 68ch inside a column up to 1126px wide, which
     left ~585px of blank to the right of every line and ~694px of blank under the photograph.

     The credentials are a full-width strip BELOW the portrait and bio rather than a tall stack
     inside the text column - that is what used to drive the text column far past the bottom of
     the photograph. Three across, it mirrors .klist (the topic grid on this same page), so the
     two read as one page rather than two designs.

     The name is wrapped in nt() so the Google translate widget leaves it alone: a person's name
     must not be machine-translated into six languages. Track, facts and links are each optional,
     so a speaker supplied with only a name, role and bio still renders correctly. */ ''}
${/* Plain `sec`, with no tint modifier, on purpose. Section backgrounds on inner pages are
     POSITIONAL, not from the modifier classes - site.css carries
         body:not(.is-home) main > .sec + .sec       { background: var(--lilac) }
         body:not(.is-home) main > .sec + .sec + .sec { background: #fff }
     which outranks .sec--mint and .sec--lilac and leaves them dead on these pages. A
     `sec--mint` here rendered lilac anyway. As the second section this one is tinted, which
     is what we want directly under the white About block; adding a modifier would only
     state an intention the stylesheet ignores. (`sec--mist` is the one that really does
     give mint, if a tint is ever needed deliberately.) */ ''}
${e.speakers && e.speakers.people.length ? `<section class="sec" id="speakers" aria-labelledby="spk-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">${esc(e.speakers.kicker || 'On the programme')}</p><h2 id="spk-h">${esc(e.speakers.title || 'Speakers')}</h2>${e.speakers.lead ? `<p>${esc(e.speakers.lead)}</p>` : ''}</div></div>
    <ul class="kspk">${e.speakers.people.map(s => `<li>
      <div class="kspk__main">
        <figure class="kspk__pic">${img(s.image, s.imageAlt || `${s.name}, ${s.role}`)}</figure>
        <div class="kspk__txt${bioChars(s) < SHORT_BIO ? ' kspk__txt--short' : ''}">
          ${/* The chip is one word - "Leadership" - which a sighted reader understands from the
               microphone icon beside it, but the read-aloud strips icons and would announce a
               bare "Leadership" between the section heading and the speaker's name. The
               speech-prefix span gives the listener the context the icon gives everyone else;
               it is the pattern already used for the date and location badges in build.js. */ ''}
          ${s.track ? `<p class="kspk__track">${icon('mic')}<span><span class="sr-only speech-prefix">Speaking on: </span>${esc(s.track)}</span></p>` : ''}
          <h3>${s.honorific ? `${esc(s.honorific)} ` : ''}${nt(esc(s.name))}</h3>
          <p class="kspk__role">${esc(s.role)}</p>
          ${/* SEMINAR TOPIC, when the organiser has given the speaker's session a title.
               Optional, so the speakers who arrived without one are unchanged. It is NOT the
               `track` chip above: that is one word for scanning the list ("Leadership"), this is
               the full announced title of the talk, quoted as the organiser wrote it. The prefix is
               spoken but not seen, as with the track chip - a listener otherwise meets a sentence
               in quotation marks with nothing saying what it is. */ ''}
          ${s.topic ? `<p class="kspk__topic"><span class="sr-only speech-prefix">Seminar topic: </span>“${esc(s.topic)}”</p>` : ''}
          ${(s.bio || []).map(p => `<p>${p}</p>`).join('')}
          ${/* KEY AREAS OF DISCUSSION - what the talk covers, as against `facts` below, which is
               who the speaker is. Two reasons it sits in the TEXT COLUMN rather than in a strip
               under the card beside the credentials:
                 it is about this session, so it reads with the topic and the bio it belongs to; and
                 a speaker announced with a topic and areas but no long biography leaves the column
                 short against a 609px portrait - measured at 159px of blank for the first such
                 speaker, which is the dead space the organiser reported on Sakti Bagchi's card on
                 18 Nov 2026 and the .kspk__txt--short rule exists to prevent. This fills it with
                 the speaker's own content instead of stretching type to cover it.
               It must NOT be merged into the credentials strip: "Implementation of RPwD Act 2016
               and NEP 2020" in an unlabelled row of credentials reads as something this person has
               done rather than something they will talk about. Hence the heading.
               A speaker may have either block, both, or neither. */ ''}
          ${(s.areas || []).length ? `<div class="kspk__areas">
            <h4 class="kspk__areas-h">${icon('list-checks')}<span>${esc(s.areasTitle || 'Key areas of discussion')}</span></h4>
            <ul class="kspk__areas-l">${s.areas.map(a => `<li>${icon('check')}<span>${esc(a)}</span></li>`).join('')}</ul>
          </div>` : ''}
          ${(s.links || []).length ? `<p class="kspk__links">${s.links.map(([ic, l, href]) => `<a href="${esc(href)}" rel="noopener">${icon(ic)}${esc(l)}</a>`).join('')}</p>` : ''}
        </div>
      </div>
      ${(s.facts || []).length ? `<ul class="kspk__facts">${s.facts.map(([ic, l]) => `<li>${icon(ic)}<span>${esc(l)}</span></li>`).join('')}</ul>` : ''}
    </li>`).join('')}</ul>
  </div>
</section>` : ''}
${e.highlights.length ? `` : '<!--'}<section class="sec sec--lilac" id="highlights" aria-labelledby="hl-h">
  <div class="wrap">
    <div class="sec-head sec-head--center"><div><p class="kicker">Highlights</p><h2 id="hl-h">${e.highlightsTitle || 'What you’ll find'}</h2></div></div>
    <ul class="khl">${e.highlights.map(([ic, h, p], i) => `<li class="${TONES[i % TONES.length]}"><span class="khl__ic">${icon(ic)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul>
  </div>
</section>${e.highlights.length ? `` : '-->'}
${e.details ? `<section class="sec" id="details" aria-labelledby="dt-h"><div class="wrap"><div class="sec-head sec-head--center"><div><p class="kicker">In detail</p><h2 id="dt-h">${e.details.title}</h2></div></div><ul class="kdet">${e.details.items.map(([f, h, p], i) => `<li class="${TONES[i % TONES.length]}"><figure>${img(f, h)}</figure><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ul></div></section>` : ''}
${e.fullList ? `<section class="sec${e.details ? ' sec--mint' : ''}" id="list" aria-labelledby="ls-h"><div class="wrap"><div class="sec-head sec-head--center"><div><p class="kicker">Full list</p><h2 id="ls-h">${e.fullList.title}</h2></div></div><ul class="klist">${e.fullList.items.map((x, i) => `<li class="${TONES[i % TONES.length]}">${icon('check')}${x}</li>`).join('')}</ul></div></section>` : ''}
<section class="kout" id="benefits" aria-labelledby="out-h">
  <div class="wrap">
    <p class="kicker kicker--light kout__k">Benefits</p>
    <h2 id="out-h" class="kout__h">Your benefits</h2>
    <ol class="kout__list">${e.outcomes.map(([h, p]) => `<li><b>${h}</b><span>${p}</span></li>`).join('')}</ol>
  </div>
</section>
${termTks.length ? `<section class="sec sec--mist" id="terms" aria-labelledby="tc-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Good to know</p><h2 id="tc-h">Before you register</h2></div></div>
    ${termTks.map(x => L.termsBlock(x, { headingLevel: 3 })).join('')}
  </div>
</section>` : ''}
${e.infoPanel ? `<section class="sec" id="info-panel" aria-labelledby="ip-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Good to know</p><h2 id="ip-h">${e.infoPanel.title}</h2></div></div>
    <div class="ipanel">
      ${e.infoPanel.clock ? `<div class="ipanel__clock">${icon('clock')}<div><p>${e.infoPanel.clock.label}</p><b>${e.infoPanel.clock.value}</b></div></div>` : ''}
      ${e.infoPanel.table ? `<div class="ipanel__tbl"><h3>${e.infoPanel.tableTitle}</h3><dl>${e.infoPanel.table.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div>` : ''}
      ${e.infoPanel.provides ? `<ul class="ipanel__gives">${e.infoPanel.provides.map(([ic, l]) => `<li>${icon(ic)}<span>${l}</span></li>`).join('')}</ul>` : ''}
      ${(e.infoPanel.notes || []).map(([ic, h, p]) => `<div class="ipanel__note">${icon(ic)}<div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}
    </div>
  </div>
</section>` : ''}
<section class="sec" id="take-part" aria-labelledby="tp-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Take part</p><h2 id="tp-h">How to take part</h2></div></div>
    <ol class="ksteps">${e.steps.map(([h, p], i) => `<li class="${TONES[i % 3]}"><span class="ksteps__n" aria-hidden="true">${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
    ${tks.length ? `<div class="tgrid tgrid--k">${tks.map(x => L.ticketCard(x, 3, { price: false })).join('')}</div>` : ''}
  </div>
</section>
${e.poster && !e.poster.datesOnArtwork ? `<section class="sec sec--mint" id="poster" aria-labelledby="po-h"><div class="wrap"><div class="sec-head sec-head--center"><div><p class="kicker">${e.poster.kicker}</p><h2 id="po-h">${e.poster.title}</h2></div></div><figure class="kwhole">${img(e.poster.file, e.poster.alt)}</figure></div></section>` : ''}
${e.gallery.length ? `<section class="sec${e.poster && !e.poster.datesOnArtwork ? '' : ' sec--mint'}" id="gallery" aria-labelledby="gl-h"><div class="wrap"><div class="sec-head"><div><p class="kicker">Gallery</p><h2 id="gl-h">Moments</h2></div><a class="btn btn--line" href="/gallery/">Full gallery ${icon('arrow-right')}</a></div>${gal(e.gallery)}</div></section>` : ''}
<section class="sec" id="faq" aria-labelledby="fq-h">
  <div class="wrap faq-wrap">
    <div><p class="kicker">Questions</p><h2 id="fq-h">Good to know</h2><p><a class="btn btn--line btn--sm" href="/faq/">All FAQs ${icon('arrow-right')}</a></p></div>
    ${faqBlock(e.faq)}
  </div>
</section>
${L.ctaBand(e.ctaTitle || `Be part of the ${e.name}`, `${ev.datesLabel} · ${ev.venue.short}`, null, null, pageBtn(ctaTk, e.ctaLabel || 'Register now', 'btn'))}` });
  });

  /* ---------------- Explore the Expo hub ---------------- */
  const groups = ['Fests', 'Stage', 'Opportunities', 'Learn', 'Care'];
  /* The hub owns "accessibility exhibition India": it is the one page that is about all
     fifteen programmes at once, and the phrase describes the whole event rather than any
     single fest. Giving it to a fest instead would set it against that fest's own phrase.
     The visible H1 is still "Explore the Expo" - this is the <title> only. */
  put({ path: '/expo/', title: `Accessibility Exhibition India — Explore the Expo 2027`,
    description: 'India’s accessibility exhibition programme by programme: assistive technology, tourism and shopping fests, job fair, awards, seminars and care services.',
    trail: [HOME, ['Explore the Expo']],
    body: `${L.pageHero({ kicker: "What’s on", title: 'Explore the Expo', lead: `${EXPERIENCES.length} programs. One event. ${ev.datesLabel}.`, trail: [HOME, ['Explore the Expo']] })}
${ribbon(['layout-grid', 'Programs', `${EXPERIENCES.length} in one expo`])}
${groups.map((g, gi) => `<section class="sec${gi % 2 ? ' sec--lilac' : ''}" aria-labelledby="eg-${g}"><div class="wrap"><div class="sec-head"><div><p class="kicker">${g === 'Stage' ? 'On stage' : g}</p><h2 id="eg-${g}">${{ Fests: 'Fests to explore', Stage: 'Evening stage', Opportunities: 'Opportunities', Learn: 'Learn and try', Care: 'Care and support' }[g]}</h2></div></div>
<div class="pgrid">${EXPERIENCES.filter(e => e.group === g).map(e => `<article class="pcard ${e.tone}"><div class="pcard__img">${img(e.image, e.imageAlt || '')}</div><div class="pcard__body"><span class="pcard__tag">${icon(e.icon)}${g}</span><h3><a href="/expo/${e.slug}/">${e.name}</a></h3><p>${e.headline}</p><span class="pcard__go" aria-hidden="true">Explore ${icon('arrow-right')}</span></div></article>`).join('')}</div></div></section>`).join('\n')}
${L.ctaBand('Ready to take part?', 'Every program is part of one registration.', '/programs/', 'Find your registration')}` });

  /* ---------------- KTPO venue ---------------- */
  put({ path: '/venue/', title: `Venue — KTPO Exhibition Centre, Bengaluru`,
    description: 'Abilities India Expo 2027 takes place at KTPO Exhibition and Convention Centre, Bengaluru, 12–14 April 2027. Directions, accessibility and visitor support.',
    trail: [HOME, ['Venue']],
    body: `${L.pageHero({ kicker: 'Expo details', title: 'The Venue', lead: `${nt(ev.venue.name)}, Bengaluru.`, trail: [HOME, ['Venue']],
      extra: `<div class="hero__actions"><a class="btn btn--red" href="${ev.venue.mapUrl}" target="_blank" rel="noopener">${icon('map-pin')} Open in Google Maps</a></div>` })}
${ribbon(['handshake', 'Format', 'Both B2B and B2C'])}
<section class="sec" aria-labelledby="v-h"><div class="wrap kabout">
  <div><p class="kicker">Expo details</p><h2 id="v-h">${nt(ev.venue.name)}</h2>
    <p>The ${nt(SITE.name)} will take place on ${ev.datesLabel} at the ${nt(ev.venue.name)}, Bengaluru, Karnataka.</p>
    <p><b>Both B2B and B2C</b></p>
    <p>${nt(SITE.name)} 2027 in Bengaluru, India.</p></div>
  <figure class="kabout__img t-purple">${img('ktpo.webp', 'The faceted grey and red facade of the KTPO International Exhibition and Convention Centre in Whitefield, Bengaluru, with visitors gathered under the canopy')}<figcaption class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:KTPO_Exhibition_and_Convention_Centre,_Whitefield,_Bangalore_(2025)_27.jpg" rel="noopener">Gpkp</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license noopener">CC BY-SA 4.0</a>, via Wikimedia Commons</figcaption></figure>
</div></section>
<section class="sec sec--lilac" aria-labelledby="g-h"><div class="wrap">
  <div class="sec-head sec-head--center"><div><p class="kicker">Getting there</p><h2 id="g-h">Plan your arrival</h2></div></div>
  <ul class="khl">
    <li class="t-red"><span class="khl__ic">${icon('navigation')}</span><h3>Directions</h3><p><a href="${ev.venue.directionsUrl}" target="_blank" rel="noopener">Get directions to the venue</a> or <a href="${ev.venue.mapUrl}" target="_blank" rel="noopener">open it in Google Maps</a>.</p></li>
    <li class="t-purple"><span class="khl__ic">${icon('handshake')}</span><h3>Both B2B and B2C</h3><p>Open to businesses and to the public.</p></li>
    <li class="t-teal"><span class="khl__ic">${icon('hand-helping')}</span><h3>Free services</h3><p><a href="/expo/services/">Personal care, sign language interpreters, medical service and accessible rest rooms</a>.</p></li>
    <li class="t-amber"><span class="khl__ic">${icon('phone')}</span><h3>Need help?</h3><p>Call <a href="tel:${tel}">${SITE.contact.phone}</a> before your visit.</p></li>
  </ul></div></section>
${L.ctaBand('See you at KTPO', ev.datesLabel, null, null, L.bookBtn(L.ticketBySlug('visitor'), 'Register to visit', 'btn'))}` });

  /* ---------------- MSME stall grant (full text from the live page) ---------------- */
  put({ path: '/msme-stall-grant/', title: `Apply for MSME Stall Grant | ${SITE.name}`, noindex: !SITE.msmeGrantActive,
    description: 'Financial assistance on stall rent for eligible MSEs through the Ministry of MSME’s Procurement Marketing Support Scheme: eligibility, limits and how to apply.',
    trail: [HOME, ['Exhibitors', '/exhibitors/'], ['MSME Stall Grant']],
    body: `${L.pageHero({ kicker: 'For exhibitors', title: 'Apply for MSME Stall Grant', lead: 'Financial assistance on stall rent for eligible micro and small enterprises (MSEs).', trail: [HOME, ['Exhibitors', '/exhibitors/'], ['MSME Stall Grant']],
      extra: `<div class="hero__actions"><a class="btn btn--red" href="${SITE.msmePortal}" target="_blank" rel="noopener">Apply on the MSME portal ${icon('external-link')}</a></div>` })}
<section class="sec" aria-labelledby="m-h"><div class="wrap kabout">
  <div><p class="kicker">About the grant</p><h2 id="m-h">Approved by the Ministry of MSME</h2>
    <p>Office of Development Commissioner (MSME), Ministry of MSME, Govt of India, New Delhi has accorded administrative approval to ‘${nt(SITE.name)} 2023, Adlux International Exhibition and Convention Centre, Angamaly from 13/12/2023 to 17/12/2023 under the component ‘Domestic Trade Fair’ (5 I A) of Procurement Marketing Support Scheme, hence the eligible MSEs exhibiting their products in the above said Exhibition through stalls will get financial assistance as per the criteria of Scheme Guidelines.</p>
    <p>The interested MSEs may be directed to submit the online applications well in advance, ie. at least by 04.12.2023.</p>
    <p class="msme-stop">${icon('circle-alert')} NO APPLICATIONS CAN BE SUBMITTED AFTER THE LAST DATE.</p></div>
  <figure class="kabout__img t-amber">${img('msme.png', 'Ministry of MSME logo')}</figure>
</div></section>
<section class="sec sec--lilac" aria-labelledby="mb-h"><div class="wrap">
  <div class="sec-head sec-head--center"><div><p class="kicker">Scheme guidelines</p><h2 id="mb-h">Applications and eligibility</h2></div></div>
  <div class="pol-grid">
    <article class="pol-card t-red"><span class="pol-card__ic">${icon('users')}</span><div><h3>Maximum Number of Applications</h3><p>As per the revised guidelines, maximum number of applications from across the country is 60 Numbers for online submission per Trade Fair.</p></div></article>
    <article class="pol-card t-purple"><span class="pol-card__ic">${icon('badge-check')}</span><div><h3>Eligibility</h3><p>The financial assistance for the eligible MSEs will be as: 80% of space rent paid for General category units and 100% for SC/ST/women/NER/PH units. The space rent will subject to the minimum booth/stall size. And 100% contingency expenditure for all categories of units subject to maximum Rs.25,000/- or actual, whichever is less.</p><p>One representative from each participating unit may travel limiting to AC II tier train fair/ Economy Class Air Fare. Local participants will be paid Rs 12/Km as freight charges (transportation of goods charges) up to 50 Kms.</p><p>As per the above clause, the maximum Budgetary Support (including contingency expenditure) is Rs. 80,000 (incl. all taxes) maximum or actual, whichever is less for a participating enterprise in the event.</p></div></article>
  </div>
</div></section>
<section class="sec" aria-labelledby="ms-h"><div class="wrap">
  <div class="sec-head"><div><p class="kicker">Apply through</p><h2 id="ms-h">How to apply</h2></div></div>
  <ol class="ksteps">
    ${/* Both portal links were dead (audit, 10 Nov 2026): the udyamregistration.gov.in deep link
          302'd to a "file not found" page, and http://www.msmedatabank.in/ returned HTTP 500. The
          deep link now points at the portal root, which is the stable entry point. The Databank is
          named but NOT linked: every candidate URL for it fails TLS verification from here, so
          linking one would be swapping a known-dead link for an unverified one. The portal names
          stay in the text so an applicant can still find them. Re-link once the organiser confirms a
          working Databank URL in a browser. */''}
    <li class="t-red"><span class="ksteps__n" aria-hidden="true">1</span><h3>Udyam Registration</h3><p>Register on the Udyam Registration portal:<br><a href="https://udyamregistration.gov.in/" target="_blank" rel="noopener">udyamregistration.gov.in</a> and on the MSME Databank at <span translate="no">www.msmedatabank.in</span></p></li>
    <li class="t-purple"><span class="ksteps__n" aria-hidden="true">2</span><h3>Apply online</h3><p>The interested MSEs can apply for the financial assistance through the link:<br><a href="${SITE.msmePortal}" target="_blank" rel="noopener">my.msme.gov.in/MyMsme/Reg/COM_MatuDomAppForm.aspx</a></p></li>
    <li class="t-teal"><span class="ksteps__n" aria-hidden="true">3</span><h3>Book your stall</h3><p>Complete <a href="/programs/exhibitor/">Exhibitor Stall Booking</a>.</p></li>
  </ol>
  <p class="note">Please note that the registrations of Udyam Registration and MSME Databank are entirely free and no agency has been appointed by the Ministry for the said registrations. The detail user manual for applying for reimbursement is attached herewith for the reference.</p>
  <p><a class="btn btn--red" href="/assets/docs/MSME-User-Manual-Domestic-Trade-Fair.pdf" download>${icon('download')} Download PDF — User manual (PDF, 1.4 MB)</a></p>
</div></section>` });

  /* ---------------- Media coverage ---------------- */
  put({ path: '/media/', title: `Media Coverage & Press | ${SITE.name} 2027`,
    description: 'Print, broadcast and online media — state, national and international — cover Abilities India Expo. Press enquiries, interviews and photos.',
    trail: [HOME, ['Media Coverage']],
    body: `${L.pageHero({ kicker: 'Media', title: 'Media Coverage', lead: 'State, national and international media cover the expo.', trail: [HOME, ['Media Coverage']] })}
<section class="sec" aria-labelledby="md-h"><div class="wrap kabout">
  <div><p class="kicker">In the news</p><h2 id="md-h">Stories worth telling.</h2>
    <p>All print, visual and online medias in (State, National and International) will cover this Expo.</p>
    <p>The founder’s earlier pre-marital meets and mass marriages for persons with disabilities were covered by BBC and CNN.</p></div>
  <figure class="kabout__img t-red">${img('media-coverage.jpg', 'A reporter with a microphone')}</figure>
</div></section>
<section class="sec sec--lilac" aria-labelledby="mp-h"><div class="wrap">
  <div class="sec-head sec-head--center"><div><p class="kicker">For journalists</p><h2 id="mp-h">How we can help</h2></div></div>
  <ul class="khl">
    <li class="t-red"><span class="khl__ic">${icon('mic')}</span><h3>Interviews</h3><p>Speak with the founder, achievers and exhibitors.</p></li>
    <li class="t-purple"><span class="khl__ic">${icon('camera')}</span><h3>Photos & visits</h3><p>Coverage access during the expo.</p></li>
    <li class="t-teal"><span class="khl__ic">${icon('mail')}</span><h3>Press enquiries</h3><p><a href="mailto:${SITE.contact.emails[0]}">${SITE.contact.emails[0]}</a></p></li>
    <li class="t-amber"><span class="khl__ic">${icon('phone')}</span><h3>Call us</h3><p><a href="tel:${tel}">${SITE.contact.phone}</a></p></li>
  </ul></div></section>` });

  /* ---------------- Gallery ---------------- */
  const GSETS = [
    ['1st Edition, Kochi 2025', 'Visitors, exhibitors and moments from the expo floor.', [['gallery-8.jpg', 'Visitors in wheelchairs exploring the expo'], ['gallery-9.jpg', 'Families and wheelchair users in the aisle'], ['gallery-6.jpg', 'A visitor talking with an exhibitor'], ['gallery-5.jpg', 'An artist at his painting stall'], ['gallery-3.jpg', 'Visitors at the KELTRON stall'], ['gallery-7.jpg', 'Visitors with an artist and her paintings'], ['gallery-4.jpg', 'An exhibitor demonstrating a device'], ['gallery-2.jpg', 'Visitors at a product stall'], ['gallery-1.jpg', 'Visitors at a handicraft stall'], ['gallery-10.jpg', 'Visitors at a product stall']]],
    ['On stage', 'Cultural evenings at the expo.', [['cult-1.webp', 'Artists performing'], ['cult-2.webp', 'Artists performing'], ['cult-3.webp', 'Artists performing'], ['cult-4.webp', 'Artists performing'], ['cult-5.webp', 'Artists performing']]],
    ['Made by persons with disabilities', 'Products from the Shopping Fest.', [['shop-1.webp', 'Handmade product'], ['shop-2.webp', 'Handmade product'], ['shop-3.webp', 'Handmade product'], ['shop-4.webp', 'Handmade product'], ['shop-5.webp', 'Handmade product'], ['shop-6.webp', 'Handmade product']]],
  ];
  /* Title was "Gallery — Photos from Abilities India Expo | Abilities India Expo" — 65 characters
     with the brand in it twice, so search results truncated it and 20 of those characters said
     nothing (audit, 10 Nov 2026). The visible page heading is untouched. */
  put({ path: '/gallery/', title: `Gallery — Photos from the 1st Edition | ${SITE.name}`,
    description: 'Photos from Abilities India Expo: the 1st Edition in Kochi, cultural evenings and products made by persons with disabilities.',
    trail: [HOME, ['Gallery']],
    body: `${L.pageHero({ kicker: 'Moments', title: 'Gallery', lead: 'Real people. Real moments.', trail: [HOME, ['Gallery']] })}
${subnav(GSETS.map((g, i) => ['set-' + i, 'images', g[0]]))}
${GSETS.map(([h, p, list], i) => `<section class="sec${i % 2 ? ' sec--lilac' : ''}" id="set-${i}" aria-labelledby="gs-${i}"><div class="wrap"><div class="sec-head"><div><p class="kicker">Gallery</p><h2 id="gs-${i}">${h}</h2><p>${p}</p></div></div>${gal(list)}</div></section>`).join('\n')}` });


  /* ---------------- Terms (summary) ---------------- */
  put({ path: '/terms/', title: `Terms & Conditions | ${SITE.name}`, description: `Terms and conditions for using the ${SITE.name} website, organised by ${SITE.organiser.name}.`, noindex: true,
    trail: [HOME, ['Terms']],
    body: `${L.pageHero({ kicker: 'Policy', title: 'Terms & Conditions', lead: 'A plain-language summary.', trail: [HOME, ['Terms']] })}
<section class="sec"><div class="wrap prose-wide">
  <div class="notice" role="note">${icon('info')}<p><b>Summary for review.</b> The organiser’s current terms are dated 26 July 2023. ${flag('Organiser / legal to approve the final text')}</p></div>
  <h2 class="sr-only">Summary of terms</h2>
  <ul class="khl khl--plain">
    <li class="t-purple"><span class="khl__ic">${icon('file-text')}</span><h3>Agreement</h3><p>Using this website means you accept these terms.</p></li>
    <li class="t-teal"><span class="khl__ic">${icon('copyright')}</span><h3>Our content</h3><p>Website content belongs to ${nt(SITE.organiser.name)}.</p></li>
    <li class="t-red"><span class="khl__ic">${icon('shield-check')}</span><h3>Fair use</h3><p>No unlawful use, harassment, fraud or harmful software.</p></li>
    <li class="t-amber"><span class="khl__ic">${icon('ticket')}</span><h3>Registrations</h3><p>Registrations and payments are handled by our registration partner. See the <a href="/refund/">refund policy</a>.</p></li>
  </ul>
</div></section>` });
};
