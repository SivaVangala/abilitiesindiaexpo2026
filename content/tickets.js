/*
 * ONE Tickets99 parent event (site.tickets99.uniqueCode) with up to 15 ticket types.
 *
 * ⚠ DEVELOPMENT FIXTURES. These 15 participation categories are derived from the registration paths that
 * exist on the live site today (each `source` is the live page it came from). They are NOT the approved
 * Tickets99 ticket list. Replace names, prices and `ti` with the organiser's Tickets99 configuration
 * (tools/sync-tickets99.js can pull names/prices/availability from the public Tickets99 read endpoint).
 *
 * Field → Tickets99 mapping (see docs/03-architecture-and-tickets99.md):
 *   ti          → EncryptTicketDetailId (booking deep link ?ti=…&autoselect=1)   — from Tickets99 admin
 *   name        → TicketName           description → TicketDescription
 *   price       → Price (0 = free)     currency    → CurrencySign / CurrencyId
 *   soldOut     → SoldOut              saleEnds    → PromotionEndDate (sale window enforced by Tickets99)
 */
const CATEGORIES = [
  { id: 'visit', label: 'Visit the expo', tone: 't-teal', icon: 'ticket' },
  { id: 'business', label: 'Exhibit & business', tone: 't-ink', icon: 'store' },
  { id: 'work', label: 'Jobs & careers', tone: 't-purple', icon: 'briefcase' },
  { id: 'stage', label: 'Perform & showcase', tone: 't-red', icon: 'music' },
  { id: 'awards', label: 'Awards', tone: 't-purple', icon: 'award' },
];

const base = { fixture: true, priceType: 'tbc', price: null, currency: 'INR', ti: null, soldOut: false, schedule: null };

