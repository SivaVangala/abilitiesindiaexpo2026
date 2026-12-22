/* Shared helpers, layout and components for the static build. */
const fs = require('fs');
const path = require('path');
const SITE = require('../content/site');
const { CATEGORIES, TICKETS } = require('../content/tickets');
const { FEES, feeFrom } = require('../content/fees');
const EXPERIENCES = require('../content/experiences');
const { AD_LINKS } = require('../content/tickets99-links.js');
const LANGS = require('../i18n/languages');
const STRINGS = { en: require('../i18n/en.json') };

/* THE ADVERTISING HOLD-BACK IS GONE (owner, 17 Nov 2026). From 16 Nov the whole feature - the
   /advertising/ page, the Sponsorship drop-down that reaches it and the footer link - was built
   only when AIE_VENUE_ADS was set, so that one production deploy could carry the language work
   alone. The consequence was that every ordinary build silently removed it again: Build or F5 in
   Visual Studio runs `node builduild.js` with no variable set (see the GenerateStaticSite
   target in the csproj), so the drop-down kept "disappearing" minutes after it was made.
   That deploy has happened, so the flag is removed rather than left as a trap. Advertising is
   now an ordinary part of the site and every build has it. If a future deploy needs to leave
   something out, that is a decision for the deploy, not a hidden default in the build. */

const ROOT = path.join(__dirname, '..');
// cache-busting: new id every build so browsers always load the latest CSS/JS
const BUILD_ID = Date.now().toString(36);

/* ---------- Where pictures and video are served from ----------
   They live in the shared S3 bucket abilities-india-expo, the same copies
   Version A uses. SITE.mediaBase holds the base URL; AIE_MEDIA_BASE overrides
   it for a one-off build (empty puts everything back on local /assets paths).

   The bucket files pictures under subject folders, so there is no single prefix
   to swap: content/s3-media-map.json gives the folder for each file name, and
   is generated FROM the bucket by tools/refresh-media-map.js. The video and the
   partner marks follow fixed rules instead.

   Every media URL in the built site goes through mediaUrl(). Add a new one and
   send it through here too.

   WARNING: the host's Content-Security-Policy must name this origin in img-src
   and media-src, or the browser refuses every picture on the site while the
   URLs themselves look perfectly fine. See Site:MediaOrigin in
   host/AbilitiesIndiaExpo.Web/appsettings.json. */
const MEDIA_BASE = (process.env.AIE_MEDIA_BASE !== undefined
  ? process.env.AIE_MEDIA_BASE
  : (SITE.mediaBase || '')).replace(/\/+$/, '');
const MEDIA_MAP = require('../content/s3-media-map.json');
/* Filled in when a picture is not in the bucket; build.js reports it at the end. */
const MEDIA_UNMAPPED = new Set();

function mediaUrl(p) {
  if (!MEDIA_BASE) return p;
  const s = String(p);
  let m;
  if ((m = s.match(/^\/assets\/img\/r\/(.+)$/))) return `${MEDIA_BASE}/responsive-sizes/${m[1]}`;
  if ((m = s.match(/^\/assets\/img\/partners\/(.+)$/))) return `${MEDIA_BASE}/logos/partners/${m[1]}`;
  if ((m = s.match(/^\/assets\/media\/(.+)$/))) return `${MEDIA_BASE}/video/${m[1]}`;
  if ((m = s.match(/^\/assets\/img\/([^/]+)$/))) {
    const folder = MEDIA_MAP[m[1]];
    if (folder) return `${MEDIA_BASE}/${folder}/${m[1]}`;
    /* Not in the bucket. Staying on the local path is deliberate: the picture
       is still served from the site's own files rather than 404ing, and the
       build says so loudly at the end. */
    MEDIA_UNMAPPED.add(m[1]);
    return s;
  }
  return s;
}
/* For tags that need an absolute URL whatever happens (og:image, JSON-LD). */
function mediaUrlAbs(p) {
  return MEDIA_BASE ? mediaUrl(p) : SITE.baseUrl + p;
}

/* ---------- primitives ---------- */
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/* Icons: Lucide (ISC licence) rendered to inline SVG at build time — no icon JavaScript ships to the browser. */
const LUCIDE = require('./vendor/lucide.min.js');
const pascal = (n) => n.replace(/(^|-)([a-z0-9])/g, (m, a, c) => c.toUpperCase());
const attrs = (o) => Object.entries(o).map(([k, v]) => `${k}="${v}"`).join(' ');
function icon(name, cls = '') {
  if (name === 'universal-access') return `<svg class="lucide lucide-universal-access${cls ? ' ' + cls : ''}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="6.6" r="1.4" fill="currentColor" stroke="none"/><path d="M6.5 9.2 12 10.2l5.5-1"/><path d="M12 10.2v3.6"/><path d="m9.4 18.2 2.6-4.4 2.6 4.4"/></svg>`;
  const node = LUCIDE[pascal(name)];
  if (!node) throw new Error('Unknown icon: ' + name);
  const kids = node[2].map(([tag, a]) => `<${tag} ${attrs(a)}/>`).join('');
  return `<svg class="lucide lucide-${name}${cls ? ' ' + cls : ''}" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${kids}</svg>`;
}
const t = (key, lang = 'en') => (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
const tel = SITE.contact.phone.replace(/\s/g, '');
const flag = () => ''; // review notes are kept in docs, never shown on pages
const nt = (s) => `<span translate="no">${s}</span>`; // proper names: never machine-translate

/* Intrinsic image size (PNG / JPEG / WebP) so every <img> gets width/height — prevents layout shift. */
const sizeCache = {};
function imgSize(file) {
  if (sizeCache[file]) return sizeCache[file];
  const b = fs.readFileSync(path.join(ROOT, 'assets', 'img', file));
  let w = 0, h = 0;
  if (b[0] === 0x89) { w = b.readUInt32BE(16); h = b.readUInt32BE(20); }
  else if (b[0] === 0xff) {
    let i = 2;
    while (i < b.length) { const m = b[i + 1], len = b.readUInt16BE(i + 2); if (m >= 0xc0 && m <= 0xc3) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; } i += 2 + len; }
  } else if (b.toString('ascii', 8, 12) === 'WEBP') {
    const k = b.toString('ascii', 12, 16);
    if (k === 'VP8X') { w = 1 + b.readUIntLE(24, 3); h = 1 + b.readUIntLE(27, 3); }
    else if (k === 'VP8 ') { w = b.readUInt16LE(26) & 0x3fff; h = b.readUInt16LE(28) & 0x3fff; }
    else if (k === 'VP8L') { const v = b.readUInt32LE(21); w = (v & 0x3fff) + 1; h = ((v >> 14) & 0x3fff) + 1; }
  }
  return (sizeCache[file] = { w, h });
}
function img(file, alt, { cls = '', eager = false, sizes = '' } = {}) {
  const { w, h } = imgSize(file);
  return `<img src="${mediaUrl(`/assets/img/${file}`)}" alt="${esc(alt)}" width="${w}" height="${h}"${cls ? ` class="${cls}"` : ''}${eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}${sizes ? ` sizes="${sizes}"` : ''}>`;
}

/* ---------- Tickets99 handoff ---------- */
const T99 = SITE.tickets99;
const catOf = (id) => CATEGORIES.find(c => c.id === id);
const ticketBySlug = (s) => TICKETS.find(x => x.slug === s);
/* A whole URL from content/tickets99-links.js wins and is used exactly as pasted: the
   organiser's links come in two forms - ?ti= for one specific ticket and ?ci= for a
   category the buyer picks within - and rebuilding one from a token would silently turn
   a category link into a ticket link. `ti` stays supported for the Tickets99 snapshot. */
function bookingUrl(tk) {
  if (tk.bookUrl) return tk.bookUrl;
  if (!T99.buyBase || !tk.ti) return null;
  return `${T99.buyBase}?ti=${encodeURIComponent(tk.ti)}&autoselect=1`;
}
/* ---------- registration paused ----------
   While SITE.event.registrationPaused is true, nothing on the site may start a registration.
   Every way in runs through one of four places - registerAction (ticket cards and the Register
   panel), bookBtn (hero and CTA-band buttons), the fee block's own links, and the header - so
   the gate lives in those four and nowhere else. Each returns regSoon() instead of its button.

   It is a <p>, not a disabled <a>: a link that goes nowhere is a trap for a keyboard and for a
   screen reader alike, and a visitor who cannot see the page has no way to tell a dead button
   from a live one. A sentence states the fact instead. The inline flag is for the places that
   sit inside a row of buttons, where it is set small and quiet rather than as a block. */
const regPaused = () => !!SITE.event.registrationPaused;
function regSoon({ inline = false } = {}) {
  return `<p class="status status--soon regsoon${inline ? ' regsoon--inline' : ''}">${icon('calendar-clock')}<span>${esc(SITE.event.regNote)}</span></p>`;
}

