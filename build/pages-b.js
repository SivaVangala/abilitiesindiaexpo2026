/* VERSION B — Exhibitors (feature rows), Visitors (photo tiles), About Us (year timeline),
   Accessibility (creative service page), Ambassadors (large portrait).
   Copy rule from the client: simple headings and one simple line — no long paragraphs. */
module.exports = function pagesB(L, pages) {
  const { SITE, icon, img, flag, nt } = L;
  const HOME = ['Home', '/'];
  const ev = SITE.event;

  /* ---------------- EXHIBITORS — style 1: image + points rows ---------------- */
  const ZONES = [
    { id: 'zone-pwd', name: 'Made by persons with disabilities', icon: 'palette', tone: 't-red', img: 'gallery-5.jpg', alt: 'An artist in a wheelchair at his painting stall',
      items: ["Paintings by persons with disabilities","Handicrafts by persons with disabilities","Garments by persons with disabilities","Other products by persons with disabilities","Agricultural products by persons with disabilities"] },
    { id: 'zone-mobility', name: 'Mobility & daily living', icon: 'accessibility', tone: 't-purple', img: 'Stair-Lift.jpg', alt: 'A stair lift fitted to a staircase',
      items: ["Mobility products","Orthopedic aids","Wheelchairs, scooters and walkers","Ramps/Lifts","Accessible living","Household and nutrition","Personal hygiene and care","Clothing and aids for personal protection","Travel aids for persons with disabilities and the elderly","Aids for children","Automobiles, vans/conversions","Bathroom equipment","Shower Capsules","Beds, furnishings and accessories","Chairs and accessories","Seating/storage systems and accessories","Clothing and apparel","Aids for daily living","Incontinence products","Interior Decoration","Accessibility Products / Services & Facilities","Equipment for persons with intellectual disability","Building Automation & Facility Management","Electrical & Lighting Solutions","Innovative electronic gadgets","Artificial intelligence and robotics","Virtual Reality"] },
    { id: 'zone-sense', name: 'Hearing, vision & communication', icon: 'ear', tone: 't-teal', img: 'hearing-aid.jpg', alt: 'A hearing aid being fitted',
      items: ["Speech therapy","Communication equipment and software","Hearing aids, audiometers","Artificial electronic ear","Artificial electronic larynxes and spare parts for them","Optics & Ophthalmology","Sound and Lighting","Braille writers and Braille writing devices","Braille paper for the production of braille books","Devices for mechanical or computerized production of Braille and recorded material","Canes and electronic aids such as the Sonic Guide","Optical, environmental sensors","Arithmetic aids, geometric aids, electronic measuring devices","Drafts, drawing aids, tactile displays","Specially adapted watches and wristwatches","Talking books and large print books, talking calculators, talking thermometers","Material devices, including articles, instruments and apparatus specially designed for people who are blind or have low vision","Aids for improving the mobility of people who are blind or have low vision","Technical aids for education, rehabilitation, vocational training and employment of people who are blind or have low vision"] },
    { id: 'zone-medical', name: 'Medical & hospital', icon: 'stethoscope', tone: 't-red', img: 'elderly-services-3.jpg', alt: 'A health worker checking an elderly man',
      items: ["Nursing and medical care","Medical equipment","Hospitals & nursing homes","Rehabilitative care/services","Rehabilitation Products","Physiotherapy and Orthopaedics","Orthopedic devices and shoes","Foot and ankle supports and products","Products for the treatment of plantar fasciitis","Instruments and implants for patients with severe physical disabilities","Joint replacement and spinal instruments and implants","Implants","External catheters, special jelly cushions to prevent bedsores, urine collection bags","Preventive care, post-operative care, diabetes care, offloading and wound care","Wound Care Products","Pediatric care","Diagnostic products","Dental Products and Services","Patient Monitoring Systems","Life Support systems","OT & ICU Equipment","Endoscopy Equipment","Radiology Equipment","Laboratory Equipment","Surgical Instruments","Sterilisers","Medical Disposables","Consumables","Hospital Beds, Furniture & Floorings","Refurbished Equipment","HVAC and Medical Gas","Laundry Equipment","Housekeeping Solutions","Recycling and Hospital Waste Management","Mannequins and Teaching Equipment","Healthcare Consultants","Healthcare IT Solutions","Telemedicine"] },
    { id: 'zone-fitness', name: 'Fitness, sport & wellness', icon: 'dumbbell', tone: 't-amber', img: 'Virtual-Reality.jpg', alt: 'A person using a virtual reality headset',
      items: ["Equipment and services for exercise, leisure and sports","Physical training, physiotherapy","Yoga and wellness related services","Fitness Equipment","Fitness Services","Pilates Equipment","Vibration Training Equipment","Weight Lifting Equipment","Heart Rate Monitors","Sporting Goods, Athletics, Gymnastics accessories","Sports and Gym flooring","Lockers","Sports training institutes","Leading Gym Chains","Gym/ Fitness Centres","Gym Consultants","Fitness Academies","Alternate therapy clinics","Steam bath and spa","Massage Equipment","Skin Clinics","Fitness Mobile Apps","Fitness and Nutrition Magazines","Workout and Nutritional Guides","Fitness Goal Tracking Software","Body Fat and Workout Tracking Software","Fitness Music and Audio for fitness centres","Fashion accessories","Sports shoes","Branded sporting apparel","Bikes"] },
    { id: 'zone-nutrition', name: 'Nutrition & health food', icon: 'apple', tone: 't-teal', img: 'elderly-services-5.jpg', alt: 'A nutritious meal being served',
      items: ["Sports Nutrition Products","Energy Bars, Gels and Energy Drinks","Dietary and Nutritional Supplements","Health and Organic Food Manufacturers"] },
    { id: 'zone-services', name: 'Services, learning & support', icon: 'graduation-cap', tone: 't-purple', img: 'Trade-Show.webp', alt: 'A busy exhibition hall with visitors at the stalls',
      items: ["Education, coaching and training","Training Institutions","Addiction counseling services (drugs, alcohol)","Insurance and insurance services","Legal services","Industry Consultants","Associations, institutions, organisations","Government Departments","Publications","Residential program","Accessible tourism services"] },
  ];
  const totalCats = ZONES.reduce((n, z) => n + z.items.length, 0);
  const frow = (g, i) => `<article class="frow ${g.tone}${i % 2 ? ' frow--rev' : ''}" id="${g.id}">
    <figure class="frow__img">${img(g.img, g.alt)}</figure>
    <div class="frow__body">
      <div class="frow__head"><span class="frow__ic">${icon(g.icon)}</span><div><h3>${g.name}</h3><p class="frow__count">${g.items.length} categories</p></div></div>
      <ul class="frow__list">${g.items.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>
  </article>`;
  const exhibitors = {
    path: '/exhibitors/', title: `Exhibitors — Zones, Categories & Stall Booking`,
    description: `Exhibit at ${SITE.name} 2027 in Bengaluru: ${totalCats} categories across 7 zones, stall booking and business meets.${SITE.msmeGrantActive ? ' MSME stall grant.' : ''}`,
    trail: [HOME, ['Exhibitors']],
    body: `${L.pageHero({ kicker: 'Showcase success', title: 'Exhibitors', trail: [HOME, ['Exhibitors']],
      lead: 'Show your products to the people they are built for.',
      extra: `<div class="hero__actions">${L.bookBtn(L.ticketBySlug('exhibitor'), 'Book a stall')}</div>` })}
<section class="sec" aria-labelledby="why-ex">
  <div class="wrap">
    ${/* THE ONE PICTURE ON THIS PAGE, sent by the organiser 19 Nov 2026, and it belongs HERE.

          It was first put at the head of the seven zones, which was wrong: every zone row already
          carries its own photograph, full width and alternating left to right, so a centred square
          landed on top of a run of seven pictures and read as a competing one in the wrong shape.
          This section had no picture at all - 1124px of unbroken text, two paragraphs then ten
          benefit tiles then three cards - and .exwhy is capped at 920px, so the right of the row
          was empty. The collage fills it, next to the sentence it illustrates.

          It is a collage, so it is shown whole rather than cropped to a tile: cropping would throw
          away two of its eight panels. It is NOT the page's social-card picture - that stays
          ai-exhibitors.jpg in build/lib.js, 1400x783, which fits the 1.91:1 a card wants, where
          this one is square and would be cut to a strip.

          The alt text lists what is in the picture rather than saying "a collage of products",
          because the list IS the information: it is the same answer the picture gives a sighted
          reader, on a page that then names ${totalCats} categories in plain text. */''}
    <div class="exlede">
      <div>
        <div class="sec-head"><div><p class="kicker">Showcase success</p><h2 id="why-ex">Why exhibit with us</h2></div></div>
        <div class="exwhy">
      <p>${nt(SITE.name)} puts your latest products and services in front of the people who use them and the buyers who stock them. Exhibitors come here to close deals, to talk with industry peers, and to meet persons with disabilities, their families and the professionals who advise them.</p>
      <p><b>The best exhibit opportunities:</b> Show your technologies and services to a wide audience of buyers, distributors and potential business partners. Key sectors come together here, so visitors can find the products and solutions that help persons with disabilities make the most of their lives.</p>
        </div>
      </div>
      <figure class="exlede__pic">${img('exhibitor-products.jpg', "A collage of the kinds of product on show: manual and powered wheelchairs, a mobility scooter, elbow crutches and a walking frame, hearing aids, a communication tablet with picture keys, a shower commode chair, adapted cutlery and grips, a desktop magnifier with a large-key keyboard, and a wheelchair-accessible van with its ramp down")}</figure>
    </div>
    <ul class="klist exben">${['Exhibiting products/services by more than 1,000 exhibitors from different states of India', 'Gain consumer confidence in your products/services', 'Increase awareness of your brand', 'Generate revenue', 'Strengthen the bond with your existing customers', 'Network face-to-face with industry peers', 'Showcase new developments and products', 'Increase sales rate through face-to-face demonstrations', 'Speak directly to your audience', 'Stay competitive in your market'].map((x, i) => `<li class="${['t-red', 't-purple', 't-teal', 't-amber'][i % 4]}">${icon('check')}${x}</li>`).join('')}</ul>
    <div class="trio">
      <article class="trio__c t-red"><span class="trio__n" data-n="01" aria-hidden="true"></span>${icon('users')}<h3>Meet your audience</h3><p>Users, families, therapists and buyers in one place.</p></article>
      <article class="trio__c t-purple"><span class="trio__n" data-n="02" aria-hidden="true"></span>${icon('hand')}<h3>Demonstrate live</h3><p>Let visitors try your product face to face.</p></article>
      <article class="trio__c t-teal"><span class="trio__n" data-n="03" aria-hidden="true"></span>${icon('trending-up')}<h3>Grow your business</h3><p>Meet dealers, distributors and partners.</p></article>
    </div>
  </div>
</section>
<section class="sec sec--lilac" id="zones" aria-labelledby="zones-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Our exhibitors</p><h2 id="zones-h">List of exhibitors — ${totalCats} categories in 7 zones</h2></div></div>
    <div class="frows">${ZONES.map(frow).join('\n    ')}</div>
  </div>
</section>
<section class="sec" aria-labelledby="reg-ex">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Take part</p><h2 id="reg-ex">Ways to exhibit</h2><p>Those who are interested to exhibit your products, please contact us.</p></div><a class="btn btn--line" href="/contact/">Contact us ${icon('arrow-right')}</a></div>
    <div class="tgrid tgrid--4">${['exhibitor', 'assistive-tech-innovator', 'business-meet', 'shopping-fest-seller'].map(s => L.ticketCard(L.ticketBySlug(s), 3)).join('')}</div>
  </div>
</section>
${SITE.msmeGrantActive ? `<section class="sec sec--peach" id="msme" aria-labelledby="msme-h">
  <div class="wrap msme">
    <span class="msme__ic">${icon('badge-indian-rupee')}</span>
    <div><h2 id="msme-h">MSME stall grant</h2><p>Eligible MSEs can apply for financial assistance on stall rent through the Ministry of MSME portal.</p></div>
    <a class="btn" href="/msme-stall-grant/">How the grant works ${icon('arrow-right')}</a>
  </div>
</section>` : ''}`,
  };

  /* ---------------- VISITORS — style 2: photo tiles ---------------- */
  const GROUPS = [
    { id: 'pwd', name: 'People & families', icon: 'heart-handshake', tone: 't-red', img: 'gallery-9.jpg', alt: 'Wheelchair users and families walking through the expo aisle', line: 'Persons with disabilities, elders and their families.',
      items: ["Persons with disabilities, Elderly and sick people & their Families","End Users of disability products","Residents associations","Different clubs","General fitness","Wellness and beauty enthusiasts"] },
    { id: 'health', name: 'Health & rehabilitation', icon: 'stethoscope', tone: 't-teal', img: 'elderly-services-1.jpg', alt: 'A caregiver with an elderly person', line: 'Doctors, therapists and care centres.',
      items: ["Medical Specialists, Therapists, Physicians","Doctors – Physicians & Surgeons","Physiotherapists and doctors","Healthcare Professionals and paramedical staff","Healthcare Consultants","Crews of Centres, Clinics and Hospitals for disabilities and rehabilitation","Hospitals & Nursing home owners & Decision Makers","Owners of Diagnostic & other Healthcare Centers","Medical Directors","Biomedical Engineers"] },
    { id: 'families', name: 'Government & community', icon: 'landmark', tone: 't-purple', img: 'seminars.jpg', alt: 'A speaker presenting at a seminar', line: 'Officials, NGOs, schools and educators.',
      items: ["Government officials","Key policy makers from the governmental sectors","Procurement Officials","NGOs","Associations for disabled People","Educators, Social Workers, Volunteers","Schools, Colleges & Universities","Academicians","Influencers, Decision makers"] },
    { id: 'trade', name: 'Trade & business', icon: 'briefcase', tone: 't-amber', img: 'business-meets.jpg', alt: 'A business meeting that includes a wheelchair user', line: 'Buyers, dealers and distributors.',
      items: ["Online and offline traders of disability products","Dealers Distributors & Manufacturers of Medical Equipment","Retailers","Importers","Exporters","Merchant associations","Purchase Managers","Purchase managers and fitness facilitators from Corporate India","Consultants & Professionals","Mall owners","Accessible tourism and Medical tourism companies"] },
    { id: 'design', name: 'Design & sport', icon: 'drafting-compass', tone: 't-teal', img: 'accessible-construction.jpg', alt: 'An accessible ramp at a building entrance', line: 'Architects, designers and sports bodies.',
      items: ["Engineers, Architects and designers in disabled people environment","Administrators of Public Sports Facilities","Sports Authorities","Athletic Federation & Clubs","Sports Associations"] },
    { id: 'fitness', name: 'Fitness & wellness', icon: 'dumbbell', tone: 't-red', img: 'tourism-fest.jpg', alt: 'Two wheelchair users raising their arms towards a sunset', line: 'Gyms, yoga, spas and nutrition experts.',
      items: ["Fitness clubs","Gyms","Aerobics & Yoga Centres","Salons","Spas & Wellness studios","Training Institutions for martial arts and fitness","Dance institutions","Fitness Trainers","Dieticians","Nutritionists","Beauticians","Spa Therapists"] },
  ];
  const visitors = {
    path: '/visitors/', title: `Visitors — Who Visits & How to Plan Your Visit`,
    description: 'Who visits Abilities India Expo 2027 and how to plan your visit: register, tell us your needs, explore the zones and enjoy the evening Cultural Fest.',
    trail: [HOME, ['Visitors']],
    body: `${L.pageHero({ kicker: 'Our visitors', title: 'Visitors', trail: [HOME, ['Visitors']],
      lead: 'More than 50,000 people from different states of India will visit this expo.',
      extra: `<div class="hero__actions">${L.bookBtn(L.ticketBySlug('visitor'), 'Register to visit')}</div>` })}
<section class="sec" aria-labelledby="meet-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Who you’ll meet</p><h2 id="meet-h">Six communities, one expo</h2></div></div>
    <div class="ptiles">
      ${GROUPS.map(g => `<article class="ptile ${g.tone}" id="${g.id}">
        <div class="ptile__img">${img(g.img, g.alt)}<span class="ptile__ic">${icon(g.icon)}</span></div>
        <div class="ptile__body">
          <h3>${g.name}</h3>
          <p>${g.line}</p>
          <details><summary><span class="sa-open">See all ${g.items.length}</span><span class="sa-close">Close list</span> ${icon('chevron-down')}</summary><ul>${g.items.map(i => `<li>${i}</li>`).join('')}</ul></details>
        </div>
      </article>`).join('\n      ')}
    </div>
  </div>
</section>
<section class="sec sec--mint" id="journey" aria-labelledby="jr-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Your visit</p><h2 id="jr-h">Five easy steps</h2></div></div>
    <ol class="journey-b">
      <li class="t-red">${icon('ticket')}<h3>Register</h3><p>Choose <a href="/programs/visitor/">Visitor Registration</a>.</p></li>
      <li class="t-purple">${icon('hand-helping')}<h3>Tell us your needs</h3><p>We prepare support for you.</p></li>
      <li class="t-teal">${icon('map-pin')}<h3>Arrive at KTPO</h3><p><a href="${ev.venue.mapUrl}" target="_blank" rel="noopener">Open in Google Maps</a></p></li>
      <li class="t-amber">${icon('compass')}<h3>Explore</h3><p>Technology, jobs and live demonstrations.</p></li>
      <li class="t-red">${icon('music')}<h3>Enjoy the evening</h3><p>Cultural Fest every evening.</p></li>
    </ol>
  </div>
</section>`,
  };

  /* ---------------- ABOUT US — year timeline (all years from the live site) ---------------- */
  const YEARS = [
    ['1986', 't-purple', 'A turning point', 'Paralysed from the waist down while studying for B Tech at MA College of Engineering Kothamangalam, Ernakulam district, Kerala.', null],
    ['1990', 't-teal', 'Work begins', 'Working for the empowerment of persons with disabilities since 1990 — pre-matrimonial meets, mass marriages, job fairs, exhibitions, seminars, cultural programs and campaigns for accessibility. Covered by BBC and CNN.', null],
    ['2008', 't-red', 'Accessible hotels', 'At his request, the Government of India ordered in 2008 that accessible rooms with toilets were mandatory for three-star and higher category hotels.', null],
    ['2015', 't-purple', 'Mphasis Award', 'Simon George was honoured for his accessible India campaign with the NCPEDP-Mphasis Universal Design Award 2015 by Hon. Union Minister of Railways Mr. Suresh Prabhu at an award ceremony at the India International Centre, New Delhi, on 14 August 2015.', 'award-mphasis.webp'],
    ['2015', 't-teal', 'Accessible India Award', 'Simon George was honoured for his accessible India Campaign (To make India accessible) by Mr. Oommen Chandy, Hon. Chief Minister of Kerala on 12 September 2015 at Kochi.', 'award-accessible-india.webp'],
    ['2018', 't-red', 'Presentation on accessible road transport', 'He gave a PowerPoint presentation on accessible road transport in New Delhi on 30 May 2018. The Government of India accepted many of his suggestions and is working to implement them.', 'presentation-transport.webp'],
    ['2018', 't-amber', 'Memorandum for accessible tourism', 'He gave a memorandum to Hon. Union Minister for Tourism Mr. K. J. Alphons on 30 May 2018 at New Delhi, to bring accessible tourism in India to an international level. Following his suggestions, the Government of India is working to introduce accessible tourism in India.', 'memorandum.webp'],
    ['2018', 't-purple', 'Presentation & workshops', 'Simon George gave a PowerPoint presentation on accessible tourism for the Government of Kerala on 27 June 2018 at Thiruvananthapuram. Through his consistent efforts Government of Kerala is introducing ‘Accessible Tourism’ as a special service to promote tourism of persons with disabilities in the State. He conducted workshops for government officials and university students on accessible tourism.', 'workshop.png'],
    ['2022', 't-teal', 'Access Abilities Expo in Dubai', 'Attended Dubai Accessible Travel and Tourism International Summit in November 2022 as a delegate from India.', 'dubai-4.jpg'],
    ['2025', 't-red', '1st Edition', 'Abilities India Expo 1st Edition, Rajiv Gandhi Indoor Stadium, Kochi, Kerala · 31 January – 2 February 2025.', 'gallery-6.jpg'],
    ['2027', 't-amber', '2nd Edition', `${ev.venue.name}, Bengaluru · ${ev.datesLabel}. Both B2B and B2C.`, null],
  ];
  const about = {
    path: '/about/', title: `About Us — Simon George & Our Story | ${SITE.name}`,
    description: 'The story behind Abilities India Expo: founder Simon George, his work for persons with disabilities since 1990, and national awards.',
    trail: [HOME, ['About Us']],
    body: `${L.pageHero({ kicker: 'Our story', title: 'About Us', trail: [HOME, ['About Us']], lead: 'Experience in empowering persons with disabilities.' })}
<section class="sec" aria-labelledby="bio-h">
  <div class="wrap bio">
    ${/* NEW PORTRAIT, 19 Nov 2026, on the organiser's instruction to replace the old one.
          What arrived was a phone screenshot of their gallery app - status bar, app header, a
          watermark and the Android toolbar around a cut-out of him in his powered wheelchair. The
          photograph was measured out of it by its own bounding box (x0-714, y370-1313 of
          717x1600), scaled to 820px wide, and the white page behind it flooded back to transparent
          from the edges inwards, so the white label on the chair survives rather than being punched
          out with the background.

          IT IS WEBP because that is the only way to keep the transparency at a sensible weight
          with no image tools on this machine: 49KB, against 886KB for the same cut-out as a PNG.
          Chrome did the encoding, driven by playwright.

          TRANSPARENCY MATTERS HERE: .bio__img is tinted (--purple-tint), so the cut-out sits on the
          tint exactly as the old simon-george.png did. A white-backed photograph would print a
          white rectangle inside a tinted panel.

          THE FILENAME IS NEW ON PURPOSE. simon-george.png is listed in content/s3-media-map.json,
          so the page loads it from the bucket - replacing the local file would have changed nothing
          a visitor sees. This name is not in the map, so it is served from the site folder and the
          build says so, until it is uploaded to the bucket with the rest. */''}
    <figure class="bio__img">${img('simon-george-2026.webp', 'Simon George seated in his powered wheelchair, wearing a red shirt, his hand on the control')}<figcaption><b>${nt('Simon George')}</b>Managing Director &amp; Chairman, ${nt('Walshal Abilities And Assistive Technologies Pvt Ltd')}</figcaption></figure>
    <div class="bio__text">
      <p class="kicker">Our founder</p>
      <h2 id="bio-h">Simon George</h2>
      <p class="lead">Experience in empowering persons with disabilities.</p>
      <p>Simon George was paralysed from the waist down in 1986, while studying for B Tech at MA College of Engineering Kothamangalam, Ernakulam district, Kerala, India. He met his disability with a positive mind, and has worked for the empowerment of persons with disabilities since 1990. He has organised many events, including pre-matrimonial meets for choosing life partners, mass marriages, job fairs, exhibitions, seminars, cultural programs and campaigns for accessibility. Pre-matrimonial meets and mass marriages of persons with disabilities were covered by BBC and CNN.</p>
      <p>He gave many suggestions to the government for the empowerment of persons with disabilities, and the government implemented them. He worked to bring accessibility everywhere. The High Court of Kerala and many offices made their buildings accessible at his request. At his request, the Government of India ordered in 2008 that accessible rooms with toilets were mandatory for three-star and higher category hotels. The government also brought accessibility to public places and railways.</p>
      <p class="bio__connect"><b>Connect me!</b> <a href="https://www.facebook.com/people/Simon-George/100076405826632/" target="_blank" rel="noopener">${icon('facebook')} Facebook</a> <a href="https://www.linkedin.com/in/simon-george-02156870" target="_blank" rel="noopener">${icon('linkedin')} LinkedIn</a></p>
    </div>
  </div>
</section>
<section class="sec sec--mint" aria-labelledby="doc-h">
  <div class="wrap kabout">
    <div><p class="kicker">Documentary film</p><h2 id="doc-h">A film from Norway</h2>
      <p>The film students from Norway came to Kochi and made a documentary film about him and his activities. They got international awards for that.</p></div>
    <figure class="kabout__img t-teal">${img('norway-students.webp', 'Film students from Norway with Simon George')}</figure>
  </div>
</section>
<section class="sec sec--lilac" aria-labelledby="tl-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Year by year</p><h2 id="tl-h">The journey</h2></div></div>
    <ol class="ytl">
      ${YEARS.map(([y, tone, h, p, pic]) => `<li class="${tone}"><span class="ytl__y">${y}</span><div class="ytl__card">${pic ? `<figure>${img(pic, h)}</figure>` : ''}<div><h3>${h}</h3><p>${p}</p></div></div></li>`).join('\n      ')}
    </ol>
  </div>
</section>
<section class="sec sec--peach" aria-labelledby="dxb-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">November 2022</p><h2 id="dxb-h">Access Abilities Expo in Dubai</h2><p>Attended Dubai Accessible Travel and Tourism International Summit in November 2022 as a delegate from India.</p></div></div>
    <ul class="kgal kgal--6">${['dubai-1.jpg', 'dubai-2.jpg', 'dubai-3.jpg', 'dubai-4.jpg', 'dubai-5.jpg', 'dubai-6.jpg'].map((f, i) => `<li><figure>${img(f, i === 0 ? 'Simon George and other delegates at the AccessAbilities Expo and summit in Dubai' : '')}</figure></li>`).join('')}</ul>
  </div>
</section>
<section class="sec" aria-labelledby="co-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">The company</p><h2 id="co-h">${nt('Walshal Abilities And Assistive Technologies Private Limited')}</h2><p>CIN – U82300KL2023PTC080913</p></div></div>
    <div class="co">
      <div>
        <p>Empowering persons with disabilities and providing services for the elderly in India is the main objective of ${nt('Walshal Abilities and Assistive Technologies Private Limited')} — opening the way to independence, opportunity and a new start.</p>
        <p>The launch of ${nt('Walshal Abilities and Assistive Technologies Private Limited')} will be a milestone in the life of persons with disabilities in India who are waiting for opportunities and assistive technologies to overcome the limitations of their disability and succeed in their lives. The latest assistive technology products, services and digital resources can help them to overcome the limitations of disabilities and succeed. Our company will help them enter the mainstream of society and become self-sufficient. Our company will find solutions for disability, mobility, accessibility and self-sufficiency by introducing new assistive technologies and creating unlimited opportunities.</p>
      </div>
      <div class="co__obj"><h3>Our Objectives</h3>
        <ul class="klist klist--1">${['Organising Abilities India Expos', 'Research, manufacture and market different equipment using assistive technology for persons with disabilities, elderly people and people who are unwell', 'Providing accessible tourism services', 'Accessible cab services', 'Services for the elderly', 'Constructing accessible homes and buildings', 'Marketing products made by persons with disabilities', 'Consulting services related to persons with disabilities for startups, companies, local government bodies and government departments'].map((x, i) => `<li class="${['t-red', 't-purple', 't-teal', 't-amber'][i % 4]}">${icon('check')}${x}</li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>`,
  };

  /* ---------------- ACCESSIBILITY — creative service page ---------------- */
  const accessibility = {
    /* Suffix without the year: with it the title ran to 62 characters and Google cut it mid-
       word in the result. The year is in the description and in the Event schema. */
    path: '/accessibility/', title: `Accessibility & Visitor Assistance | ${SITE.name}`,
    description: 'Free support at Abilities India Expo 2027: sign language interpreters, personal care, medical service and accessible restrooms. How to ask for help.',
    trail: [HOME, ['Accessibility']],
    body: `${L.pageHero({ kicker: 'Plan an accessible visit', title: 'Accessibility', trail: [HOME, ['Accessibility']], lead: 'Free support for every visitor. Just ask.',
      extra: `<div class="hero__actions"><a class="btn btn--red" href="#ask">Ask for support ${icon('arrow-right')}</a></div>` })}
<section class="sec" aria-labelledby="svc-h">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Free at the venue</p><h2 id="svc-h">Our free services</h2></div></div>
    <ul class="svc">
      <li class="t-purple"><span class="svc__ic">${icon('hand')}</span><h3>Sign language</h3><p>Interpreters at the venue.</p></li>
      <li class="t-red"><span class="svc__ic">${icon('hand-helping')}</span><h3>Personal care</h3><p>Help whenever you need it.</p></li>
      <li class="t-teal"><span class="svc__ic">${icon('cross')}</span><h3>Medical service</h3><p>On site, all day.</p></li>
      <li class="t-amber"><span class="svc__ic">${icon('accessibility')}</span><h3>Accessible restrooms</h3><p>Across the venue.</p></li>
    </ul>
  </div>
</section>
<section class="sec sec--mint" aria-labelledby="venue-h" id="venue">
  <div class="wrap venue-b">
    <figure class="venue-b__img">${img('ktpo.webp', 'The faceted grey and red facade of the KTPO International Exhibition and Convention Centre in Whitefield, Bengaluru, with visitors gathered under the canopy')}<figcaption class="credit">Photo: <a href="https://commons.wikimedia.org/wiki/File:KTPO_Exhibition_and_Convention_Centre,_Whitefield,_Bangalore_(2025)_27.jpg" rel="noopener">Gpkp</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license noopener">CC BY-SA 4.0</a>, via Wikimedia Commons</figcaption></figure>
    <div>
      <p class="kicker">The venue</p>
      <h2 id="venue-h">${nt('KTPO')}, Bengaluru</h2>
      <p class="lead">${nt(ev.venue.name)}</p>
      <ul class="checks">
        <li>${icon('hand-helping')}Free personal care service</li>
        <li>${icon('hand')}Sign language interpreters</li>
        <li>${icon('accessibility')}Accessible rest rooms</li>
      </ul>
      <a class="btn" href="${ev.venue.mapUrl}" target="_blank" rel="noopener">${icon('map-pin')} Open in Google Maps</a>
    </div>
  </div>
</section>
<section class="sec" aria-labelledby="ask" id="ask">
  <div class="wrap">
    <div class="sec-head"><div><p class="kicker">Need help?</p><h2>Ask for support</h2></div></div>
    <div class="ask">
      <a class="ask__c t-red" href="tel:${L.tel}">${icon('phone')}<b>Call</b><span>${SITE.contact.phone}</span></a>
      <a class="ask__c t-teal" href="https://wa.me/${SITE.contact.whatsapp}">${icon('message-circle')}<b>WhatsApp</b><span>Chat with us</span></a>
      <a class="ask__c t-purple" href="mailto:${SITE.contact.emails[0]}">${icon('mail')}<b>Email</b><span>${SITE.contact.emails[0]}</span></a>
      ${L.regPaused() ? '' : `<a class="ask__c t-amber" href="${L.bookingUrl(L.ticketBySlug('visitor'))}" rel="noopener">${icon('ticket')}<b>Register</b><span>Tell us your needs<span class="sr-only"> (opens the registration site)</span></span></a>`}
    </div>
  </div>
</section>
<section class="sec sec--lilac" aria-labelledby="site-h">
  <div class="wrap web-a11y">
    <div><p class="kicker">This website</p><h2 id="site-h">Use it your way</h2><p>Buttons on the right side of every page:</p></div>
    <ul>
      <li>${icon('universal-access')}<b>Accessibility Tools</b><span>Text size, contrast, colours</span></li>
      <li>${icon('languages')}<b>Language</b><span>6 Indian languages</span></li>
      <li>${icon('volume-2')}<b>Listen</b><span>Read the page aloud</span></li>
      <li>${icon('mic')}<b>Speak</b><span>Say “I want to register”</span></li>
    </ul>
  </div>
</section>`,
  };

  /* ---------------- AMBASSADORS ----------------
     Boniface Prabhu, Brand Ambassador for the 2027 edition. His section carries the honours
     collage, the pull quote and his record.

     He is published as "Padma Shri Dr Boniface Prabhu" - the organiser asked for "Dr" before the
     name on 18 Nov 2026. Written without a full stop, as they wrote it; note the seminar speakers
     in content/experiences.js use "Dr." WITH one, so the two styles differ until the organiser
     settles it (logged in docs/client-report/pending-questions.md).
     The honorific is applied everywhere a visitor reads his name: both headings, the page
     description, the opening line of the biography, the pull-quote attribution and the image alt
     text (a screen-reader user hears the same name a sighted visitor sees). It is deliberately
     OUTSIDE nt() - only the name itself is translate="no", so "Padma Shri Dr" can be localised. */
  const ambassadors = {
    path: '/ambassadors/', title: `Ambassadors | ${SITE.name}`,
    description: 'Padma Shri Dr Boniface Prabhu, wheelchair tennis world champion, is Brand Ambassador of Abilities India Expo 2027.',
    trail: [HOME, ['Ambassadors']],
    body: `${L.pageHero({ kicker: 'Voices for ability', title: 'Ambassadors', trail: [HOME, ['Ambassadors']], lead: 'People who champion every ability.' })}
<section class="sec sec--amb" aria-labelledby="amb-bp">
  <div class="wrap amb-b">
    <figure>${img('boniface-prabhu.webp', 'Dr Boniface Prabhu seated in his wheelchair in a garden, wearing a yellow shirt')}</figure>
    <div>
      <p class="kicker kicker--amb">Brand Ambassador · ${SITE.name} 2027</p>
      <h2 id="amb-bp">Padma Shri Dr ${nt('Boniface Prabhu')}</h2>
      <p class="lead">Wheelchair Tennis World Champion</p>
      <p>Dr Boniface Prabhu is an Indian quadriplegic wheelchair tennis player, honoured with the Padma Shri by the Government of India. A medical error during a lumbar puncture left him quadriplegic at the age of four, and he was refused a place at school because of his disability. He found his way through sport instead.</p>
      <p>Borrowing a wheelchair for his first national meet, he won a bronze in the discus without knowing how to throw one. By 2006 he was the top-ranked wheelchair tennis player in the world, and he stayed inside the world top 20 for close to a decade, competing at the Australian Open, the Japan Open and the Sydney Super Series. He later founded the Wheelchair Tennis Academy so the next generation would not have to struggle as he had.</p>
      <p>He has campaigned for accessibility alongside the Accessible India campaign and the Rights of Persons with Disabilities Act, 2016, and has been a brand ambassador for Allen Solly (Aditya Birla Group), Coca-Cola India and the CII.</p>
    </div>
  </div>
  <div class="wrap amb-honours">
    <div class="amb-honours__main">
      <blockquote class="amb-quote">
        <p>Sports gave me a lot of joy. I have always been a dreamer — sports became the catalyst for my dreams, a spark that kept my inner fire burning bright.</p>
        <cite>Dr Boniface Prabhu</cite>
      </blockquote>
      <figure>
        ${img('boniface-prabhu-honours.webp', 'Four photographs of Dr Boniface Prabhu: receiving the Padma Shri from former President Pranab Mukherjee, meeting former President Dr A. P. J. Abdul Kalam, shaking hands with Prime Minister Narendra Modi, and being greeted at an awards ceremony')}
        <figcaption>Receiving the Padma Shri from former President Pranab Mukherjee, and with former President Dr A. P. J. Abdul Kalam and Prime Minister Narendra Modi.</figcaption>
      </figure>
    </div>
    <div class="amb-honours__side">
      <figure>
        ${img('boniface-prabhu-speaking.webp', 'Dr Boniface Prabhu speaking into a microphone at a college event')}
        <figcaption>Speaking at a college event. He has campaigned for accessibility across India for more than two decades.</figcaption>
      </figure>
      <!-- Each label is wrapped in one <span>: the li is a flex row, so loose text and any inline
           tag beside it would become SEPARATE flex items and get squeezed to breaking point. -->
      <ul class="bio__facts">
        <li>${icon('medal')}<span>Padma Shri, Government of India</span></li>
        <li>${icon('trophy')}<span>World No. 1 wheelchair tennis player, 2006</span></li>
        <li>${icon('award')}<span>Gold, singles — 2007 Sydney Super Series</span></li>
        <li>${icon('award')}<span>Silver — 1999 Australian Open</span></li>
        <li>${icon('award')}<span>Two gold and one silver — 1996 World Wheelchair Games, UK</span></li>
        <li>${icon('users')}<span>Founder, Wheelchair Tennis Academy</span></li>
      </ul>
    </div>
  </div>
</section>
${/* Support for the expo. The photograph is 299x405 - small, and the only one
     supplied - so .amb-strip__pic--sm caps it at its own width rather than
     stretching it across the column. A larger original would let the cap go. */ ''}
<section class="sec" aria-labelledby="amb-support">
  <div class="wrap">
    <div class="sec-head"><div>
      <p class="kicker"><span>Support for the expo</span></p>
      <h2 id="amb-support">Backed at the highest level</h2>
    </div></div>
    <div class="amb-strip__in">
      <figure class="amb-strip__pic amb-strip__pic--sm">
        ${img('dk-shivakumar.jpg', 'Shri D. K. Shivakumar, Chief Minister of Karnataka, standing beside a seated representative of Abilities India Expo')}
      </figure>
      <div class="amb-strip__txt">
        <h3>Shri ${nt('D. K. Shivakumar')}</h3>
        <p class="lead">Chief Minister of Karnataka</p>
        <p>${nt(SITE.name)} has been welcomed by leaders across Karnataka, the state that hosts the 2nd Edition at ${SITE.event.venue.short}. That backing helps open doors for exhibitors, employers and the people the expo is built for.</p>
      </div>
    </div>
  </div>
</section>`,
  };

  for (const p of [exhibitors, visitors, about, accessibility, ambassadors]) { const i = pages.findIndex(x => x.path === p.path); if (i > -1) pages[i] = p; }
};
