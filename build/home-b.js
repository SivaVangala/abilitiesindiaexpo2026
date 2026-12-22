/* VERSION B home page (round 10).
   Order: hero → numbers → motto → I am… → explore → about → technology → partners → past edition → accessibility → find your registration.
   Section colours: about half white, half tinted. Every image used once. Short copy. */
module.exports = function homeB(L) {
  const { SITE, CATEGORIES, TICKETS, EXPERIENCES, icon, img, flag, nt } = L;
  const ev = SITE.event;

  const cardPhoto = {
    'assistive-technology-fest': ['assistive-tech.webp', 'A standing power wheelchair shown moving from sitting to standing'],
    /* cult-1.webp was 384x305 - a street photograph standing in for the Cultural Fest on the
       front page, upscaled into a card three times its own width. Replaced 19 Nov 2026 with the
       organiser's group dance picture, which is 1280 wide and is the programme itself. */
    'cultural-fest': ['cult-group-dance.jpg', 'Dancers in wheelchairs performing together on a lit stage'],
    'job-fair': ['job-fair.jpg', 'A candidate in a wheelchair handing his CV to a recruiter'],
    'accessible-tourism-fest': ['tourism-fest.jpg', 'Two wheelchair users raising their arms towards a sunset'],
    'awards': ['ai-awards.jpg', 'A man using a wheelchair receiving a trophy on stage from a presenter'],
    'short-film-fest': ['Film-show.webp', 'Audience watching a film screening'],
    'elderly-services': ['elderly-services-4.jpg', 'A caregiver supporting an elderly man as he walks'],
    'seminars': ['seminars.jpg', 'A speaker presenting at a seminar'],
  };
  const audiences = [
    ['accessibility', 't-red', 'A person with a disability', 'Technology, jobs and free support', '/visitors/#pwd'],
    ['heart-pulse', 't-teal', 'A senior citizen', 'Elderly services and health', '/expo/elderly-services/'],
    ['users', 't-purple', 'A family or caregiver', 'Seminars and care support', '/visitors/#families'],
    ['briefcase', 't-amber', 'Looking for a job', 'Meet employers at the Job Fair', '/programs/job-seeker/'],
    ['building-2', 't-blue', 'An employer', 'Hire talent at the Job Fair', '/programs/employer/'],
    ['store', 't-green', 'An exhibitor or sponsor', 'Stalls and business meets', '/exhibitors/'],
    ['palette', 't-pink', 'An artist or filmmaker', 'Perform or screen your film', '/programs/?cat=stage'],
    ['graduation-cap', 't-orange', 'A professional or NGO', 'Seminars and networking', '/programs/seminar-delegate/'],
  ];
  const tech = [
    ['accessible-vehicle.jpg', 'Accessible vehicles', 'Travel independently', 't-red'],
    ['Virtual-Reality.jpg', 'Virtual reality', 'Therapy and training', 't-purple'],
    ['Stair-Lift.jpg', 'Stair lifts', 'Move between floors safely', 't-teal'],
    ['accessible-construction.jpg', 'Accessible buildings', 'Ramps and barrier-free design', 't-amber'],
    ['Braille-Keyboard.jpg', 'Braille keyboards', 'Type and read by touch', 't-purple'],
    ['hearing-aid.jpg', 'Hearing aids', 'Hear the world clearly', 't-teal'],
  ];
  const gallery = [
    ['gallery-8.jpg', 'Two visitors in wheelchairs, one on a powered attachment, exploring the expo'], ['gallery-3.jpg', 'Visitors at the KELTRON stall'],
    ['gallery-7.jpg', 'Visitors meeting an artist beside her paintings'], ['gallery-4.jpg', 'An exhibitor demonstrating a mobility device'], ['gallery-1.jpg', 'Visitors browsing a handicraft stall'],
  ];
  /* One icon per figure in SITE.stats, BY POSITION - the fourth entry here belongs to the
     fourth entry there. 'layout-grid' replaced 'presentation' on 4 Dec 2026, when the
     organiser changed that figure from "Sessions 30+" to "Sections 10+": a lectern and
     screen illustrates a talk, not a division of the floor. */
  const statIcons = ['users', 'store', 'layout-grid', 'mic'];

  /* 1b · the band directly under the hero: the countdown to opening day, 12 April 2027.
     It reads SITE.event.startDate, so the one edit in content/site.js moves it. (Between
     10 Dec 2026 and 22 Dec 2026 a "postponed to February" band stood in this slot; the dates
     are settled, so the countdown is back and the band is gone.) */
  /* The figures are aria-hidden; the static sentence beside them is what a screen reader reads,
     because a live region rewriting itself every second would talk over everything else. */
  const countdownBand = `<section class="cdown" aria-labelledby="cdown-title" data-speak-section="Countdown to the expo">
  <div class="wrap">
    <div class="cdown__card" data-countdown="${ev.startDate}T10:00:00+05:30">
      <h2 id="cdown-title" class="sr-only">Time remaining until the expo opens</h2>
      <p class="sr-only" data-cd-sr>The expo opens on ${ev.datesLabel}.</p>
      <div class="cdown__hero" aria-hidden="true">
        <b class="cdown__big" data-cd="days">—</b>
        <span class="cdown__biglabel">Days<br>to go</span>
      </div>
      <ol class="cdown__grid" aria-hidden="true">
        <li><span class="cdown__dial" data-ring="hours"><i></i><b data-cd="hours">—</b></span><small>Hours</small></li>
        <li><span class="cdown__dial" data-ring="mins"><i></i><b data-cd="mins">—</b></span><small>Minutes</small></li>
        <li><span class="cdown__dial" data-ring="secs"><i></i><b data-cd="secs">—</b></span><small>Seconds</small></li>
      </ol>
      ${/* Registration is paused, so the countdown says the same thing every other Register
            button on the site says rather than offering a way in that is closed. */''}
      ${ev.registrationPaused ? L.regSoon() : `<a class="btn btn--red cdown__cta" href="/programs/">Register now ${icon('arrow-right')}</a>`}
    </div>
  </div>
</section>`;


  const body = `
<!-- 1 · HERO -->
<section class="phhero" aria-labelledby="hero-title" data-speak-section="Introduction">
  ${/* hero-ai.jpg, restored at the client's request (10 Nov 2026).
        It had been swapped for gallery-9.jpg, a 1st Edition photograph. The client asked for the
        illustration back, so it is back - and it is the better picture technically: 1920x1074
        against gallery-9's 1280x720, so it fills the hero band at full width without upscaling.
        The visible "AI-generated illustrative image" chip stays REMOVED - that was a separate,
        earlier instruction and this change does not undo it. The image is decorative
        (aria-hidden), so it is never announced to a screen reader either way. */''}
  ${/* HERO VIDEO. The organiser asked for a film behind the home headline on 14 Nov 2026 and
        supplied this one, on their own S3 bucket, on 16 Nov:
          https://abilities-india-expo.s3.ap-south-1.amazonaws.com/video/abilities-hero-section.mp4
        1920x1080, 16:9, 13.2s, with an audio track. 9.0 MB, served with a 30-day cache header.

        THIS REPLACES A FILE THAT WAS HELD BACK. The first cut was 84.5 MB sitting in assets/,
        which would have been copied into dist/, uploaded to the bucket and then fetched by every
        home-page visitor - so it was gated behind AIE_HERO_VIDEO and never shipped. That reason
        is gone: this one is a tenth of the weight, it lives in the bucket rather than in the
        repository, and it is cached for a month. So the gate is gone with it and the film is
        simply part of the home page. The old assets/media/hero.mp4 is now unused.

        THE URL IS ABSOLUTE AND DELIBERATELY NOT PUT THROUGH L.mediaUrl(). That helper rewrites
        /assets/... paths onto the bucket; this one is already a bucket URL, as the organiser
        sent it, and rewriting it would break it. It is also in the media-src list of the
        Content-Security-Policy in host/AbilitiesIndiaExpo.Web/Program.cs, so it plays locally
        and in production without a policy change.

        THE PHOTOGRAPH IS GONE AND THE FILM'S OWN FIRST FRAME TAKES ITS PLACE (organiser,
        17 Nov 2026: "Remove the image from the homepage hero section ... only video should be
        there"). hero-ai.jpg used to sit under the film and show until it started, which is
        exactly what was being complained about - a different picture appearing first, most
        visibly on a phone.

        It could not simply be deleted. Something has to fill that band before the film has a
        frame, when a visitor has asked for less motion, on Data Saver or 2g where the film is
        never fetched, and if the download fails - and with nothing there the hero collapses to
        a bare gradient with white text on it. So the still is now the VIDEO'S OWN OPENING FRAME,
        carried as the <video poster>: assets/img/hero-poster.webp, 1920x1080, 88 KB, decoded
        straight out of this file (the hero band, the title and the crowd at the entrance). It is
        not a second picture - it is the first frame of the film, so nothing else ever appears in
        front of the video, and when playback starts the frame it replaces is identical to the
        one already on screen. There is no visible change at all.

        It is also 108 KB lighter than the 196 KB JPEG it replaces.

        A `poster` only shows while the element has no frames of its own, so it needs no script
        and cannot be left behind: the moment the film plays it is gone, and if the film never
        plays it simply stays. The headline, the gradient scrim and the layout are untouched.

        NO src IN THE MARKUP, ON PURPOSE. assets/js/site.js attaches it on window load, and only
        when motion is allowed: a visitor with prefers-reduced-motion, or who has picked "Reduce
        motion" in the accessibility panel, downloads none of it and keeps the photograph. A
        plain autoplay attribute would have fetched it for all of them, and waiting for load
        keeps the film from competing with the hero image for bandwidth.

        IT STARTS MUTED, AND NOT ONLY FOR MANNERS. Every browser blocks autoplay with sound, so
        an unmuted video here would not play at all - it would sit on the first frame. Muted is
        what makes autoplay work. The sound button beside the pause button is how a visitor who
        wants the audio turns it on, which is a deliberate act, by them, every visit.

        NO PAUSE BUTTON (organiser, 16 Nov 2026: "remove pause option"). WHAT THAT COSTS, written
        down so the next person does not think it was an oversight: WCAG 2.2.2 asks for a way to
        stop anything that moves for more than five seconds, and this runs 13. The mechanism that
        remains is Accessibility Tools > Reduce motion, which is on every page, is reachable with
        Alt+A, and removes the film outright rather than pausing it - as does the browser's own
        prefers-reduced-motion setting, before a byte is downloaded. A dedicated button beside the
        video was the clearer answer and can come back in one line if the organiser changes
        their mind.

        The sound button ships hidden and the JS reveals it once the film is really playing, so
        it is never a control that does nothing. */''}
  <div class="phhero__bg" aria-hidden="true">
    <div class="phhero__vidwrap">
      ${/* NOT `hidden`, unlike before: the element has to be rendered for its poster to show,
            and the poster is now the only thing standing between the visitor and an empty hero.
            assets/js/site.js no longer un-hides it either, and its failure path leaves it in
            place so the frame survives a film that cannot load. */''}
      ${/* TWO CUTS OF THE SAME FILM, AND THE PHONE GETS THE SMALL ONE (organiser, 17 Nov 2026:
            the hero video "was taking more than 1 minute" on mobile - fix it on mobile only).
            The 9 MB master is fine on broadband: measured 17 Nov, S3 hands the whole file over
            in 0.74s on this office line. It is a phone link that cannot carry it - 9 MB at the
            ~1.2 Mbps a mobile connection often really gives is about the minute reported.
              full   9.00 MB  1920x1080  - desktop
              mobile 1.17 MB  960x540    - phones, 7.7x smaller, same 13 seconds, audio kept
            960x540 is sized for the band it fills - 390 CSS px wide on a phone - and was picked
            over a 1280 and an 854 cut by measurement rather than taste: on a 1.2 Mbps link the
            whole clip is buffered 4.1s after it is asked for, against 5.1s for the 1280 cut,
            while the 854 cut saved only another 0.6s and gave up visible detail.
            WHAT THIS BUYS, measured on that same link: the master shows a first frame quickly
            and then re-buffers seven times and is STILL loading after 45 seconds - the minute
            that was reported. The small cut re-buffers once and the whole film is in within
            about four seconds. The first frame itself arrives slightly LATER than the master's
            (3-4s against 2.2s) because this container wants more of the file before it starts,
            and that is invisible here: the poster above is the film's own opening frame, so the
            hero already shows the right picture from the first paint.
            The small cut was encoded in Chrome (H.264/MP4, the one format every phone including
            iOS plays) because no encoder is installed on this machine. Its index sits at the
            front, so playback starts while the rest is still arriving.
            assets/js/site.js chooses between them, and falls back to the master if a browser
            will not take the small one - see the note there. */''}
      <video class="phhero__vid" muted loop playsinline preload="none" tabindex="-1"
        poster="/assets/img/hero-poster.webp"
        data-hero-src="https://abilities-india-expo.s3.ap-south-1.amazonaws.com/video/abilities-hero-section.mp4"
        data-hero-src-small="https://abilities-india-expo.s3.ap-south-1.amazonaws.com/video/abilities-hero-section-mobile.mp4"></video>
    </div>
  </div>
  <div class="phhero__vidctls" data-hero-controls hidden>
    <button class="phhero__vidbtn phhero__vidbtn--snd is-muted" type="button" data-hero-sound>
      <span class="phhero__vidbtn-i phhero__vidbtn-i--off">${icon('volume-x')}</span>
      <span class="phhero__vidbtn-i phhero__vidbtn-i--on">${icon('volume-2')}</span>
      <span class="phhero__vidbtn-t">Unmute</span>
    </button>
  </div>
  <div class="wrap phhero__inner">
    ${/* PHONE LAYOUT ONLY (organiser's instruction, 12 Nov 2026, from a screenshot of the
          live site's phone hero). Two things it wanted that this hero did not have on a
          phone: the Register button up beside the edition pill, where it is visible without
          scrolling, and the "Both B2B and B2C" line under it.

          Both are in the markup at every width and HIDDEN ON DESKTOP IN CSS
          (.phhero__topcta and .phhero__format, under the max-width: 860px block), because
          the instruction was explicitly "don't touch the desktop view". Do not be tempted
          to render them conditionally in JS instead - there is one build output for all
          widths, so a media query is the only thing that can tell them apart.

          The row wrapper .phhero__top is a plain block on desktop with the button inside it
          display:none, so the pill sits exactly where it sat before and the desktop hero is
          unchanged. It only becomes a space-between flex row on a phone. */''}
    <div class="phhero__top">
      <p class="edition-tag">${SITE.edition}</p>
      ${ev.registrationPaused ? '' : `<a class="btn btn--red phhero__topcta" href="/programs/">Register ${icon('arrow-right')}</a>`}
    </div>
    <p class="phhero__format">${SITE.format}</p>
    <h1 id="hero-title"><span class="h1-kicker">${nt(SITE.name)} 2027</span>Every ability has a place here.</h1>
    <p class="lead">${SITE.positioning.replace('&', '&amp;')}.</p>
    <ul class="hfacts hfacts--plain">
      <li>${icon('calendar-days')}<span><small>Dates</small><b>${ev.datesLabel}</b></span></li>
      <li><a href="${ev.venue.mapUrl}" target="_blank" rel="noopener">${icon('map-pin')}<span><small>Venue<span class="sr-only"> · opens Google Maps in a new tab</span></small><b>${nt(ev.venue.name)}, Bengaluru, Karnataka${icon('external-link', 'hfacts__ext')}</b></span></a></li>
    </ul>
    <div class="hero__actions">
      ${ev.registrationPaused ? L.regSoon() : `<a class="btn btn--red btn--glow" href="/programs/">Register now ${icon('arrow-right')}</a>`}
      <a class="btn btn--white" href="/expo/">Explore programs</a>
    </div>
  </div>
</section>

${countdownBand}

<!-- 2 · NUMBERS — its own band. Four figures in a row divided by hairlines rather than four
     outlined boxes: the boxes put a saturated border round every item and competed with each
     other. The colour survives on the icon alone. -->
<section class="nband" aria-labelledby="nband-title" data-speak-section="The expo in numbers">
  <h2 id="nband-title" class="sr-only">The expo in numbers</h2>
  <div class="wrap">
    <ul class="nband__list">
      ${SITE.stats.map((s, i) => `<li class="${['t-red', 't-purple', 't-teal', 't-amber'][i]}"><span class="nband__ic">${icon(statIcons[i])}</span><b>${s.value}</b><span>${s.label}</span></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<!-- 3 · OUR MOTTO (text only, highlighted) -->
<section class="motto-c" aria-labelledby="motto-title" data-speak-section="Our motto">
  <span class="motto-c__dot" aria-hidden="true"></span>
  <svg class="motto-c__arc" viewBox="0 0 200 120" aria-hidden="true" focusable="false"><path d="M10 10 C 20 110, 180 110, 190 10" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="14" stroke-linecap="round"/></svg>
  <div class="wrap motto-c__in">
    <div class="motto-c__txt">
      <h2 id="motto-title" class="motto-c__label">${icon('quote')} Our motto</h2>
      <blockquote>
        <p>${SITE.mottoLong.replace('Abilities India Expo', nt('Abilities India Expo'))}</p>
      </blockquote>
      <p class="motto-c__by">${nt('Simon George')} · Founder &amp; Chairman</p>
      <a class="btn btn--white" href="/about/">Our story ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<!-- 3b · BRAND AMBASSADOR — sits after the founder's motto, where the page is making its case
     for who stands behind the expo, and before the visitor is asked to pick a path. -->
<section class="sec sec--tight amb-strip" aria-labelledby="bp-title" data-speak-section="Brand Ambassador">
  <div class="wrap amb-strip__in">
    ${/* ONE portrait, not the four-photograph honours collage (organiser's instruction,
          12 Nov 2026). The collage showed him with the Prime Minister and two former
          Presidents; at this size on a phone the four panels were unreadable anyway, and
          the home page is introducing the man rather than listing who he has met. The
          collage is NOT deleted - it still runs at full width on /ambassadors/
          (build/pages-b.js), where there is room to read it. The portrait is 900x1200,
          the same 3:4 the collage was, so .amb-strip__in needs no change. */''}
    <figure class="amb-strip__pic">
      ${img('boniface-prabhu.webp', 'Dr Boniface Prabhu seated in his wheelchair in a garden, wearing a yellow shirt')}
    </figure>
    <div class="amb-strip__txt">
      <p class="kicker kicker--amb">Brand Ambassador · ${SITE.name} 2027</p>
      <h2 id="bp-title">Padma Shri Dr ${nt('Boniface Prabhu')}</h2>
      <p class="lead">Wheelchair Tennis World Champion</p>
      <p>Quadriplegic since the age of four and refused a place at school, he went on to become World No. 1 in wheelchair tennis and to spend two decades campaigning for accessibility across India &mdash; alongside the Accessible India campaign and the Rights of Persons with Disabilities Act, 2016.</p>
      <!-- Three verified credentials rather than more air: the column was taller than its content,
           and space-between was spreading 44px between every element to cover the difference.
           (No backticks in this comment: the whole block is a JS template literal.) -->
      <ul class="amb-strip__creds">
        <li>${icon('medal')}<span><b>Padma Shri</b>Government of India</span></li>
        <li>${icon('trophy')}<span><b>World No. 1</b>Wheelchair tennis, 2006</span></li>
        <li>${icon('users')}<span><b>Founder</b>Wheelchair Tennis Academy</span></li>
      </ul>
      <blockquote class="amb-strip__quote">
        <p>Sports gave me a lot of joy. I have always been a dreamer — sports became the catalyst for my dreams.</p>
      </blockquote>
      <a class="btn" href="/ambassadors/">Meet our ambassadors ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<!-- 4 · I AM… -->
<section class="sec" aria-labelledby="who-title" data-speak-section="Start here">
  <div class="wrap">
    <div class="sec-head sec-head--center"><div><p class="kicker">Start here</p><h2 id="who-title">I am…</h2><p>Pick what fits you best.</p></div></div>
    <ul class="iam">
      ${audiences.map(([ic, tone, label, sub, href], i) => `<li class="${tone}" data-reveal style="--d:${i * 70}ms"><a href="${href}"><span class="iam__ic">${icon(ic)}</span><b>${label}</b><span class="iam__sub">${sub}</span><span class="iam__go">${icon('arrow-right')}</span></a></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<!-- 5 · EXPLORE THE EXPO -->
<section class="sec sec--lilac" aria-labelledby="explore-title" data-speak-section="Explore the Expo">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Explore the Expo</p><h2 id="explore-title">One event. Many ways to take part.</h2></div>
      ${/* COUNTED, NOT TYPED: this said "All 12 experiences" while /expo/ listed 14, and the
            Fashion Show (19 Nov 2026) would have made it 15. The grid below is still the
            curated eight in cardPhoto - the link is what promises a full list. */''}
      <a class="btn btn--line" href="/expo/">All ${EXPERIENCES.length} experiences ${icon('arrow-right')}</a>
    </div>
    <div class="pgrid">
      ${EXPERIENCES.filter(e => cardPhoto[e.slug]).map((e, i) => { const [f, alt] = cardPhoto[e.slug]; return `<article class="pcard ${e.tone}" data-reveal style="--d:${i * 110}ms">
        <div class="pcard__img">${img(f, alt)}</div>
        <div class="pcard__body">
          <span class="pcard__tag">${icon(e.icon)}${e.group}</span>
          <h3><a href="/expo/${e.slug}/">${e.name}</a></h3>
          <p>${e.summary}</p>
          <span class="pcard__go" aria-hidden="true">Explore ${icon('arrow-right')}</span>
        </div>
      </article>`; }).join('\n      ')}
    </div>
  </div>
</section>

<!-- 6 · ABOUT -->
<section class="sec" aria-labelledby="intro-title" data-speak-section="About the expo">
  <div class="wrap about-c">
    <ul class="about-c__pics">
      <li>${img('gallery-9.jpg', 'Wheelchair users and families walking through the expo aisle')}</li>
      <li>${img('gallery-6.jpg', 'A wheelchair user talking with an exhibitor')}</li>
      <li>${img('gallery-5.jpg', 'An artist in a wheelchair at his painting stall')}</li>
      <li>${img('gallery-2.jpg', 'Visitors at a product stall')}</li>
    </ul>
    <div>
      <p class="kicker">About the expo</p>
      <h2 id="intro-title">A milestone for people waiting for an opportunity.</h2>
      <p>${nt('Abilities India Expo')} will be a milestone in the life of persons with disabilities in India who are waiting for opportunities to overcome the limitations of their disability and to succeed in their lives. This expo will take care of elderly people and help them to find happiness in their life.</p>
      <p>The latest assistive technologies, products, services, workshops, live events and online resources can help to overcome the limitations of disabilities and succeed. This expo will help them enter the mainstream of society and become self-sufficient.</p>
      <a class="btn" href="/about/">About Us ${icon('arrow-right')}</a>
    </div>
  </div>
</section>

<!-- 7 · TECHNOLOGY: heading, then cards -->
<section class="sec sec--mint" aria-labelledby="tech-title" data-speak-section="Technology and innovation">
  <div class="wrap">
    <div class="sec-head sec-head--center"><div><p class="kicker">Technology and innovation</p><h2 id="tech-title">See it. Try it. Compare it.</h2><p>The latest assistive technology, all in one place.</p></div></div>
    <ul class="tcards">
      ${tech.map(([f, t, d, tone], i) => `<li class="${tone}" data-reveal style="--d:${i * 80}ms"><figure>${img(f, '')}</figure><div><h3>${t}</h3><p>${d}</p></div></li>`).join('\n      ')}
    </ul>
    <p class="center"><a class="btn" href="/expo/assistive-technology-fest/">Assistive Technology Fest ${icon('arrow-right')}</a></p>
  </div>
</section>
${/* The 14 Nov 2026 trial video section stood here and was removed the same day: the
     organiser asked for the film in the hero instead, and only there. See the hero note
     at the top of this file. */''}
<!-- 8 · PARTNERS -->
<section class="sec" aria-labelledby="partners-title" data-speak-section="Partners">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Exhibitors and partners</p><h2 id="partners-title">Partners of the 1st Edition</h2></div><a class="btn btn--line" href="/sponsors/">Associate with us · Become a sponsor ${icon('arrow-right')}</a></div>
    <p class="partners__lead">${nt('Abilities India Expo')} provides you with an ideal platform to showcase and present your latest solutions, explore growth opportunities for your company in the lucrative Indian market, and connect with key buyers and professionals from various states. ${nt('Abilities India Expo')} 2027 is expected to be the premier event for persons with disabilities in India and their caregivers and families. We look forward to your participation in ${nt('Abilities India Expo')} 2027 so that you can join us in our efforts to provide the best services and technologies to improve the lives of persons with disabilities.</p>
    <ul class="partners partners--b">
      ${[['partner1.png', 'MSME Development & Facilitation Office, Government of India'], ['partner2.png', 'Kerala Startup Mission'], ['partner3.png', 'K-DISC'], ['partner4.png', 'K Chittilappilly Foundation'], ['partner5.png', 'NCPEDP'], ['partner6.png', 'Aster Medcity'], ['associate.jpg', 'Muthoot Finance']].map(([f, a]) => `<li>${img(f, a)}</li>`).join('\n      ')}
    </ul>
  </div>
</section>

<!-- 9 · PAST EDITION (highlighted colour) -->
<section class="sec sec--past" aria-labelledby="gal-title" data-speak-section="Scenes from the 1st Edition">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="kicker">Real moments</p><h2 id="gal-title">Scenes from the 1st Edition, Kochi 2025</h2></div>
      <a class="btn btn--white" href="/gallery/">Full gallery ${icon('arrow-right')}</a>
    </div>
    <ul class="pastfacts">
      <li>${icon('map-pin')}<span><small>Venue</small><b>Rajiv Gandhi Indoor Stadium, Kochi, Kerala, India</b></span></li>
      <li>${icon('calendar-days')}<span><small>Date</small><b>31 January – 2 February 2025</b></span></li>
      <li>${icon('clock')}<span><small>Time</small><b>11 AM – 8 PM</b></span></li>
    </ul>
    <ul class="mosaic mosaic--tight">
      ${gallery.map(([f, alt], i) => `<li class="mosaic__i mosaic__i--${i + 1}"><figure>${img(f, '')}<figcaption>${alt}</figcaption></figure></li>`).join('\n      ')}
    </ul>
  </div>
</section>

<!-- 10 · ACCESSIBILITY -->
<section class="sec" aria-labelledby="acc-title" data-speak-section="Accessibility at the venue">
  <div class="wrap acc">
    <div>
      <p class="kicker">Accessibility at the venue</p>
      <h2 id="acc-title">Support is free, and part of the plan.</h2>
      <p>Tell us what you need when you register.</p>
      <a class="btn" href="/accessibility/">Plan an accessible visit ${icon('arrow-right')}</a>
    </div>
    <ul class="acc__list acc__list--b">
      <li class="t-purple">${icon('hand')}<span><b>Sign language interpreters</b>Free, at the venue</span></li>
      <li class="t-red">${icon('hand-helping')}<span><b>Personal care service</b>Free help when you need it</span></li>
      <li class="t-teal">${icon('cross')}<span><b>Medical service</b>On site during the expo</span></li>
      <li class="t-amber">${icon('accessibility')}<span><b>Accessible restrooms</b>Available at the venue</span></li>
    </ul>
  </div>
</section>

<!-- 11 · FIND YOUR REGISTRATION: white section, one big gradient card with sub-cards -->
<section class="sec" aria-labelledby="final-title" data-speak-section="Find your registration">
  <div class="wrap">
    <div class="regcard">
      <p class="kicker">Register</p>
      <h2 id="final-title">Find your registration</h2>
      <p class="lead">One expo, ${TICKETS.length} ways to take part. Pick the one that fits you.</p>
      <ul class="regbtns regbtns--big">
        ${CATEGORIES.map(c => `<li><a class="regbtn ${c.tone === 't-ink' ? 't-amber' : c.tone}" href="/programs/?cat=${c.id}"><span class="regbtn__ic">${icon(c.icon)}</span><span><b>${c.label}</b><small>${TICKETS.filter(x => x.category === c.id).length} categories</small></span>${icon('arrow-right', 'regbtn__go')}</a></li>`).join('\n        ')}
      </ul>
      <a class="btn btn--red btn--xl btn--glow" href="/programs/">See all ${TICKETS.length} registration categories ${icon('arrow-right')}</a>
    </div>
  </div>
</section>`;

  return {
    path: '/', title: `${SITE.name} 2027 | Disability Expo, Bengaluru`,
    description: 'India’s expo for persons with disabilities and the elderly: assistive technology, jobs, culture and free support. 12–14 April 2027, KTPO Bengaluru.',
    ld: [L.eventLd({ url: SITE.baseUrl + '/' })], body,
  };
};