function registerAction(tk, { big = false } = {}) {
  if (regPaused()) return regSoon({ inline: !big });
  const url = bookingUrl(tk);
  const cls = `btn btn--red${big ? '' : ' btn--sm'}`;
  if (tk.soldOut) return `<span class="status status--closed">${icon('circle-slash')} Sold out</span>`;
  /* "Choose and register" is for the categories where the visitor really does pick something on our
     side - the seminar passes, and the Cultural Fest's four performance options, which stay a choice
     now they are free. "Register free" is only for a free category with ONE thing to register for:
     the Matrimonial Meet, which lands here because the organiser wants its page opened first.
     A free category with a choice still shows its green Free badge beside this button, so dropping
     the word "free" from the label costs the reader nothing. */
  if (!url && feeHasBooking(tk.slug)) {
    const f = FEES[tk.slug];
    const label = f && f.free && f.url ? 'Register free' : 'Choose and register';
    return `<a class="${cls}" href="/programs/${tk.slug}/#fees">${label} ${icon('arrow-right')}</a>`;
  }
  if (!url) return `<a class="${cls}" href="/programs/${tk.slug}/#register" aria-describedby="st-${tk.slug}">Registration opening soon ${icon('arrow-right')}</a><span class="sr-only" id="st-${tk.slug}">Online registration for ${esc(tk.name)} is not open yet. See how to register your interest.</span>`;
  if (T99.mode === 'embed') return `<a class="${cls}" href="/register/?t=${tk.slug}">Register — ${esc(tk.name)} ${icon('arrow-right')}</a>`;
  /* FEES is the authority on what is free, not the fixture's priceType: the 15 categories still
     carry priceType 'tbc' from the fixture defaults, while content/fees.js records Visitor, Job
     Seeker and Employer as free and is what every other "Free" on the site is printed from.
     Without this the one-click Visitor button read "Register" where the page beside it said the
     entry costs nothing. */
  const free = tk.priceType === 'free' || tk.price === 0 || !!(FEES[tk.slug] && FEES[tk.slug].free);
  return `<a class="${cls}" href="${esc(url)}" rel="noopener">${free ? 'Register free' : 'Register'} <span class="sr-only">for ${esc(tk.name)} (opens the registration site)</span>${icon('external-link')}</a>`;
}

/* ---------- participation fees ----------
   The organiser's fee list, rendered where the visitor meets the Register button. Everything is
   printed as they gave it: a row with no stated GST shows "+ GST as applicable" and its bare
   figure, never a total this build computed. See content/fees.js. */
const inr = (n) => '\u20b9' + Number(n).toLocaleString('en-IN');

/* SHOW_FEE_AMOUNTS \u2014 organiser's instruction, 9 Nov 2026: no ticket price is published anywhere on
   the site. Every rupee amount that came from content/fees.js is suppressed here rather than deleted
   from the data, so the rates stay on file and one flag brings them all back when the organiser
   confirms them.

   What is still shown, deliberately:
     \u00b7 "Free" \u2014 kept everywhere it applies (Visitor, Job Seeker, Employer). It is not a price, and for
       this audience "free entry" is information people need before they travel.
     \u00b7 Pass names, categories, durations and the "what this includes" lists \u2014 a visitor can still see
       that a VIP Pass differs from a Delegate Pass, and what each one covers.
     \u00b7 Paid categories get NO price badge and NO "Price" row at all (organiser, 10 Nov 2026 \u2014 the
       placeholder "Price shown at registration" was removed as unnecessary). Where the price used to
       sit there is now simply nothing; the fee still appears on the registration form itself.
   What is NOT touched: the MSME scheme's own terms on /msme-stall-grant/ (Rs.25,000 contingency cap,
   Rs 12/km freight) and the annual-income bands in the matrimonial form. Neither is a ticket price. */
const SHOW_FEE_AMOUNTS = false;

/* A booking link for ONE fee row or pass option. `ti` is the opaque per-option token the
   organiser copies out of the registration system; it cannot be derived here. */
/* Takes a fee row (or a bare ti token). A row's `url` is a whole link the organiser
   supplied and is used verbatim - see bookingUrl above for why it is not rebuilt. */
function feeBookUrl(r) {
  if (r && typeof r === 'object') {
    if (r.url) return r.url;
    if (!T99.buyBase || !r.ti) return null;
    return `${T99.buyBase}?ti=${encodeURIComponent(r.ti)}`;
  }
  if (!T99.buyBase || !r) return null;
  return `${T99.buyBase}?ti=${encodeURIComponent(r)}`;
}
/* Does any option under this ticket have a booking link yet? */
function feeHasBooking(slug) {
  const f = FEES[slug];
  if (!f) return false;
  /* f.url = a category whose page carries ONE booking button, free or not. Only the Matrimonial
     Meet does this (free from 30 Nov 2026, organiser's page-then-button request unchanged).
     Note this is NOT inside an `if (f.free)`: a free category with SEVERAL options - the Cultural
     Fest, free from 1 Dec 2026 - keeps its rows and falls through to the row check at the bottom
     just as it did when it was paid. Returning early on `free` would have told every Cultural Fest
     card "Registration opening soon" while four working Register buttons sat on the page. */
  if (f.url) return true;
  if (f.chooser && f.chooser.links && Object.keys(f.chooser.links).length) return true;
  if (f.chooser && f.chooser.ti && Object.keys(f.chooser.ti).length) return true;
  /* g.url = the whole pass type is bookable with one button (seminar passes); r.url / r.ti = an
     individual option is (Cultural Fest, Matrimonial). Either means the page can take a booking,
     so the card's button reads "Choose and register" instead of "Registration opening soon". */
  return (f.groups || []).some(g => g.url || (g.rows || []).some(r => r.url || r.ti));
}