const TICKETS = [
  { ...base, id: 'T01', slug: 'visitor', category: 'visit', icon: 'ticket', image: 'elderly-services-6.jpg',
    name: 'Visitor Registration',
    /* Workshops are NOT in this list (organiser, 9 Nov 2026): the Workshops & Demonstrations category is
       paid, the same as the Seminars category, so visitor entry must not advertise it as free. This one
       string is what every visitor card on the site prints — it appeared on 15 pages before the change. */
    summary: 'Free entry to the expo halls, all fests and the evening cultural programs.',
    whoFor: ['Persons with disabilities and their families', 'Senior citizens and caregivers', 'Students, educators and volunteers', 'Professionals, NGOs and government officials'],
    highlights: ['Assistive Technology, Accessible Tourism, Medical Tourism and Shopping Fests', 'Cultural Fest every evening', 'Free on-site support: sign language, personal care, medical help', 'Seminars are not included — they need a VIP or Delegate pass', 'Workshops & Demonstrations are not included — that category is paid and registered separately'],
    eligibility: null, source: '/registration/' },
  { ...base, id: 'T02', slug: 'exhibitor', category: 'business', icon: 'store', image: 'Trade-Show.webp',
    name: 'Exhibitor Stall Booking',
    summary: 'Showcase products and services to visitors, buyers, distributors and partners from across India.',
    whoFor: ['Assistive technology and mobility manufacturers', 'Healthcare, rehabilitation and wellness providers', 'Accessible tourism and living solution providers', 'Startups, NGOs and institutions'],
    highlights: ['Face-to-face demonstrations to end users', 'Business Meets with buyers and distributors', 'Eligible MSEs may apply for the MSME stall grant'],
    eligibility: null, source: '/exhibitors/' },
  { ...base, id: 'T03', slug: 'assistive-tech-innovator', category: 'business', icon: 'cpu', image: 'assistive-tech.webp',
    name: 'Assistive Technology Fest — Startup & College Exhibit',
    summary: 'Startups and engineering colleges exhibit their inventions for persons with disabilities.',
    whoFor: ['Startups building assistive technology', 'Engineering colleges and student teams', 'Researchers and innovators'],
    highlights: ['Show prototypes to real users', 'Meet industry, investors and media', 'Eligible for the Assistive Technology Awards'],
    eligibility: null, source: '/assistive-technology-fest/' },
  { ...base, id: 'T04', slug: 'business-meet', category: 'business', icon: 'handshake', image: 'Trade-Show.webp',
    name: 'Business Meet',
    summary: 'Pre-arranged meetings between exhibitors and their clients, buyers and distributors.',
    whoFor: ['Dealers and distributors', 'Procurement and purchase managers', 'Hospitals, clinics and rehabilitation centres'],
    highlights: ['Meet exhibitors in a focused setting', 'Explore partnerships and supply deals'],
    eligibility: null, source: '/business-meets/' },
  { ...base, id: 'T05', slug: 'shopping-fest-seller', category: 'business', icon: 'shopping-bag', image: null,
    name: 'Shopping Fest — Maker Stall',
    summary: 'Sell products made by persons with disabilities: paintings, crafts, jewellery, garments and more.',
    whoFor: ['Individual makers with disabilities', 'NGOs and self-help groups', 'Startups in the disability sector'],
    highlights: ['Reach thousands of visitors directly', 'Flower making, pot painting, paper pens, paintings, jewellery and crafts'],
    eligibility: null, source: '/shopping-fest/' },
  { ...base, id: 'T06', slug: 'sponsor', category: 'business', icon: 'megaphone', image: null,
    name: 'Sponsor & Associate Enquiry',
    summary: 'Partner with the expo as a sponsor or associate organisation.',
    whoFor: ['Corporates and CSR teams', 'Foundations, NGOs and institutions', 'Government bodies'],
    highlights: ['Packages are shared on enquiry'],
    eligibility: null, source: '/contact/ (Become a Sponsor / Associate with Us)' },
  { ...base, id: 'T07', slug: 'job-seeker', category: 'work', icon: 'briefcase', image: 'job-fair.jpg',
    name: 'Job Fair — Job Seeker',
    summary: 'An opportunity for job seekers with disabilities to connect with prospective employers and explore employment opportunities at the expo.',
    whoFor: ['Job seekers with disabilities', 'Graduates, diploma holders and experienced professionals'],
    highlights: ['Meet employers who hire inclusively', 'Interviews at the venue'],
    /* Organiser's wording, 5 Nov 2026. Shown on the registration page before the Register button. */
    terms: ['Abilities India Expo 2026 provides a platform for interaction between job seekers and employers and does not guarantee employment or job placement.',
            'All recruitment decisions rest with the respective employers.'],
    eligibility: null, source: '/job-seekers-registration/' },
  { ...base, id: 'T08', slug: 'employer', category: 'work', icon: 'building-2', image: 'job-fair.jpg',
    name: 'Job Fair — Employer',
    summary: 'Take part in the Job Fair and meet skilled job seekers with disabilities.',
    whoFor: ['Companies and HR teams', 'Recruitment agencies', 'Government and PSU employers'],
    highlights: ['List your openings', 'Meet candidates face to face'],
    /* Organiser's wording, 5 Nov 2026. Shown on the registration page before the Register button. */
    terms: ['Abilities India Expo 2026 provides a platform for interaction between job seekers and employers and does not guarantee employment or job placement.',
            'All recruitment decisions rest with the respective employers.'],
    eligibility: null, source: '/employer-registration/' },
  { ...base, id: 'T09', slug: 'cultural-fest-performer', category: 'stage', icon: 'music', image: null,
    name: 'Cultural Fest — Performer',
    summary: 'Showcase your talent through dance, music, fashion show, comedy, magic shows and other cultural performances.',
    whoFor: ['Artists and teams with disabilities', 'Cultural organisations and institutions'],
    highlights: ['Stage', 'Lighting and sound system', 'MC (Master of Ceremonies)', 'An audience to enjoy and encourage your performance'],
    eligibility: null, source: '/cultural-fest/' },
  { ...base, id: 'T10', slug: 'short-film-entry', category: 'stage', icon: 'clapperboard', image: null,
    name: 'Short Film Fest — Film Entry',
    summary: 'Stories that inform, inspire and celebrate inclusion: short films of 5 to 15 minutes made by and for persons with disabilities.',
    whoFor: ['Filmmaking teams of up to 5 + 2 members, with and without disabilities'],
    highlights: ['Films of 5 to 15 minutes', 'Teams with and without disabilities are welcome', 'Topics: human rights of persons with disabilities, survival, mobility, accessibility, self-sufficiency', 'No abusive or exploitative content'],
    eligibility: 'Teams of up to 5 + 2 members, with and without disabilities. Films must be 5 to 15 minutes long.', source: '/short-film-fest/' },
  { ...base, id: 'T11', slug: 'matrimonial-meet', category: 'stage', icon: 'gem', image: 'ai-visitors.jpg',
    name: 'Matrimonial Meet',
    summary: 'An opportunity for men and women with disabilities to meet, interact, and explore the possibility of finding a suitable life partner.',
    whoFor: ['Persons with disabilities', 'Parents and family members registering on their behalf'],
    highlights: ['Profiles can be created by self or family'],
    /* Organiser's wording, 5 Nov 2026. Shown on the registration page before the Register button. */
    terms: ['Abilities India Expo 2026 provides a platform for introductions only and does not guarantee a suitable match or marriage.',
            'The choice of a life partner is entirely the responsibility of the participants.'],
    eligibility: null, source: '/matrimonial-meet/' },
  { ...base, id: 'T12', slug: 'seminar-delegate', category: 'visit', icon: 'presentation', image: null,
    name: 'Seminars — Delegate',
    summary: 'Informative seminars with VIP and Delegate passes: 9.30 am to 5.30 pm daily, with breakfast, buffet lunch and evening refreshments included.',
    whoFor: ['Families and caregivers', 'Professionals, educators and social workers'],
    highlights: ['Planning for special-needs children', 'Accessible home design', 'Home care for persons with disabilities, elderly people and people who are unwell', 'Emergency preparedness and rescue'],
    eligibility: null, source: '/seminars/' },
  { ...base, id: 'T13', slug: 'workshop', category: 'visit', icon: 'wrench', image: null,
    name: 'Workshops & Demonstrations',
    summary: 'Hands-on product and service demonstrations by exhibitors throughout the day.',
    whoFor: ['End users and families', 'Therapists and rehabilitation professionals'],
    highlights: ['Live demonstrations of equipment and services'],
    eligibility: null, source: '/workshops/' },
  { ...base, id: 'T14', slug: 'achievement-award', category: 'awards', icon: 'award', image: 'ai-awards.jpg',
    name: 'Achievement Award — Nomination',
    summary: 'Nominate persons with disabilities for their achievements. Winners are selected by a jury.',
    whoFor: ['Persons with disabilities (self-nomination)', 'Organisations nominating an achiever'],
    highlights: ['Self employed', 'Human-rights work for persons with disabilities', 'Role model', 'Lifetime achievement', 'Research or innovation', 'Accessible environment / equipment', 'Art, craft, literature, culture, sports and games'],
    eligibility: null, source: '/achievement-award/' },
  { ...base, id: 'T15', slug: 'assistive-technology-award', category: 'awards', icon: 'trophy', image: 'ai-awards.jpg',
    name: 'Assistive Technology Award — Entry',
    summary: 'Enter inventions that help persons with disabilities overcome limitations, in any disability category.',
    whoFor: ['Companies, startups and researchers', 'Colleges and individual inventors'],
    highlights: ['Best Assistive Technology Solution of the Year', 'Best New Assistive Technology Solution', 'Best Innovative Project', 'Solutions for safety, emergencies, memory, mental health, communication and comfort'],
    eligibility: null, source: '/assistive-technology-registration/' },
];