function feeRow(r) {
  const stated = r.total != null;
  /* Amounts only when the row HAS amounts. A free category's rows carry a name and a booking link
     and no figures at all (Cultural Fest, 1 Dec 2026), so an unguarded inr(undefined) would print
     "₹NaN" across four rows the day SHOW_FEE_AMOUNTS is flipped back on. */
  const amounts = SHOW_FEE_AMOUNTS && r.base != null;
  return `<li>
    <span class="fees__what">${esc(r.what)}</span>
    ${amounts ? `<span class="fees__calc">${stated ? `<span class="fees__base">${inr(r.base)}</span><span class="fees__gst">+ 18% GST</span>` : '<span class="fees__gst">+ GST as applicable</span>'}</span>
    <b class="fees__total">${inr(stated ? r.total : r.base)}</b>` : ''}
    ${(() => { const u = regPaused() ? null : feeBookUrl(r); return u ? `<a class=\"fees__book\" href=\"${esc(u)}\" rel=\"noopener\">Register<span class=\"sr-only\"> for ${esc(r.what)} (opens the registration site)</span>${icon('external-link')}</a>` : ''; })()}
  </li>`;
}

/* headingLevel = the level of the block's own heading; group names sit one below it. */
function feeBlock(slug, { headingLevel = 2, id = 'fees' } = {}) {
  const f = FEES[slug];
  if (!f) return '';
  const H = 'h' + headingLevel, Hg = 'h' + (headingLevel + 1);
  if (f.free) {
    /* THREE SHAPES OF FREE, because "free" says nothing about how many things there are to
       register for:
         no link at all  - Visitor, Job Seeker, Business Meet. Their links are in
                           content/tickets99-links.js and register straight through from the card,
                           so this block is the free line and nothing else, as it always was.
         f.url           - ONE button on the page. The Matrimonial Meet, which the organiser asked
                           to keep page-then-button.
         f.groups rows   - SEVERAL options, each with its own link: the Cultural Fest's Music, Music
                           group, Group dance and Fashion Show, free from 1 Dec 2026. The rows are
                           kept because they are the only place a performer learns which entry
                           categories exist and the only way to reach the right one - four separate
                           booking links cannot collapse into one button. With no amounts to show
                           (see feeRow) each row is now a name and a Register button.
       The amounts note that closes the paid block is deliberately NOT repeated here: "the fee for
       each option is shown on the registration form" is false when there is no fee. */
    const optionRows = (f.groups || []).some(g => (g.rows || []).some(r => r.url || r.ti));
    return `<div class="fees fees--free" id="${id}">
  <${H} class="fees__h">${esc(f.heading)}</${H}>
  <p class="fees__freeline">${icon('circle-check')}<span><b>Free</b> ${esc(f.freeNote)}</span></p>
  ${f.intro ? `<p class="fees__intro">${esc(f.intro)}</p>` : ''}
  ${f.url && !regPaused() ? `<p class="fees__grpgo"><a class="btn btn--red" href="${esc(f.url)}" rel="noopener">${esc(f.bookLabel || 'Register free')}<span class="sr-only"> (opens the registration site)</span>${icon('external-link')}</a></p>` : ''}
  ${optionRows ? f.groups.map(g => `<div class="fees__grp${g.tone ? ' ' + g.tone : ''}${f.groups.length === 1 ? ' fees__grp--solo' : ''}">
    ${g.name ? `<${Hg} class="fees__name">${g.icon ? icon(g.icon) : ''}${esc(g.name)}</${Hg}>` : ''}
    <ul class="fees__list">${g.rows.map(feeRow).join('')}</ul>
  </div>`).join('') : ''}
</div>`;
  }
  /* With amounts withheld, a block whose only row restates the category name (the two award entries,
     the Matrimonial Meet, the Short Film entry) would print a list of one item carrying no
     information, so the list is dropped and the heading, intro and note carry the section. A block
     with several rows keeps its list: the Cultural Fest's "Music / Music group / Group dance" tells a
     performer which entry categories exist, with or without a figure beside them. */
  const rowCount = f.groups.reduce((n, g) => n + (g.rows || []).length, 0);
  /* ...unless a row carries a booking link. The Register button lives on the row, so dropping a
     single-row list would hide the only way to register - which is exactly what happened to the
     Matrimonial Meet when its link arrived (10 Nov 2026): the page said "Choose and register" and
     then offered nothing to choose. A row with a link is never information-free. */
  const hasLink = f.groups.some(g => (g.rows || []).some(r => r.url || r.ti));
  const showRows = SHOW_FEE_AMOUNTS || rowCount > 1 || hasLink;
  /* A GROUP-level link (g.url) books the whole pass type in one button, because the booking page
     itself lists the options inside it. Used by the seminar passes since the stepped chooser was
     removed on 10 Nov 2026: the buyer should pick their category and duration once, on the page
     that takes the payment, not here and then again there. With a group button the individual
     rows are only a price list, so with amounts withheld they are dropped as uninformative. */
  const groups = f.groups.map(g => `<div class="fees__grp${g.tone ? ' ' + g.tone : ''}${f.groups.length === 1 ? ' fees__grp--solo' : ''}">
    ${g.name ? `<${Hg} class="fees__name">${g.icon ? icon(g.icon) : ''}${esc(g.name)}</${Hg}>` : ''}
    ${showRows && !(g.url && !SHOW_FEE_AMOUNTS) ? `<ul class="fees__list">${g.rows.map(feeRow).join('')}</ul>` : ''}
    ${g.includes ? `<p class="fees__inc-h">${esc(g.includesTitle || 'Included')}</p><ul class="fees__inc">${g.includes.map(x => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>` : ''}
    ${g.url && !regPaused() ? `<p class="fees__grpgo"><a class="btn btn--red" href="${esc(g.url)}" rel="noopener">${g.name ? `Register for the ${esc(g.name)}` : 'Register'} ${icon('external-link')}</a></p>` : ''}
  </div>`).join('');
  return `<div class="fees" id="${id}">
  <${H} class="fees__h">${esc(f.heading)}</${H}>
  ${f.intro ? `<p class="fees__intro">${esc(f.intro)}</p>` : ''}
  ${groups}
  <p class="fees__note">${icon('info')}<span>${SHOW_FEE_AMOUNTS
    ? 'All amounts are in Indian rupees and are the fees given by the organiser. The amount payable is confirmed on the registration form before you pay.'
    : 'The fee for each option is shown on the registration form, and is confirmed before you pay.'}</span></p>
</aside>`;
}

/* Conditions the organiser wants read before someone registers. Rendered as a bordered note
   rather than body copy so it is not skimmed past. */
function termsBlock(tk, { headingLevel = 2 } = {}) {
  if (!tk.terms || !tk.terms.length) return '';
  const H = 'h' + headingLevel;
  return `<div class="terms">
  <${H} class="terms__h">${icon('scale')}<span>Terms and conditions</span></${H}>
  <ul class="terms__list">${tk.terms.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
</div>`;
}

/* The stepped pass selection. Steps are rendered open; site.js hides the ones that do not apply,
   so a visitor without JavaScript still sees every option and every price. */
function passChooser(slug) {
  const f = FEES[slug];
  if (!f || !f.chooser) return '';
  const c = f.chooser;
  const opt = (name, value, label, note) => `<label class="popt">
      <input type="radio" name="${name}" value="${value}">
      <span class="popt__body"><b class="popt__t">${esc(label)}</b>${note ? `<span class="popt__note">${esc(note)}</span>` : ''}</span>
    </label>`;
  const rates = (g) => `<div class="pchoose__rates" data-group="${g}">
      <p class="pchoose__gl">${esc(c.groupLabel[g])}</p>
      ${c.durations.map(d => {
        const r = c.rates[g][d.id];
        return `<label class="popt popt--rate">
          <input type="radio" name="pdur" value="${g}-${d.id}"${SHOW_FEE_AMOUNTS ? ` data-total="${inr(r[2])}"` : ''} data-label="${esc(c.groupLabel[g] + ' — ' + d.label)}"${(() => { const k = g + '-' + d.id; const u = (c.links && c.links[k]) || feeBookUrl(c.ti && c.ti[k]); return u ? ` data-book=\"${esc(u)}\"` : ''; })()}>
          <span class="popt__body">
            <b class="popt__t">${esc(d.label)}</b>
            ${SHOW_FEE_AMOUNTS ? `<span class="popt__calc">${inr(r[0])} + ${inr(r[1])} GST</span>
            <b class="popt__total">${inr(r[2])}</b>` : ''}
          </span>
        </label>`;
      }).join('')}
    </div>`;
  return `<form class="pchoose" id="fees" data-pass-chooser aria-labelledby="pc-h">
  <h2 id="pc-h" class="pchoose__h">${esc(c.title)}</h2>
  <p class="pchoose__intro">${esc(c.intro)}</p>
  <fieldset class="pchoose__step" data-step="type">
    <legend><span class="pchoose__n">1</span>Select your pass type</legend>
    <div class="pchoose__opts">${c.types.map(t => opt('ptype', t.id, t.label, t.note)).join('')}</div>
  </fieldset>
  <fieldset class="pchoose__step" data-step="cat">
    <legend><span class="pchoose__n">2</span>Select your category</legend>
    <div class="pchoose__opts">${c.cats.map(x => opt('pcat', x.id, x.label, '')).join('')}</div>
  </fieldset>
  <fieldset class="pchoose__step" data-step="dur">
    <legend><span class="pchoose__n">3</span>Select the duration</legend>
    ${['vip', ...c.cats.map(x => x.id)].map(rates).join('')}
  </fieldset>
  <p class="pchoose__total" data-pass-total role="status">Select a pass type to begin.</p>
  ${regPaused() ? regSoon() : `<a class="btn btn--red pchoose__go" href="#register" data-pass-continue aria-disabled="true">Continue to Registration ${icon('arrow-right')}</a>`}
  <p class="pchoose__note">${icon('info')}<span>${SHOW_FEE_AMOUNTS
    ? 'All amounts include 18% GST as shown. The amount payable is confirmed on the registration form before you pay.'
    : 'The fee for the pass you choose is shown on the registration form, and is confirmed before you pay.'}</span></p>
</form>`;
}

/* Short form for badges and the Register panel. */
function feeBadgeText(slug) {
  const f = FEES[slug];
  if (f && f.free) return 'Free';
  if (!SHOW_FEE_AMOUNTS) return null;   // paid categories get no badge at all (see priceBadge)
  const fr = feeFrom(slug);
  if (!fr) return null;
  return (fr.exact ? '' : 'From ') + inr(fr.min);
}

function priceBadge(tk) {
  const fee = feeBadgeText(tk.slug);
  if (fee === 'Free') return `<span class="badge badge--free">${icon('circle-check')} Free</span>`;
  if (fee) return `<span class="badge badge--paid">${icon('indian-rupee')} ${fee}</span>`;
  if (tk.priceType === 'free' || tk.price === 0) return `<span class="badge badge--free">${icon('circle-check')} Free</span>`;
  if (SHOW_FEE_AMOUNTS && tk.priceType === 'paid' && tk.price != null) return `<span class="badge badge--paid">${icon('indian-rupee')} Paid · ₹${Number(tk.price).toLocaleString('en-IN')}</span>`;
  /* Nothing at all for a paid category (organiser, 10 Nov 2026). The "Price shown at registration"
     badge that used to stand here appeared 79 times across 16 pages and said nothing a visitor could
     act on - every registration form shows its own fee before payment, so the badge was a label for
     the absence of a price. "Free" still shows, because that IS information. Callers must treat ''
     as "there is no price line here" and leave the row out rather than render an empty cell. */
  return '';
}

/* ---------- components ---------- */
/* price:false drops the amount from the card — used on programme pages, where the organiser
   wants no rates shown until the visitor reaches the registration page. */
function ticketCard(tk, headingLevel = 3, { price = true } = {}) {
  const c = catOf(tk.category);
  const H = `h${headingLevel}`;
  return `<article class="tcard ${c.tone}" data-cat="${tk.category}" data-search="${esc((tk.name + ' ' + tk.summary + ' ' + tk.whoFor.join(' ') + ' ' + c.label).toLowerCase())}">
  <div class="tcard__top">${icon(tk.icon, 'tcard__ic')}<span class="tcard__cat">${c.label}</span></div>
  <${H} class="tcard__title"><a href="/programs/${tk.slug}/">${esc(tk.name)}</a></${H}>
  <p>${esc(tk.summary)}</p>
  <div class="tcard__meta">${price ? priceBadge(tk) : ''}<span class="badge">${icon('calendar-days')} ${SITE.event.datesLabel}</span></div>
  <div class="tcard__actions">${registerAction(tk)}<a class="more" href="/programs/${tk.slug}/">Details<span class="sr-only"> about ${esc(tk.name)}</span></a></div>
</article>`;
}

function crumbs(list) {
  return `<nav class="crumbs" aria-label="Breadcrumb"><ol>${list.map(([l, h], i) => i === list.length - 1 ? `<li aria-current="page">${esc(l)}</li>` : `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ol></nav>`;
}

const PHERO_ART = `<svg class="phero__art" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
  <circle cx="200" cy="70" r="58" fill="var(--purple)"/>
  <path d="M52 168 Q200 420 348 168" fill="none" stroke="var(--teal)" stroke-width="46" stroke-linecap="round"/>
  <path d="M400 400 L400 270 A130 130 0 0 0 270 400 Z" fill="var(--red)"/>
</svg>`;

function pageHero({ kicker, title, lead, trail, extra = '' }) {
  return `<section class="phero"><!--PHERO_PIC-->
  ${PHERO_ART}
  <div class="wrap">
    ${crumbs(trail)}
    ${kicker ? `<p class="kicker"><span>${kicker}</span></p>` : ''}
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${extra}
    ${listenBtn()}
  </div>
</section>`;
}
const listenBtn = () => `<div class="listen-ctl" data-speech hidden>
  <button class="listen" type="button" data-speak="main" aria-pressed="false"><span class="ring">${icon('volume-2')}</span><span class="speak-label">Listen to this page</span></button>
  <button class="icon-btn speech-pause" type="button" data-speak-pause hidden>${icon('pause')}<span class="speak-pause-label">Pause</span></button>
</div>`;

function faqList(groups, headingLevel = 2) {
  const H = `h${headingLevel}`;
  return groups.map(g => `<${H} class="faq__group">${esc(g.group)}</${H}>
<div class="faq">${g.items.map(it => `
  <details>
    <summary>${esc(it.q)}${icon('plus', 'faq__ic')}</summary>
    <div class="faq__a"><p>${esc(it.a)}${it.verify ? ' ' + flag('Organiser to confirm') : ''}</p>${it.link ? `<p><a href="${it.link[1]}">${esc(it.link[0])}</a></p>` : ''}</div>
  </details>`).join('')}
</div>`).join('\n');
}

/* ---------- one click to the booking page ----------
   ADDED 17 Nov 2026, organiser: "when I click on the visitor, it was redirected to visitor page,
   then registration ... this is the delay process". They were right, and it was not only Visitor.
   The big Register button in a page hero and the one in the band at the foot of the page both
   pointed at /programs/<slug>/ - a page on THIS site - even for the twelve categories that have a
   direct booking link on file. So the visitor pressed Register, landed on another of our pages,
   and had to find and press Register again there. Thirty buttons behaved that way, across 20 pages.

   bookBtn returns the booking link when the category has one, and keeps the page hop only where
   the visitor genuinely has to choose something on our side first - the pass chooser on Seminars,
   the options on Cultural Fest, and Matrimonial Meet, which the organiser asked to keep
   page-then-button. Those three need no special case: they are deliberately absent from
   content/tickets99-links.js, so they have no bookingUrl and fall through to the page.

   The LABEL stays the caller's. The pages say "Enter your film", "Book a stall", "Register to
   visit", "Register as a performer" - the organiser's words, carrying the meaning of the button -
   so this helper never rewrites them. It decides only where the button goes, and adds the off-site
   affordances the ticket cards have always had and these buttons could not have while they pointed
   inward: the external-link icon, rel=noopener, and the screen-reader note naming which
   registration it opens. */
function bookBtn(tk, label, cls = 'btn btn--red') {
  if (regPaused()) return regSoon();
  if (!tk) return `<a class="${cls}" href="/programs/">${label} ${icon('arrow-right')}</a>`;
  if (tk.soldOut) return `<span class="status status--closed">${icon('circle-slash')} Sold out</span>`;
  const url = bookingUrl(tk);
  if (url) return `<a class="${cls}" href="${esc(url)}" rel="noopener">${label}<span class="sr-only"> for ${esc(tk.name)} (opens the registration site)</span>${icon('external-link')}</a>`;
  const hash = feeHasBooking(tk.slug) ? '#fees' : '';
  return `<a class="${cls}" href="/programs/${tk.slug}/${hash}">${label} ${icon('arrow-right')}</a>`;
}

function ctaBand(title, text, href, label, btn) {
  /* btn: a ready-made button (see bookBtn) used in place of href/label, so a band can send the
     visitor straight to the booking site with the off-site affordances that needs. */
  const a = btn || `<a class="btn" href="${href}">${label} ${icon('arrow-right')}</a>`;
  return `<section class="sec sec--tight"><div class="wrap"><div class="cta-band"><div><h2>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>${a}</div></div></section>`;
}

/* ---------- navigation (new IA) ---------- */
// Menu = live-site menu + the pages the master prompt adds (Programs & Registration, Sponsors, Accessibility, FAQs)
const NAV = [
  { label: 'Abilities India Expo 2nd Edition', id: 'mega-expo', mega: true },
  { label: 'Programs & Registration', href: '/programs/' },
  /* Elderly Services moved into the Expo dropdown with its eleven sibling experiences — it was the
     only one of the twelve missing from that list. Adding Ambassadors here made the row overflow and
     collide with the Register button between 1141px and 1259px; this frees the space without
     shrinking any label below the 16px floor, and the page is still one click away. */
  { label: 'Exhibitors', href: '/exhibitors/' },
  /* ADVERTISING LIVES IN HERE, and this is why (organiser, 16 Nov 2026: put Advertisement beside
     Sponsorship in the bar). It will not go in the bar. The header row is capped at 1560px by the
     page layout and does not grow on a wider monitor; the logo takes 120 and Register 113, which
     leaves a 1275px strip. The nine items already use 1239 of it. "Advertisement" needs 137,
     "Advertising" 110, and even "Ads" needs 46 - all more than the 36px spare, and at 1520px,
     where the bar hands over to the menu button, the spare is 16. Measured 16 Nov 2026. Forced
     in, the row runs into the Register button on a big screen and collapses to the menu button
     on every 1366, 1440 and 1536px laptop - losing nine items to gain one.
     As a drop-down it costs only the chevron, about 20px, which was paid for by taking 1px off
     the padding of each item in assets/css/site.css.

     TWO ENTRIES, ONE PER PAGE (organiser, 16 Nov 2026). It briefly carried a third, an anchor
     to the Special Sponsorships heading on the sponsorship page, and that was one too many: a
     menu of pages should list pages, not headings inside them.

     Both entries are pages, and both are always built. */
  { label: 'Sponsorship', id: 'menu-spons',
    items: [['Sponsorship', '/sponsorship/'], ['Advertisement', '/advertising/']] },
  { label: 'Visitors', href: '/visitors/' },
  { label: 'Accessibility', href: '/accessibility/' },
  /* NINE top-level items now, Sponsorship included (organiser, 16 Nov 2026), and Ambassadors
     stays in the bar by the organiser's decision. Nine will not fit between 1141px and ~1400px
     at the old sizes, so the width is taken off the SIDES in assets/css/site.css instead - the
     header gutter, the logo, the mega-menu label and the Register button all shrink in that
     band. Nothing is dropped from the bar. THE BAR IS FULL: there is no room for a tenth item at
     any screen width, nor for a longer label on any existing one - see the measurements above
     Sponsorship. Anything new goes in a drop-down, or something already there has to get shorter.
     Re-check 1150px and 1520px after any change here. */
  { label: 'About Us', id: 'menu-about', items: [['About Us', '/about/'], ['FAQs', '/faq/']] },
  { label: 'Ambassadors', href: '/ambassadors/' },
  { label: 'Contact', href: '/contact/' },
];

function header(current) {
  const isCur = (h) => current === h || (h !== '/' && current.startsWith(h));
  const groups = {};
  EXPERIENCES.forEach(e => (groups[e.group] = groups[e.group] || []).push(e));
  const dots = { Fests: 'var(--red)', Stage: 'var(--red)', Opportunities: 'var(--purple)', Learn: 'var(--teal)', Care: 'var(--teal)' };
  // Dropdown in the Version A style: intro on the left, one clean list of all items with small icons
  const EDITION = [
    ['KTPO International Exhibition', '/venue/', 'map-pin'], ['Shopping Fest', '/expo/shopping-fest/', 'shopping-bag'], ['Accessible Tourism Fest', '/expo/accessible-tourism-fest/', 'plane'],
    ['Assistive Technology Fest', '/expo/assistive-technology-fest/', 'cpu'], ['Job Fair', '/expo/job-fair/', 'briefcase'], ['Seminars', '/expo/seminars/', 'presentation'],
    ['Workshops', '/expo/workshops/', 'wrench'], ['Medical Tourism Fest', '/expo/medical-tourism-fest/', 'stethoscope'], ['Cultural Fest', '/expo/cultural-fest/', 'music'],
    ['Short Film Fest', '/expo/short-film-fest/', 'clapperboard'], ['Matrimonial Meet', '/expo/matrimonial-meet/', 'heart'], ['Gallery', '/gallery/', 'image'],
    ['Business Meets', '/expo/business-meets/', 'handshake'], ['Media Coverage', '/media/', 'newspaper'], ['Services', '/expo/services/', 'hand-helping'],
    ['Awards', '/expo/awards/', 'award'], ['Elderly Services', '/expo/elderly-services/', 'heart-handshake'],
    ['Fashion Show', '/expo/fashion-show/', 'shirt'],
  ];
  if (SITE.msmeGrantActive) EDITION.push(['MSME Stall Grant', '/msme-stall-grant/', 'badge-indian-rupee']);
  const mega = `<div class="mega" id="mega-expo" hidden><div class="wrap mega__grid">
      <div class="mega__intro"><b>Abilities India Expo 2027</b><p>${SITE.event.datesLabel} · ${SITE.event.venue.short}. Both B2B and B2C.</p><a class="btn btn--sm" href="/expo/">See all programs ${icon('arrow-right')}</a></div>
      <ul class="mega__list">${EDITION.map(([l, h, ic]) => `<li><a href="${h}"${isCur(h) ? ' aria-current="page"' : ''}>${icon(ic)}<span>${l}</span></a></li>`).join('')}</ul>
    </div></div>`;
  const items = NAV.map(n => {
    if (n.mega) return `<li><button class="nav__toggle" type="button" aria-expanded="false" aria-controls="${n.id}">${n.label} ${icon('chevron-down')}</button>${mega}</li>`;
    if (n.items) return `<li class="nav__dd"><button class="nav__toggle" type="button" aria-expanded="false" aria-controls="${n.id}">${n.label} ${icon('chevron-down')}</button><ul class="dd" id="${n.id}" hidden>${n.items.map(([l, h]) => `<li><a href="${h}"${isCur(h) ? ' aria-current="page"' : ''}>${l}</a></li>`).join('')}</ul></li>`;
    return `<li><a href="${n.href}"${isCur(n.href) ? ' aria-current="page"' : ''}>${n.label}</a></li>`;
  }).join('\n        ');
  return `
<a class="skip" href="#main">${t('skip')}</a>
<header class="hdr hdr--v8 hdr--v9 hdr--a">
  <div class="hdr__top">
    <div class="wrap">
      <p class="hdr__when">${icon('calendar-days')}<span>${SITE.event.datesLabel}</span><span class="hdr__dot" aria-hidden="true"></span>${icon('map-pin')}<span>${SITE.event.venue.short}</span></p>
      <div class="hdr__info">
        <a href="tel:${tel}">${icon('phone')}${SITE.contact.phone}</a>
        <a href="mailto:${SITE.contact.emails[0]}">${icon('mail')}${SITE.contact.emails[0]}</a>
      </div>
      ${socialLinks('social--top')}
    </div>
  </div>
  <div class="wrap hdr__main">
    <a class="brand" href="/"><img src="${mediaUrl('/assets/img/logo.png')}" alt="${SITE.name} — home" width="320" height="120"></a>
    <button class="icon-btn menu-btn" type="button" aria-controls="site-nav" aria-expanded="false">${icon('menu')}<span>${t('menu')}</span></button>
    <nav class="nav" id="site-nav" aria-label="Main">
      <button class="icon-btn nav__close" type="button">${icon('x')}<span class="sr-only">Close menu</span></button>
      <div class="nav__tools" data-dock-slot hidden></div>
      <ul>
        ${items}
      </ul>
      <div class="nav__mobile-cta">
        ${SITE.event.registrationPaused ? '' : `<a class="btn btn--red" href="/programs/">${t('register')} ${icon('arrow-right')}</a>`}
        <a class="btn btn--line" href="tel:${tel}">${icon('phone')} Call ${SITE.contact.phone}</a>
        <a class="btn btn--line" href="https://wa.me/${SITE.contact.whatsapp}" target="_blank" rel="noopener">${icon('message-circle')} Chat on WhatsApp<span class="sr-only"> (opens in a new tab)</span></a>
      </div>
    </nav>
    ${SITE.event.registrationPaused ? '' : `<a class="btn btn--red btn--sm hdr__reg hdr__reg--main" href="/programs/">${t('register')}</a>`}
  </div>
</header>
<div class="scrim" hidden></div>
${a11yPanel()}`;
}

/* Social profiles in the header top bar (Version A layout) */
function socialLinks(cls = '') {
  if (!SITE.social || !SITE.social.length) return '';
  return `<ul class="social ${cls}">${SITE.social.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${icon(s.icon)}<span class="sr-only" translate="no">${s.name} (opens in a new tab)</span></a></li>`).join('')}</ul>`;
}

function langMenu(cur, p = '/') {
  return `<div class="lang">
        <button class="icon-btn lang__btn" type="button" aria-expanded="false" aria-controls="lang-list">${icon('languages')}<span class="lang__cur">${LANGS.find(l => l.code === cur).native}</span><span class="sr-only"> — change language</span></button>
        <ul class="lang__list" id="lang-list" hidden>
          ${langButtons()}
        </ul>
      </div>`;
}
/* VERSION B: every language is selectable (demo uses on-page translation; production uses reviewed pages — see README)

   translate="no" IS LOAD-BEARING - do not drop it. This list is the one thing on the page that
   must NOT be translated: its job is to let people find their own language, in their own script,
   whatever language the page happens to be in at that moment. Without it Google rewrites the
   native names along with everything else, and measured on 16 Nov 2026 that was not merely
   cosmetic - with the page in Urdu, 15 of the 28 names were rewritten and the Marathi button
   read "اردو" (Urdu) while Manipuri collapsed to "...". A Marathi speaker arriving on a page
   somebody had left in Urdu could not find Marathi. `lang` alone does not prevent this; the
   widget honours translate="no" (the same guard .lang__cur already carries in site.js). */
/* THE BUTTON ITSELF STAYS LEFT-TO-RIGHT; only the native name is direction-aware, inside <bdi>.
   dir="auto" used to sit on the button, and for Urdu and Sindhi it resolved the whole control to
   rtl. .langopt is `display: flex; flex-direction: column; align-items: flex-start`, and in a
   column flex box flex-start is the INLINE start - which in rtl is the RIGHT edge. So those two
   rows, and their English sub-labels, sat hard against the right of the list while the other 26
   lined up on the left (reported with a screenshot, 16 Nov 2026).
   <bdi> is exactly the element for this: it carries dir="auto" and unicode-bidi: isolate of its
   own, so اردو still renders right-to-left as a run and cannot reorder anything around it, while
   the button stays an ordinary left-aligned control like every other one. */
const langButtons = () => LANGS.map(l => `<li><button type="button" class="langopt" data-lang="${l.code}" lang="${l.code}" translate="no" aria-pressed="${l.code === 'en'}"><bdi>${l.native}</bdi>${l.native === l.english ? '' : `<span>${l.english}</span>`}</button></li>`).join('\n          ');

/* VERSION B: right-side sticky dock (Accessibility Tools · Language · Audio) + back to top */
function dock() {
  return `
<div class="dock" role="region" aria-label="Accessibility tools, language and audio">
  ${/* The four tools. On a phone site.js lifts this whole group out of the dock
       and drops it into the menu (see .nav__tools), so nothing floats over the
       page and the text keeps an equal gutter on both sides. Moving the group
       rather than copying it keeps one set of ids, one set of aria wiring and
       one set of pressed states. */ ''}
  <div class="dock__tools" data-dock-tools>
    <button class="dock__btn dock__btn--a11y" type="button" data-a11y-open aria-controls="a11y" aria-expanded="false">${icon('universal-access')}<span class="dock__tip">Accessibility Tools</span></button>
    <div class="dock__lang">
      <button class="dock__btn dock__btn--lang lang__btn" type="button" aria-expanded="false" aria-controls="dock-lang">${icon('languages')}<span class="dock__tip">Change language</span></button>
      <ul class="lang__list dock__list" id="dock-lang" hidden>
        ${langButtons()}
      </ul>
    </div>
    <button class="dock__btn dock__btn--audio" type="button" data-speak="main" aria-pressed="false">${icon('volume-2')}<span class="dock__tip speak-label">Listen to this page</span></button>
    <button class="dock__btn dock__btn--mic" type="button" data-voice aria-pressed="false" aria-expanded="false" aria-controls="voice-panel" hidden>${icon('mic')}<span class="dock__tip voice-label">Speak to the website</span></button>
  </div>
  ${/* Reading controls. These stay in the fixed dock on every screen: once the
       menu is closed and the page is being read aloud, Pause and Stop must still
       be one tap away. Both are hidden until a reading starts. */ ''}
  <button class="dock__btn dock__btn--pause" type="button" data-speak-pause hidden>${icon('pause')}<span class="dock__tip speak-pause-label">Pause</span></button>
  <button class="dock__btn dock__btn--stop" type="button" data-speak="main" aria-pressed="false">${icon('circle-stop')}<span class="dock__tip">Stop reading</span></button>
</div>
<div class="vpanel" id="voice-panel" role="dialog" aria-labelledby="vp-h" hidden>
  <div class="vpanel__head"><h2 id="vp-h">${icon('mic')} Speak to the website</h2><button class="icon-btn" type="button" data-vclose>${icon('x')}<span class="sr-only">Close</span></button></div>
  <p class="vpanel__status" data-vstatus role="status" aria-live="polite">Listening… speak now.</p>
  <p class="vpanel__heard" data-vheard></p>
  ${/* The mic lives INSIDE the panel, not only in the dock. Reported 10 Nov 2026: after one command
        ("change the language to Telugu") the panel stayed open with no way to speak again — the only
        mic was the dock button, which on a phone sits inside the menu, so continuing the
        conversation meant opening the menu and starting over. For a visitor who cannot see the
        screen that is the difference between a usable assistant and an unusable one. This button is
        the panel's primary control: big, first in the tab order after the status, and it both starts
        and stops listening. */''}
  <button class="btn btn--red vpanel__talk" type="button" data-vmic aria-pressed="false">${icon('mic')}<span data-vmic-label>Speak</span></button>
  <p class="vpanel__tip">Try: “Open exhibitors”, “Make it black and white”, “Bigger text”, “High contrast”, “Change language to Hindi”, “Help”</p>
  <form class="vpanel__form"><label for="vp-in">Prefer typing?</label><div><input id="vp-in" type="text" autocomplete="off" placeholder="e.g. register"><button class="btn btn--sm" type="submit">Go</button></div></form>
</div>
<button class="totop" type="button" hidden>${icon('arrow-up')}<span class="sr-only">Back to top of page</span></button>
<div id="gt-el" hidden></div>
<!-- The languages on offer, straight from i18n/languages.js, so assets/js/site.js need not keep a
     second copy of the list. Before 16 Nov 2026 the names lived in both files and had to be edited
     together; at 28 languages that is a bug waiting to happen. A type="application/json" block is
     data, never executed, so the Content-Security-Policy does not have to allow anything new, and
     site.js falls back to English alone if this block is ever missing. -->
<script id="aie-langs" type="application/json">${JSON.stringify(LANGS.map(l => ({ code: l.code, native: l.native, english: l.english })))}</script>`;
}

function a11yPanel() {
  const tgl = (key, ic, label, hint) => `<button class="tgl" type="button" data-toggle="${key}" aria-pressed="false"><span>${icon(ic)}<span>${label}${hint ? `<small>${hint}</small>` : ''}</span></span><i class="sw" aria-hidden="true"></i></button>`;
  return `
<div class="a11y" id="a11y" role="dialog" aria-modal="true" aria-labelledby="a11y-title" hidden>
  <div class="a11y__head">
    <h2 id="a11y-title">Accessibility Tools</h2>
    <button class="icon-btn" type="button" data-a11y-close>${icon('x')}<span class="sr-only">Close Accessibility Tools</span></button>
  </div>
  <p>These options only change this website, on this device. Your browser and screen reader settings always come first. Shortcut: <kbd>Alt</kbd> + <kbd>A</kbd>.</p>
  <div class="a11y__group" role="group" aria-labelledby="lg">
    <p class="a11y__label" id="lg">Language</p>
    <ul class="langgrid">
      ${langButtons()}
    </ul>
  </div>
  <div class="a11y__group" role="group" aria-labelledby="cv">
    <p class="a11y__label" id="cv">Colour vision</p>
    <p class="a11y__note">Everything here already uses words and icons, not colour alone. These options change the colours to suit your eyes.</p>
    <div class="cvset">
      <button type="button" data-cv="" aria-pressed="true"><span class="sw4" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i></span><span>Standard colours</span></button>
      <button type="button" data-cv="rg" aria-pressed="false"><span class="sw4 sw4--rg" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i></span><span>Red–green safe<small>Protanopia · Deuteranopia</small></span></button>
      <button type="button" data-cv="by" aria-pressed="false"><span class="sw4 sw4--by" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i></span><span>Blue–yellow safe<small>Tritanopia</small></span></button>
      <button type="button" data-cv="mono" aria-pressed="false"><span class="sw4 sw4--mono" aria-hidden="true"><i class="c1"></i><i class="c2"></i><i class="c3"></i></span><span>Black &amp; white<small>Monochromacy (greyscale)</small></span></button>
    </div>
  </div>
  <div class="a11y__group" role="group" aria-labelledby="ts">
    <p class="a11y__label" id="ts">Text size</p>
    <div class="seg">
      <button type="button" data-text="0" aria-pressed="true">A<span class="sr-only"> standard</span></button>
      <button type="button" data-text="1" aria-pressed="false" style="font-size:1.1rem">A+<span class="sr-only"> large</span></button>
      <button type="button" data-text="2" aria-pressed="false" style="font-size:1.2rem">A++<span class="sr-only"> larger</span></button>
      <button type="button" data-text="3" aria-pressed="false" style="font-size:1.3rem">A+++<span class="sr-only"> largest</span></button>
    </div>
  </div>
  <div class="a11y__group" role="group" aria-labelledby="dr">
    <p class="a11y__label" id="dr">Display and reading</p>
    ${tgl('contrast', 'contrast', 'Higher contrast')}
    ${tgl('spacing', 'text', 'More line and letter spacing')}
    ${tgl('links', 'link-2', 'Underline all links')}
    ${tgl('simple', 'layout-list', 'Simplified reading view', 'Hides decorative graphics and animations')}
    ${tgl('motion', 'pause', 'Reduce motion')}
  </div>
  <div class="a11y__group" data-speech hidden>
    <p class="a11y__label">Listen</p>
    <p class="a11y__note">Uses your device’s built-in voice. It does not replace a screen reader.</p>
    <div class="a11y__foot">
      <button class="btn btn--sm" type="button" data-speak="main" aria-pressed="false">${icon('volume-2')}<span class="speak-label">Read this page aloud</span></button>
      <button class="btn btn--line btn--sm" type="button" data-speak-pause hidden>${icon('pause')}<span class="speak-pause-label">Pause</span></button>
    </div>
  </div>
  <div class="a11y__group a11y__foot">
    <button class="btn btn--line btn--sm" type="button" data-a11y-reset>${icon('rotate-ccw')} Reset all</button>
    <a class="btn btn--sm" href="/accessibility-statement/">Accessibility statement</a>
  </div>
</div>
<p class="sr-only" id="live" role="status" aria-live="polite" translate="no"></p>
${dock()}`;
}

function footer(path) {
  /* VERSION B footer, laid out to the organiser's reference screenshot (10 Nov 2026):
     a call-to-action band across the top, then four columns -
       1 brand   : logo, what the expo is, who organises it, social links
       2 Contact : the organiser's postal address, phone, both email addresses
       3 Take part
       4 Information
     Colours, type and the social-icon treatment are unchanged; only the placement moved.

     The address is the organiser's registered office in KOCHI, and the expo is at KTPO in BENGALURU,
     so the column says "Organised by ..." above it rather than presenting a bare address a reader
     would take for the venue. Every value comes from content/site.js - the same data the
     Organization schema publishes.

     Two deliberate differences from the screenshot, both to avoid losing navigation that exists
     today: "Information" also carries About Us, Ambassadors, Gallery, Media coverage and Contact us,
     which the screenshot's shorter column leaves out; and Privacy / Terms / Refund stay in the legal
     strip at the very bottom, where they already were, instead of moving up into that column. */
  const a = SITE.contact.address;
  const org = SITE.organiser;
  const tel = SITE.contact.phone.replace(/[^\d+]/g, '');
  const cols = [
    ['Take part', [
      ['Programs & Registration', '/programs/'],
      ['Explore the Expo', '/expo/'],
      ['Visitors', '/visitors/'],
      ['Exhibitors', '/exhibitors/'],
      ['Sponsors & partners', '/sponsors/'],
      ['Sponsorship', '/sponsorship/'],
      ['Advertising at the venue', '/advertising/'],
      ['FAQs', '/faq/'],
    ]],
    ['Information', [
      ['About Us', '/about/'],
      ['Ambassadors', '/ambassadors/'],
      ['Gallery', '/gallery/'],
      ['Media coverage', '/media/'],
      ['The venue', '/venue/'],
      ['Accessibility at the venue', '/accessibility/'],
      ['Accessibility statement', '/accessibility-statement/'],
      ['Contact us', '/contact/'],
    ]],
  ];
  return `
<footer class="ftr3">
  <div class="ftr3__main">
    <div class="wrap">
      <div class="ftr3__lead">
        ${/* The home page already carries "Every ability has a place here." as its h1, so printing
              it again here put the same sentence on that page twice (audit, 10 Nov 2026). Every
              other page keeps it, where it is the only place the line appears. */''}
        <p class="ftr3__slogan">${path === '/' ? `One expo, ${TICKETS.length} ways to <em>take part.</em>` : 'Every ability has a place <em>here.</em>'}</p>
        ${/* COUNTED, NOT TYPED. Both lines above and here said "fifteen" and "15" in words and digits
      on every page of the site, so the Fashion Show (the 16th category, 19 Nov 2026) would have
      made the footer contradict the hub it links to. They now read TICKETS.length. */''}
        <a class="btn btn--white" href="/programs/">Browse all ${TICKETS.length} categories ${icon('arrow-right')}</a>
      </div>
      <div class="ftr3__cols">

        <div class="ftr3__brand">
          <a class="ftr3__logo" href="/"><img src="${mediaUrl('/assets/img/logo.png')}" alt="${SITE.name} — home" width="320" height="120" loading="lazy"></a>
          <p class="ftr3__about">${SITE.positioning}</p>
          <p class="ftr3__org">Organised by <a href="${org.url}" target="_blank" rel="noopener">${nt(org.name)}</a></p>
          <ul class="ftr3__social" aria-label="Follow us">
            ${(SITE.social || []).map(x => `<li><a href="${x.url}" target="_blank" rel="noopener">${icon(x.icon)}<span class="sr-only">${x.name} (opens in a new tab)</span></a></li>`).join('')}
          </ul>
        </div>

        ${/* Each line in this column is labelled by its own icon: a building for the office address,
              a handset for the phone, an envelope for each email. The address also carries the words
              "Office address" above it, because it is the organiser's registered office in Kochi and
              the expo is at KTPO in Bengaluru - a bare address in a footer reads as the venue. */''}
        <div class="ftr3__col ftr3__col--contact">
          <h2>Contact</h2>
          <div class="ftr3__cline">
            ${icon('building-2')}
            <div>
              <p class="ftr3__clabel">Office address</p>
              <address>${a.line}, ${a.city} – ${a.postcode}, ${a.region}</address>
            </div>
          </div>
          <ul class="ftr3__cinfo">
            <li>${icon('phone')}<a href="tel:${tel}">${SITE.contact.phone}</a></li>
            ${/* The footer prints the DOMAIN address only (10 Nov 2026). A free gmail address beside
                  the organisation's own domain, on all 50 pages, was the most visible credibility
                  signal on the site for sponsors, government bodies and international exhibitors.
                  The gmail address is NOT deleted — content/site.js keeps it and the Contact page
                  still lists both, so mail already sent there keeps working and nothing is lost if
                  info@ turns out not to be monitored yet. Print both again by dropping .slice(0, 1). */''}
            ${(SITE.contact.emails || []).slice(0, 1).map(e => `<li>${icon('mail')}<a href="mailto:${e}">${e}</a></li>`).join('')}
          </ul>
        </div>

        ${cols.map(([h, links], i) => `<nav class="ftr3__col" aria-label="${esc(h)}">
          <h2 id="ftc-${i}">${esc(h)}</h2>
          <ul>${links.map(([l, u]) => `<li><a href="${u}">${esc(l)}</a></li>`).join('')}</ul>
        </nav>`).join('')}

      </div>
    </div>
  </div>
  <p class="ftr3__copy">© 2026 ${SITE.name} · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="/refund/">Refund</a></p>
</footer>`;
}

/* ---------- document ---------- */
function orgLd() {
  const a = SITE.contact.address;
  return { '@type': 'Organization', '@id': SITE.baseUrl + '/#organiser', name: SITE.organiser.name, url: SITE.organiser.url,
    email: SITE.contact.emails[0], telephone: SITE.contact.phone,
    address: { '@type': 'PostalAddress', streetAddress: a.line, addressLocality: a.city, postalCode: a.postcode, addressRegion: a.region, addressCountry: a.country } };
}
/* The WebSite node. Search engines use it to tie the domain to a name and a publisher,
   and it is the node Google looks for when deciding what to call the site in a sitelinks
   block. It carries NO SearchAction: that property is a promise that a query string can be
   handed to a working site search, and this site has none. Declaring one that 404s is worse
   than declaring nothing, so it is left out until a real search exists.
   `publisher` points at the Organization already in the graph rather than repeating it. */
function webSiteLd() {
  return { '@type': 'WebSite', '@id': SITE.baseUrl + '/#website', url: SITE.baseUrl + '/',
    name: SITE.name, inLanguage: 'en-IN', publisher: { '@id': SITE.baseUrl + '/#organiser' } };
}
function eventLd(extra = {}) {
  const v = SITE.event.venue;
  return { '@type': 'Event', '@id': SITE.baseUrl + '/#event', name: `${SITE.name} 2027 — ${SITE.edition}`,
    description: SITE.positioning, startDate: SITE.event.startDate, endDate: SITE.event.endDate,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: v.name, address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: v.region, addressCountry: v.country } },
    image: [mediaUrlAbs('/assets/img/og-default.png')], organizer: { '@id': SITE.baseUrl + '/#organiser' }, ...extra };
}
function breadcrumbLd(trail) {
  return { '@type': 'BreadcrumbList', itemListElement: trail.map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE.baseUrl + (h || '') })) };
}

/* Page-head pictures. The ai-*.jpg illustrations were swapped for 1st Edition
   photographs on 10 Nov 2026 and RESTORED the same day at the client's request.
   They are back on the six pages that originally carried them, with their
   original alt text, which names each one as an illustration so a screen-reader
   user is not told a drawing is a photograph.
   The visible "AI-generated illustrative image" chip stays REMOVED - that was a
   separate, earlier instruction from the client and restoring the pictures does
   not bring the label back.
   Technically the illustrations are also the stronger files here: 1400x783
   against the photographs' 1280x720, so they upscale less across the hero band.
   Entries NOT reverted, because they were never AI swaps: /venue/, /ambassadors/
   (now Boniface Prabhu), /msme-stall-grant/, /expo/, /sponsors/, /gallery/,
   /media/. */
const PAGE_PIC = {
  '/programs/': ['ai-registration.jpg', 'Illustration: a visitor in a wheelchair receiving her badge at an accessible registration counter', 1],
  '/exhibitors/': ['ai-exhibitors.jpg', 'Illustration: an exhibitor demonstrating a wheelchair and hearing device to visitors', 1],
  '/visitors/': ['ai-visitors.jpg', 'Illustration: families and visitors with disabilities walking through the expo hall', 1],
  '/about/': ['ai-awards.jpg', 'Illustration: an achiever in a wheelchair receiving a trophy on stage', 1],
  '/accessibility/': ['ai-access.jpg', 'Illustration: a volunteer using sign language with a visitor at the help desk', 1],
  '/contact/': ['ai-support.jpg', 'Illustration: a support desk team helping visitors', 1],
  '/faq/': ['ai-support.jpg', 'Illustration: a support desk team helping visitors', 1],
  '/venue/': ['ktpo.webp', 'The faceted grey and red facade of KTPO in Whitefield, Bengaluru', 0],
  '/msme-stall-grant/': ['gallery-4.jpg', 'An exhibitor stall at the 1st Edition', 0],
  '/ambassadors/': ['boniface-prabhu.webp', 'Dr Boniface Prabhu', 0],
  '/expo/': ['gallery-9.jpg', 'Visitors in wheelchairs and families exploring the expo', 0],
  '/sponsors/': ['gallery-3.jpg', 'Visitors at an exhibitor stall', 0],
  '/gallery/': ['gallery-8.jpg', 'Visitors in wheelchairs at the expo', 0],
  '/media/': ['media-coverage.jpg', 'A reporter with a microphone', 0],
};
const FALLBACK_PICS = ['gallery-6.jpg', 'gallery-1.jpg', 'gallery-7.jpg', 'gallery-2.jpg', 'gallery-4.jpg', 'gallery-5.jpg'];
function heroPicFor(p) {
  if (PAGE_PIC[p]) return PAGE_PIC[p];
  const exp = EXPERIENCES.find(e => p === '/expo/' + e.slug + '/');
  if (exp && exp.image) return [exp.image, exp.imageAlt || '', 0];
  const tk = TICKETS.find(t => p === '/programs/' + t.slug + '/');
  if (tk && tk.image) return [tk.image, '', 0];
  let h = 0; for (const ch of p) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return [FALLBACK_PICS[h % FALLBACK_PICS.length], '', 0];
}
/* The hero band is about 1550px wide on a desktop, so every photograph here is being enlarged
   to some degree. The threshold is a judgement, not a standard: at 1000px the enlargement is
   about 1.5x and reads as a soft photograph, which is survivable; below it the picture visibly
   falls apart (the worst case was a 295x323 file across the full band, and a 900x1200 portrait
   whose crop cut the ambassador's face in half). Under the bar the page shows the designed
   plain hero, which looks deliberate. Raise this to 1600 the day full-resolution originals
   arrive - the gate is the stopgap, the photographs are the fix. */