module.exports = { CATEGORIES, TICKETS };

/* Merge the Tickets99 snapshot (tools/sync-tickets99.js --write) over the fixtures, when present. */
const fs = require('fs');
const snapFile = require('path').join(__dirname, 'tickets99.snapshot.json');
if (fs.existsSync(snapFile)) {
  const snap = JSON.parse(fs.readFileSync(snapFile, 'utf8'));
  TICKETS.forEach(tk => {
    const s = snap.tickets[tk.slug];
    if (!s) return;
    Object.assign(tk, { fixture: false, name: s.name || tk.name, ti: s.ti, price: s.price, soldOut: s.soldOut,
      priceType: s.price === 0 ? 'free' : 'paid', summary: s.description ? s.description.replace(/<[^>]+>/g, '').slice(0, 220) : tk.summary });
  });
}

/* Hand-entered direct booking links (content/tickets99-links.js) win over the snapshot:
   they are what a person deliberately pasted in, so they are never silently replaced by a
   sync. A category listed there sends the visitor STRAIGHT to registration instead of to
   its own page first - the organiser's instruction of 10 Nov 2026 for Visitor. Categories
   with options to choose between are deliberately absent from that file; see its header. */
const { DIRECT_LINKS, buildUrl } = require('./tickets99-links.js');
TICKETS.forEach(tk => {
  const u = buildUrl(DIRECT_LINKS[tk.slug]);
  if (u) tk.bookUrl = u;      // used as given: may be a ?ti= or a ?ci= link
});