const HERO_MIN_W = 1000;
const heroBigEnough = (f) => { try { return imgSize(f).w >= HERO_MIN_W; } catch (e) { return false; } };
/* Only a picture that genuinely belongs to this page AND is sharp at hero size. */
function heroPicStrict(p) {
  const ok = (pic) => (pic && heroBigEnough(pic[0])) ? pic : null;
  if (PAGE_PIC[p]) return ok(PAGE_PIC[p]);
  const exp = EXPERIENCES.find(e => p === '/expo/' + e.slug + '/');
  if (exp && exp.image) return ok([exp.image, exp.imageAlt || '', 0]);
  const tk = TICKETS.find(t => p === '/programs/' + t.slug + '/');
  if (tk && tk.image) return ok([tk.image, '', 0]);
  return null;
}
function layout({ path: p, title, description, body, trail, ld = [], noindex = false }) {
  if (body.includes('<!--PHERO_PIC-->')) {
    const pic = heroPicStrict(p);
    const PLAIN = `<section class="phero phero--pic phero--plain"><div class="phero__deco" aria-hidden="true"><span class="g1"></span><span class="g2"></span><span class="g3"></span><svg viewBox="0 0 400 400" focusable="false"><circle cx="200" cy="90" r="56" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="10"/><path d="M60 170 Q200 420 340 170" fill="none" stroke="rgba(63,167,168,.55)" stroke-width="30" stroke-linecap="round"/></svg></div>`;
    /* alt="": the hero photo is decorative here, the headline beside it carries the meaning. */
    const WITHPIC = `<section class="phero phero--pic"><figure class="phero__pic" aria-hidden="true">${pic ? img(pic[0], '', { eager: true, sizes: '100vw' }) : ''}</figure>`;
    /* EVERY PAGE HEAD BUT THE HOME PAGE IS THE PLAIN ONE.
       The photo head was chosen per page by heroPicStrict below, which is kept
       and still works - it is simply not consulted any more. Restore the photo
       heads by putting 'pic ? WITHPIC : PLAIN' back here and nothing else.
       The home page is unaffected: it uses .phhero, a different component. */
    void pic; void WITHPIC;
    body = body.replace('<section class="phero"><!--PHERO_PIC-->', PLAIN);
  }
  const url = SITE.baseUrl + p;
  const graph = [orgLd(), webSiteLd(), ...ld];
  if (trail && trail.length > 1) graph.push(breadcrumbLd(trail.map(([n, h], i) => [n, i === trail.length - 1 ? p : h])));
  const published = LANGS.filter(l => l.published && l.reviewed);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
${published.length > 1 ? published.map(l => `<link rel="alternate" hreflang="${l.code}" href="${SITE.baseUrl}${l.code === 'en' ? '' : '/' + l.code}${p}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${url}">` : ''}
${noindex ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${mediaUrlAbs('/assets/img/og-default.png')}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${SITE.name} 2027 — ${SITE.event.venue.short}">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${mediaUrl('/assets/img/favicon.png')}" type="image/png">
<!-- Both faces are variable, so one file each covers every weight the page uses. latin only;
     latin-ext and the sans italic load on demand for the few pages that need them.
     The serif is preloaded too because it sets the h1, which is above the fold on every page —
     without it headings render in Georgia first and visibly reflow when the real font lands. -->
<link rel="preload" href="/assets/fonts/source-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/source-serif-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/site.css?v=${BUILD_ID}">
<!-- Runs BEFORE the body is parsed, so everything it decides is true at the first
     paint. Two jobs, and the second one is why it is worth the bytes:

     1. restore the saved accessibility preferences, so a visitor who asked for
        high contrast never sees one frame of the ordinary page; and
     2. decide, on a phone, that the four tools belong in the menu.

     (2) FIXES A FLASH ON EVERY NAVIGATION (organiser, 13 Nov 2026). The tools -
     Accessibility Tools, Change language, Listen to this page, Speak to the
     website - are written into the fixed right-edge dock in the markup, and
     assets/js/site.js MOVES them into the menu. That script is deferred, so it
     cannot run until the whole document has parsed: until then the dock paints
     exactly where it used to be. Measured on a throttled phone profile this was
     seconds of visible icons on every page load, which is what was reported.

     Setting data-dock here, in the head, closes the window: the stylesheet
     hides the tools while they are still inside .dock (r82), and the page's
     right gutter is the final 16px from the start instead of jumping in from
     52px when the move lands.

     NO-JAVASCRIPT IS UNCHANGED. With scripting off this never runs, the
     attribute is never set, r82 never matches, and the dock stays on the right
     edge with its 52px of clearance - which is the fallback that was always
     intended. The timeout covers the other failure: scripting on but site.js
     never arriving. If the tools are still sitting in the dock after five
     seconds nothing is going to move them, so the attribute is dropped and the
     dock comes back rather than leaving a phone with no tools at all. -->
<script>(function(d){try{var s=localStorage;['contrast','spacing','links','simple','motion'].forEach(function(k){if(s.getItem('aie-'+k)==='1')d.setAttribute('data-a11y-'+k,'')});var t=s.getItem('aie-text');if(t)d.setAttribute('data-a11y-text',t);var c=s.getItem('aie-cv');if(c)d.setAttribute('data-cv',c)}catch(e){}d.classList.add('js');try{if(window.matchMedia&&matchMedia('(max-width: 860px)').matches){d.setAttribute('data-dock','menu');setTimeout(function(){var n=d.querySelector('[data-dock-tools]');if(n&&n.closest('.dock'))d.removeAttribute('data-dock')},5000)}}catch(e){}})(document.documentElement)</script>
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
</head>
<body class="dark-hero${p === "/" ? " is-home" : ""}">
${header(p)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(p)}
<script src="/assets/js/site.js?v=${BUILD_ID}" defer></script>
</body>
</html>
`;
}

/* ---------- Rates that ARE published ----------
   SHOW_FEE_AMOUNTS is false and no ticket price appears anywhere on this site. Three things are
   deliberately outside that rule, because the organiser publishes them themselves in a rate card
   they hand to buyers: the sponsorship packages, venue advertising, and the workshop slots below.

   AMOUNTS ARE STORED WITHOUT GST AND THE TOTAL IS WORKED OUT HERE, never typed twice. Every total
   the organiser wrote is exactly 1.18x the amount (10,000 -> 11,800; 20,000 -> 23,600;
   35,000 -> 41,300), so one formula reproduces all of them and cannot drift. If a row is ever
   priced at something other than amount + 18%, it has to stop being derived and be stored as sent.

   WORKSHOP SLOTS, supplied 17 Nov 2026. They match what the booking site already lists under
   "Workshops & Demonstrations", which is recorded in content/tickets99-links.js - the same three
   figures, so the page and the checkout agree. The slot is bought by whoever is PRESENTING, not
   by people watching; that is why the rates sit on the workshop registration page and on the
   advertising page, and not in front of visitors looking for something to attend. */
const RATE_GST = 0.18;
/* inr() is defined above, at the top of this file, and includes the rupee sign. */
/* A LONGER SLOT IS ARRANGED BY PHONE (organiser, 17 Nov 2026: "For more time contact
   08858367546"). Twenty minutes is the longest slot that can be booked online.

   THIS NUMBER IS NOT THE ONE ON THE REST OF THE SITE AND HAS NOT BEEN RECONCILED.
   Everywhere else - the header, the footer, every contact block - is SITE.contact.phone,
   +91 8848367546. The organiser sent 08858367546 for this line: the third digit differs, 5
   against 4. It is published exactly as sent, because a number is the kind of thing that is
   copied from a source, not guessed at, and the organiser may well be giving a second line for
   workshop bookings. It is on the open-questions list for them to confirm. If the answer is
   that it was a typo, change WORKSHOP_MORE_PHONE to SITE.contact.phone and this comment goes.

   The leading 0 is the Indian trunk prefix. It is shown as sent and dialled as +91, which is
   what makes the link work from outside India and on a phone that is not roaming on an Indian
   network. */
const WORKSHOP_MORE_PHONE = { show: '08858367546', dial: '+918858367546' };
const WORKSHOP_SLOTS = [['5 minutes', 10000], ['10 minutes', 20000], ['20 minutes', 35000]];
/* One row per rate: what you get on the left, the amount and the amount with tax on the right. */
const rateRows = (rates) => `<ul class="adrates">${rates.map(([what, amt]) => `<li><span>${what}</span><b>${inr(amt)}<small>${inr(Math.round(amt * (1 + RATE_GST)))} with 18% GST</small></b></li>`).join('')}</ul>`;
/* The workshop rates as they appear on /programs/workshop/. */
const workshopRates = () => `<h2 id="rates">Slot rates</h2>
<p>A slot is booked by the organisation presenting. Each rate is the amount before tax; the figure
   beneath it is what you pay with 18% GST.</p>
${rateRows(WORKSHOP_SLOTS)}
<p class="rate-note">${icon('phone')} Need longer than 20 minutes? Call <a href="tel:${WORKSHOP_MORE_PHONE.dial}">${WORKSHOP_MORE_PHONE.show}</a> and we will arrange it.</p>`;

module.exports = { RATE_GST, inr, rateRows, WORKSHOP_SLOTS, WORKSHOP_MORE_PHONE, workshopRates, mediaUrl, mediaUrlAbs, MEDIA_BASE, MEDIA_UNMAPPED, SITE, CATEGORIES, TICKETS, EXPERIENCES, LANGS, AD_LINKS, esc, icon, t, img, imgSize, flag, nt, tel,
  bookingUrl, registerAction, bookBtn, regPaused, regSoon, priceBadge, feeBlock, passChooser, feeBadgeText, termsBlock, FEES, ticketCard, ticketBySlug, catOf, crumbs, pageHero, listenBtn, faqList, ctaBand, layout, eventLd, ROOT };
