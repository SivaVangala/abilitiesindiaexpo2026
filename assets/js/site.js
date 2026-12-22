/* Abilities India Expo — site behaviour (no framework). Progressive enhancement: every page works without JS. */

/* ---------------- The languages on offer ----------------
   One table, shared by the three places that care: the header switcher, the Accessibility Tools
   panel and the voice assistant. build/lib.js writes it into every page from i18n/languages.js,
   so adding a language there adds it everywhere - including to the spoken command "change the
   language to Bengali" - with no edit needed here. Widened from five languages to twenty-eight
   on 16 Nov 2026; a second hand-written copy of the list in this file would not survive that.
   If the block is ever missing - an old page out of a cache, say - the site stays in English
   rather than offering languages it would then fail to switch to. */
var AIE_LANGS = (function () {
  var el = document.getElementById('aie-langs'), out = null;
  try { out = JSON.parse(el.textContent); } catch (e) {}
  return (out && out.length) ? out : [{ code: 'en', native: 'English', english: 'English' }];
})();
(function () {
  'use strict';
  var root = document.documentElement;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function announce(msg) { var l = $('#live'); if (!l) return; l.textContent = ''; setTimeout(function () { l.textContent = msg; }, 60); }
  var desktop = window.matchMedia('(min-width: 1520px)');

  if (window.lucide) window.lucide.createIcons({ attrs: { 'aria-hidden': 'true', focusable: 'false' } });

  /* ---------------- Display & reading preferences ---------------- */
  var TOGGLES = ['contrast', 'spacing', 'links', 'simple', 'motion'];
  function setText(v) {
    v = v || '0';
    if (v === '0') root.removeAttribute('data-a11y-text'); else root.setAttribute('data-a11y-text', v);
    $$('[data-text]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-text') === v)); });
    store('aie-text', v === '0' ? null : v);
  }
  function setToggle(name, on) {
    if (on) root.setAttribute('data-a11y-' + name, ''); else root.removeAttribute('data-a11y-' + name);
    $$('[data-toggle="' + name + '"]').forEach(function (b) { b.setAttribute('aria-pressed', String(on)); });
    store('aie-' + name, on ? '1' : null);
  }
  $$('[data-text]').forEach(function (b) { b.addEventListener('click', function () { setText(b.getAttribute('data-text')); announce('Text size changed'); }); });
  $$('[data-toggle]').forEach(function (b) {
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      setToggle(b.getAttribute('data-toggle'), on);
      announce(b.textContent.replace(/\s+/g, ' ').trim() + (on ? ': on' : ': off'));
    });
  });
  setText(load('aie-text'));
  TOGGLES.forEach(function (t) { setToggle(t, load('aie-' + t) === '1'); });
  var resetBtn = $('[data-a11y-reset]');
  if (resetBtn) resetBtn.addEventListener('click', function () { setText('0'); TOGGLES.forEach(function (t) { setToggle(t, false); }); stopSpeech(); announce('All display options reset'); });

  /* ---------------- Modal panels: display options + mobile menu ---------------- */
  var scrim = $('.scrim');
  function focusables(el) { return $$('a[href],button:not([disabled]),select,input,textarea,[tabindex]:not([tabindex="-1"])', el).filter(function (x) { return x.offsetParent !== null; }); }
  function modal(el, openers, closeBtn, opts) {
    var last = null, isOpen = false;
    function open() {
      last = document.activeElement; isOpen = true;
      if (opts.useHidden) el.hidden = false;
      requestAnimationFrame(function () { el.classList.add('is-open'); });
      scrim.hidden = false; document.body.style.overflow = 'hidden';
      openers.forEach(function (o) { o.setAttribute('aria-expanded', 'true'); });
      setTimeout(function () { (closeBtn || focusables(el)[0]).focus(); }, 50);
    }
    function close() {
      if (!isOpen) return; isOpen = false;
      el.classList.remove('is-open'); scrim.hidden = true; document.body.style.overflow = '';
      openers.forEach(function (o) { o.setAttribute('aria-expanded', 'false'); });
      if (opts.useHidden) setTimeout(function () { if (!isOpen) el.hidden = true; }, 300);
      if (last && last.focus) last.focus();
    }
    el.addEventListener('keydown', function (e) {
      if (!isOpen) return; // trap only while open — on desktop the nav is inline and must never trap focus
      if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(el); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    openers.forEach(function (o) { o.addEventListener('click', open); });
    if (closeBtn) closeBtn.addEventListener('click', close);
    scrim.addEventListener('click', close);
    return { open: open, close: close, isOpen: function () { return isOpen; } };
  }
  var panel = $('#a11y');
  if (panel) {
    var a11y = modal(panel, $$('[data-a11y-open]'), $('[data-a11y-close]'), { useHidden: true });
    document.addEventListener('keydown', function (e) { if (e.altKey && (e.key === 'a' || e.key === 'A')) { e.preventDefault(); a11y.isOpen() ? a11y.close() : a11y.open(); } });
  }
  var nav = $('#site-nav');
  var navModal = null;
  if (nav) {
    navModal = modal(nav, $$('.menu-btn'), $('.nav__close'), { useHidden: false });
    nav.addEventListener('click', function (e) { if (e.target.closest('a') && !desktop.matches) navModal.close(); });
    desktop.addEventListener && desktop.addEventListener('change', function () { if (desktop.matches && navModal.isOpen()) navModal.close(); });
  }

  /* ---------------- Disclosures: mega menu, About, language ---------------- */
  var discs = $$('.nav__toggle, .lang__btn');
  function closeAll(except) { discs.forEach(function (b) { if (b !== except && b.getAttribute('aria-expanded') === 'true') { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).hidden = true; } }); }
  discs.forEach(function (btn) {
    var p = document.getElementById(btn.getAttribute('aria-controls'));
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      closeAll(btn); btn.setAttribute('aria-expanded', String(open)); p.hidden = !open;
    });
    p.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); btn.setAttribute('aria-expanded', 'false'); p.hidden = true; btn.focus(); } });
    btn.addEventListener('keydown', function (e) { if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { e.stopPropagation(); btn.setAttribute('aria-expanded', 'false'); p.hidden = true; } });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav li, .lang, .dock__lang')) closeAll(); });
  document.addEventListener('focusin', function (e) { if (desktop.matches && !e.target.closest('.nav li, .lang, .dock__lang, .a11y')) closeAll(); });

  /* ---------------- Phones: the four tools live in the menu ----------------
     On a desktop the tools sit in a fixed dock against the right edge, and they
     stay there. On a phone that dock had to be paid for: every page reserved a
     52px gutter on the right so words were not read under the buttons, which
     left the content sitting 36px off-centre on a 390px screen.

     So on a phone the group is MOVED (not copied) into the menu, and the gutter
     goes back to the 16px the left side has. One node, so ids, aria-controls,
     aria-pressed and every listener attached at load keep working untouched.
     Without JavaScript nothing moves and the old right-edge dock remains, which
     is why the CSS keys the gutter off [data-dock="menu"] rather than width. */
  (function () {
    var tools = $('[data-dock-tools]'), slot = $('[data-dock-slot]'), dock = $('.dock');
    if (!tools || !slot) return;
    var home = tools.parentNode, after = tools.nextSibling;
    var small = window.matchMedia('(max-width: 860px)');
    function place() {
      if (small.matches) {
        if (tools.parentNode !== slot) slot.appendChild(tools);
        slot.hidden = false;
        root.setAttribute('data-dock', 'menu');
        /* What is left in the dock is Pause and Stop, so the landmark says so.
           Its old name would send a screen-reader user looking for a language
           menu that is now in the main menu. */
        if (dock) dock.setAttribute('aria-label', 'Reading controls');
      } else {
        if (tools.parentNode !== home) home.insertBefore(tools, after);
        slot.hidden = true;
        root.removeAttribute('data-dock');
        if (dock) dock.setAttribute('aria-label', 'Accessibility tools, language and audio');
      }
    }
    place();
    if (small.addEventListener) small.addEventListener('change', place);

    /* Accessibility Tools and Speak to the website each open a panel of their own.
       Left to itself that panel would open behind the menu, so close the menu first.
       The language list is exempt: it opens inside the menu, under its own button. */
    slot.addEventListener('click', function (e) {
      var b = e.target.closest('.dock__btn');
      if (!b || b.classList.contains('lang__btn')) return;
      if (navModal && navModal.isOpen()) navModal.close();
    });
  })();

  /* ---------------- Read aloud (optional; native screen readers come first) ----------------
     Reads the page in whichever language is on screen: the text is harvested from the live DOM, so
     once the translator has rewritten it the reading follows. Only the spoken prompts below are kept
     as fixed strings — a live region is announced too late for the translator to catch it.
     MACHINE-ASSISTED STRINGS — awaiting organiser review (see i18n/languages.js `reviewed`). */
  var synth = window.speechSynthesis, speaking = false, paused = false;
  if (synth) { synth.getVoices(); synth.onvoiceschanged = function () { synth.getVoices(); }; }
  var stopSpeech = function () {};   // replaced below when speech is available; the reset button calls it either way
  if (synth && 'SpeechSynthesisUtterance' in window) {
    $$('[data-speech]').forEach(function (el) { el.hidden = false; });

    var SPEAK_NATIVE = { en: 'English', hi: 'हिन्दी', kn: 'ಕನ್ನಡ', ml: 'മലയാളം', ta: 'தமிழ்', te: 'తెలుగు' };
    var PHRASES = {
      en: { resume: 'Continuing where you stopped.', stopped: 'Reading stopped. Press again to continue from here.',
            paused: 'Reading paused', resumed: 'Reading resumed', pause: 'Pause', cont: 'Resume',
            novoice: 'No %s voice is installed on this device, so the page will be read in English. You can add %s under Settings, Text-to-speech.' },
      hi: { resume: 'जहाँ रुके थे, वहीं से जारी।', stopped: 'पढ़ना बंद हो गया। यहीं से जारी रखने के लिए दोबारा दबाएँ।',
            paused: 'पढ़ना रोका गया', resumed: 'पढ़ना जारी', pause: 'रोकें', cont: 'जारी रखें',
            novoice: 'इस डिवाइस पर %s आवाज़ इंस्टॉल नहीं है, इसलिए पृष्ठ अंग्रेज़ी में पढ़ा जाएगा। आप सेटिंग्स, टेक्स्ट-टू-स्पीच में %s जोड़ सकते हैं।' },
      kn: { resume: 'ನಿಲ್ಲಿಸಿದ ಕಡೆಯಿಂದ ಮುಂದುವರಿಯುತ್ತಿದೆ.', stopped: 'ಓದುವುದು ನಿಂತಿದೆ. ಇಲ್ಲಿಂದ ಮುಂದುವರಿಸಲು ಮತ್ತೆ ಒತ್ತಿರಿ.',
            paused: 'ಓದುವುದು ವಿರಾಮಗೊಂಡಿದೆ', resumed: 'ಓದುವುದು ಮುಂದುವರಿದಿದೆ', pause: 'ವಿರಾಮ', cont: 'ಮುಂದುವರಿಸಿ',
            novoice: 'ಈ ಸಾಧನದಲ್ಲಿ %s ಧ್ವನಿ ಸ್ಥಾಪಿಸಿಲ್ಲ, ಆದ್ದರಿಂದ ಪುಟವನ್ನು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಓದಲಾಗುತ್ತದೆ. ಸೆಟ್ಟಿಂಗ್‌ಗಳು, ಟೆಕ್ಸ್ಟ್-ಟು-ಸ್ಪೀಚ್‌ನಲ್ಲಿ %s ಸೇರಿಸಬಹುದು.' },
      ml: { resume: 'നിർത്തിയ ഇടത്തുനിന്ന് തുടരുന്നു.', stopped: 'വായന നിന്നു. ഇവിടെ നിന്ന് തുടരാൻ വീണ്ടും അമർത്തുക.',
            paused: 'വായന നിർത്തി', resumed: 'വായന തുടരുന്നു', pause: 'നിർത്തുക', cont: 'തുടരുക',
            novoice: 'ഈ ഉപകരണത്തിൽ %s ശബ്ദം ഇൻസ്റ്റാൾ ചെയ്തിട്ടില്ല, അതിനാൽ പേജ് ഇംഗ്ലീഷിൽ വായിക്കും. സെറ്റിംഗ്സ്, ടെക്സ്റ്റ്-ടു-സ്പീച്ചിൽ %s ചേർക്കാം.' },
      ta: { resume: 'நிறுத்திய இடத்திலிருந்து தொடர்கிறது.', stopped: 'வாசிப்பு நிறுத்தப்பட்டது. இங்கிருந்து தொடர மீண்டும் அழுத்தவும்.',
            paused: 'வாசிப்பு இடைநிறுத்தப்பட்டது', resumed: 'வாசிப்பு தொடர்கிறது', pause: 'இடைநிறுத்து', cont: 'தொடரவும்',
            novoice: 'இந்த சாதனத்தில் %s குரல் நிறுவப்படவில்லை, எனவே பக்கம் ஆங்கிலத்தில் வாசிக்கப்படும். அமைப்புகள், டெக்ஸ்ட்-டு-ஸ்பீச் இல் %s சேர்க்கலாம்.' },
      te: { resume: 'ఆపిన చోటి నుండి కొనసాగుతోంది.', stopped: 'చదవడం ఆగింది. ఇక్కడి నుండి కొనసాగించడానికి మళ్లీ నొక్కండి.',
            paused: 'చదవడం నిలిపివేయబడింది', resumed: 'చదవడం కొనసాగుతోంది', pause: 'విరామం', cont: 'కొనసాగించు',
            novoice: 'ఈ పరికరంలో %s వాయిస్ ఇన్‌స్టాల్ చేయబడలేదు, కాబట్టి పేజీ ఆంగ్లంలో చదవబడుతుంది. సెట్టింగ్‌లు, టెక్స్ట్-టు-స్పీచ్‌లో %s జోడించవచ్చు.' },
    };
    var queue = [], qi = 0, spokenLang = 'en';
    function pageLang() { var lg = (root.lang || 'en').slice(0, 2); return PHRASES[lg] ? lg : 'en'; }
    function t(key) { return PHRASES[pageLang()][key]; }

    function voiceFor(lg) {
      var vs = synth.getVoices().filter(function (v) { return v.lang && v.lang.toLowerCase().replace(/_/g, '-').indexOf(lg) === 0; });
      return vs.filter(function (v) { return /[-_]IN\b/i.test(v.lang); })[0] || vs[0] || null;
    }
    function sectionText(sec) {
      var c = sec.cloneNode(true);
      $$('[aria-hidden="true"], .sr-only:not(.speech-prefix), script, style, [data-speech], .flag, .crumbs, .subnav', c).forEach(function (n) { n.remove(); });
      return (c.textContent || '').replace(/\s+/g, ' ').trim();
    }
    function sections() { return $$('main > section').filter(function (x) { return sectionText(x).length > 0; }); }
    /* ---------------- reading the page in PIECES ----------------
       sectionText() above flattens a whole section into one string, and a whole section spoken as a
       single utterance is what the reading sounded like: a heading, fifteen category names and the
       buttons after them, run together with no punctuation and no gap. A listener who cannot see the
       screen had no way to tell where one category ended and the next began.

       Each block element is now its own utterance with a silence after it. The length of that silence
       says what KIND of thing was just read - a heading introduces what follows, so it gets the
       longest pause; a list item or a button is one of several, so it gets a clear gap; running prose
       gets a short breath. A full stop is added where a block does not end in punctuation, which also
       makes the voice fall at the end instead of running into the next item. */
    var SPEAK_BLOCK = 'h1,h2,h3,h4,h5,h6,p,li,dt,dd,figcaption,blockquote,th,td,summary,button,a.btn,.badge,.ribbon__row > *,.hfacts > li';
    var GAP_HEADING = 550, GAP_ITEM = 420, GAP_TEXT = 240;
    function gapFor(el) {
      var tag = el.tagName.toLowerCase();
      if (/^h[1-6]$/.test(tag)) return GAP_HEADING;
      if (el.classList && (el.classList.contains('kicker') || el.classList.contains('fees__name'))) return GAP_HEADING;
      if (el.classList && el.classList.contains('badge')) return GAP_ITEM;
      if (tag === 'li' || tag === 'dt' || tag === 'dd' || tag === 'th' || tag === 'td' ||
          tag === 'button' || tag === 'summary' ||
          (el.classList && el.classList.contains('btn'))) return GAP_ITEM;
      return GAP_TEXT;
    }
    /* A falling tone at the end of each piece. Not added when the text already ends in punctuation. */
    function endStop(txt) { return /[.!?;:,\u2014\u2013]$/.test(txt) ? txt : txt + '.'; }
    function sectionBlocks(sec) {
      var c = sec.cloneNode(true);
      $$('[aria-hidden="true"], .sr-only:not(.speech-prefix), script, style, [data-speech], .flag, .crumbs, .subnav', c).forEach(function (n) { n.remove(); });
      /* A label sits immediately before the thing it labels, with no punctuation between them,
         because on screen the line break does that job. textContent has no line breaks, so it comes
         out as one run-on word: "Dates12 – 14 April 2027", "Abilities India Expo 2027Every
         ability has a place here". A colon or full stop separates them and gives the voice somewhere
         to breathe. <small> takes a colon because it names the value after it; the h1 kicker takes a
         full stop because it is a line of its own, not a label. */
      $$('small', c).forEach(function (sm) {
        var txt = (sm.textContent || '').trim();
        if (!txt || /[:.!?]$/.test(txt)) return;
        if (sm.nextSibling) sm.textContent = txt + ': ';
      });
      $$('.h1-kicker, .edition-tag', c).forEach(function (k) {
        var txt = (k.textContent || '').trim();
        if (!txt || /[:.!?]$/.test(txt)) return;
        if (k.nextSibling) k.textContent = txt + '. ';
      });
      var out = [];
      (function walk(node) {
        for (var i = 0; i < node.children.length; i++) {
          var el = node.children[i];
          var txt = (el.textContent || '').replace(/\s+/g, ' ').trim();
          if (!txt) continue;
          /* Something smaller inside? Read THAT, so a card does not get read as one blob. */
          if (el.querySelector(SPEAK_BLOCK)) { walk(el); continue; }
          out.push({ text: endStop(txt), gap: gapFor(el) });
        }
      })(c);
      if (!out.length) {
        var all = sectionText(sec);
        if (all) out.push({ text: endStop(all), gap: GAP_TEXT });
      }
      return out;
    }

    function sectionInView() { var list = sections(); for (var i = 0; i < list.length; i++) { if (list[i].getBoundingClientRect().bottom > 120) return i; } return 0; }
    /* Built from the page rather than hard-coded, so the welcome is in the language on screen. */
    function welcomeText() {
      var bits = [], h = $('#hero-title') || $('main h1'), lead = $('main .lead'), facts = $('main .hfacts');
      [h, lead, facts].forEach(function (el) { if (el) bits.push(sectionText(el)); });
      return bits.join('. ');
    }
    function labelSpeech() {
      $$('[data-speak]').forEach(function (b) { b.setAttribute('aria-pressed', String(speaking)); });
      $$('[data-speak-pause]').forEach(function (b) {
        b.hidden = !speaking;
        var l = $('.speak-pause-label', b);
        if (l) { l.textContent = paused ? t('cont') : t('pause'); l.setAttribute('translate', 'no'); }
      });
    }
    stopSpeech = function () { synth.cancel(); speaking = false; paused = false; labelSpeech(); };
    function speakNext() {
      if (!speaking) return;
      if (qi >= queue.length) { try { sessionStorage.removeItem('aie-speak'); } catch (e) {} stopSpeech(); return; }
      var item = queue[qi];
      var u = new SpeechSynthesisUtterance(item.text);
      u.lang = spokenLang === 'en' ? 'en-IN' : spokenLang + '-IN';
      u.rate = 0.95;
      var v = voiceFor(spokenLang); if (v) u.voice = v;
      u.onstart = function () { if (item.idx != null) { try { sessionStorage.setItem('aie-speak', location.pathname + '|' + item.idx); } catch (e) {} } };
      /* The silence between pieces. A plain setTimeout would talk over the Pause button, which
         only stops the utterance itself, so the wait re-checks and holds while paused. */
      var after = function () {
        qi++;
        var wait = item.gap == null ? GAP_TEXT : item.gap;
        (function hold(ms) {
          setTimeout(function () {
            if (!speaking) return;
            if (paused) { hold(150); return; }
            speakNext();
          }, ms);
        })(wait);
      };
      u.onend = after;
      u.onerror = after;
      synth.speak(u);
    }
    window.aieSpeak = function (text) {
      synth.cancel(); speaking = false; labelSpeech();
      var lg = pageLang(), v = voiceFor(lg);
      var u = new SpeechSynthesisUtterance(text);
      u.lang = (v ? lg : 'en') + '-IN'; if (v) u.voice = v;
      synth.speak(u); return u;
    };
    $$('[data-speak]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (speaking) { stopSpeech(); announce(t('stopped')); return; }
        var lg = pageLang();
        /* The Web Speech API can only speak a language the device has a voice for. Without one the
           page is read in English and the visitor is told how to add the voice. */
        var v = voiceFor(lg);
        spokenLang = v ? lg : 'en';
        if (!v && lg !== 'en') announce(t('novoice').replace(/%s/g, SPEAK_NATIVE[lg]));
        var list = sections(), start = sectionInView(), saved = null;
        try { saved = (sessionStorage.getItem('aie-speak') || '').split('|'); } catch (e) {}
        var resumed = !!(saved && saved[0] === location.pathname && saved[1]);
        if (resumed) start = Math.min(+saved[1], list.length - 1);
        /* The welcome repeats the page title and the opening line. That is useful when the reading
           starts part-way down, or resumes, because it says where the visitor is. Starting from the
           very top it is pure repetition - the first section IS the title and the opening line - so
           the listener heard both twice before this check (10 Nov 2026). */
        queue = [];
        if (resumed) queue.push({ text: t('resume'), idx: null, gap: GAP_HEADING });
        else if (start > 0) queue.push({ text: welcomeText(), idx: null, gap: GAP_HEADING });
        for (var i = start; i < list.length; i++) {
          var parts = sectionBlocks(list[i]);
          for (var k = 0; k < parts.length; k++) queue.push({ text: parts[k].text, idx: i, gap: parts[k].gap });
        }
        qi = 0; synth.cancel(); speaking = true; paused = false; labelSpeech(); speakNext();
      });
    });
    $$('[data-speak-pause]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!speaking) return;
        if (paused) synth.resume(); else synth.pause();
        paused = !paused; labelSpeech(); announce(paused ? t('paused') : t('resumed'));
      });
    });
    /* A language change mid-reading would keep speaking the old text, so stop and relabel. */
    document.addEventListener('aie:langchange', function () { if (speaking) stopSpeech(); else labelSpeech(); });
    window.addEventListener('pagehide', stopSpeech);
    labelSpeech();
  }

  /* ---------------- Programs: search + category filter (state kept in the URL) ---------------- */
  var q = $('#q');
  if (q) {
    var chips = $$('[data-filter]'), cards = $$('.tcard[data-cat]', $('main')), groups = $$('.tgroup[data-group]');
    var results = $('#results'), empty = $('#empty'), total = cards.length;
    var params = new URLSearchParams(location.search);
    var cat = params.get('cat') || 'all';
    if (!chips.some(function (c) { return c.getAttribute('data-filter') === cat; })) cat = 'all';
    q.value = params.get('q') || '';
    var apply = function (fromUser) {
      var term = q.value.trim().toLowerCase(), shown = 0;
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.getAttribute('data-filter') === cat)); });
      cards.forEach(function (card) {
        if (!card.closest('.tgroup')) return;
        var ok = (cat === 'all' || card.getAttribute('data-cat') === cat) && (!term || card.getAttribute('data-search').indexOf(term) > -1);
        card.hidden = !ok; if (ok) shown++;
      });
      total = $$('.tgroup .tcard').length;
      groups.forEach(function (g) { g.hidden = !$$('.tcard:not([hidden])', g).length; });
      empty.hidden = shown > 0;
      results.textContent = shown === total ? 'Showing all ' + total + ' categories' : 'Showing ' + shown + ' of ' + total + ' categories';
      if (fromUser) {
        var p = new URLSearchParams(); if (cat !== 'all') p.set('cat', cat); if (term) p.set('q', term);
        history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
      }
    };
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        cat = c.getAttribute('data-filter');
        /* "All" means all. Before this (audit, 10 Nov 2026) it reset only the category and left the
           typed term in place, so after searching "exhibitor" and pressing All a visitor still saw
           3 of 15 cards and no obvious reason why — the filter read as broken. The other chips keep
           the search term, because narrowing by category within a search is the point of them. */
        if (cat === 'all') q.value = '';
        apply(true);
      });
    });
    var tmr; q.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(function () { apply(true); }, 250); });
    var clr = $('[data-clear]'); if (clr) clr.addEventListener('click', function () { q.value = ''; cat = 'all'; apply(true); q.focus(); });
    apply(false);
  }

  /* ---------------- Contact form: accessible validation, then mailto handoff ---------------- */
  var form = $('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var errs = [];
      [['f-name', 'Enter your name'], ['f-email', 'Enter an email address, like name@example.com'], ['f-msg', 'Enter your message']].forEach(function (r) {
        var f = document.getElementById(r[0]), m = document.getElementById('e-' + r[0].slice(2));
        var bad = !f.value.trim() || (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.setAttribute('aria-invalid', String(bad)); m.hidden = !bad; m.textContent = bad ? r[1] : '';
        if (bad) errs.push([r[0], r[1]]);
      });
      var box = $('#form-errors');
      if (errs.length) {
        box.innerHTML = '<h3>There ' + (errs.length > 1 ? 'are ' + errs.length + ' problems' : 'is a problem') + '</h3><ul>' + errs.map(function (x) { return '<li><a href="#' + x[0] + '">' + x[1] + '</a></li>'; }).join('') + '</ul>';
        box.hidden = false; box.focus(); return;
      }
      box.hidden = true;
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var body = 'Name: ' + v('f-name') + '\nPhone: ' + v('f-phone') + '\nEmail: ' + v('f-email') + '\nAddress: ' + v('f-address') + '\nTopic: ' + v('f-topic') + '\n\n' + v('f-msg');
      location.href = 'mailto:' + form.getAttribute('data-mailto') + '?subject=' + encodeURIComponent('Website enquiry: ' + v('f-topic')) + '&body=' + encodeURIComponent(body);
      announce('Your email app is opening with your message.');
    });
  }

  /* ---------------- Tickets99 embedded checkout (only when configured; never simulates success) ---------------- */
  var t99 = $('#t99');
  if (t99) {
    var slug = new URLSearchParams(location.search).get('t');
    var list = JSON.parse(t99.getAttribute('data-tickets') || '[]');
    var tk = list.filter(function (x) { return x.slug === slug; })[0];
    var buy = t99.getAttribute('data-buy'), origin = t99.getAttribute('data-origin');
    if (tk && tk.ti && buy) {
      var src = buy + '?ti=' + encodeURIComponent(tk.ti) + '&autoselect=1';
      t99.innerHTML = '<p>Registering for <strong></strong>. If the form below does not load, <a rel="noopener">open the registration site</a>.</p>' +
        '<iframe title="Registration for Abilities India Expo" style="width:100%;min-height:900px;border:0;border-radius:18px" allow="payment"></iframe>';
      $('strong', t99).textContent = tk.name; $('a', t99).href = src; $('iframe', t99).src = src;
      window.addEventListener('message', function (e) {
        if (!origin || e.origin !== origin || !e.data || typeof e.data !== 'object') return;
        var fr = $('iframe', t99);
        if (e.data.type === 'tickets99-resize' && +e.data.height > 0) fr.style.height = Math.min(+e.data.height, 20000) + 'px';
        if (e.data.type === 'tickets99-scrolltop') fr.scrollIntoView({ block: 'start' });
      });
    } else if (slug) {
      t99.innerHTML = '<p class="status status--soon">Online registration for this category is not open yet. Please <a href="/contact/">contact us</a> to register your interest.</p>';
    }
  }

  if (/[?&]clean\b/.test(location.search)) root.setAttribute('data-hide-todo', '');
})();

/* ===================== VERSION B additions ===================== */
(function () {
  'use strict';
  var root = document.documentElement;
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function store(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function say(m) { var l = document.getElementById('live'); if (l) { l.textContent = ''; setTimeout(function () { l.textContent = m; }, 60); } }

  /* Colour-vision modes */
  function setCv(v) {
    if (v) root.setAttribute('data-cv', v); else root.removeAttribute('data-cv');
    $$('[data-cv]').forEach(function (b) { if (b.tagName === 'BUTTON') b.setAttribute('aria-pressed', String(b.getAttribute('data-cv') === (v || ''))); });
    store('aie-cv', v || null);
  }
  var cvSaved = null; try { cvSaved = localStorage.getItem('aie-cv'); } catch (e) {}
  setCv(cvSaved);
  $$('button[data-cv]').forEach(function (b) { b.addEventListener('click', function () { setCv(b.getAttribute('data-cv')); say('Colour vision: ' + b.textContent.replace(/\s+/g, ' ').trim()); }); });
  var reset = document.querySelector('[data-a11y-reset]'); if (reset) reset.addEventListener('click', function () { setCv(null); });

  /* Languages — DEMO: on-page translation with Google's website translator, loaded only after a visitor
     chooses a language. Production: reviewed, pre-built pages per language (tools/translate.js).
     The widget is driven through its own <select> (.goog-te-combo) instead of cookie + reload: Google
     restores the original text when the select is cleared, so switching back to English (or on to a third
     language) leaves no half-translated page behind. */
  var NAMES = {}, NATIVE = {};
  AIE_LANGS.forEach(function (l) { NAMES[l.code] = l.english; NATIVE[l.code] = l.native; });
  /* Google's codes are not all two letters - Konkani is "gom", Santali "sat", Manipuri
     "mni-Mtei" - so the cookie it writes has to be read as a code of any shape. The old
     two-letter pattern could not see those, and a visitor who had chosen one came back to a
     page that believed it was in English while Google was still translating it. */
  function cookieLang() { var m = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([\w-]+)/); return (m && NAMES[m[1]]) ? m[1] : null; }
  var saved = null; try { saved = localStorage.getItem('aie-lang'); } catch (e) {}
  var cur = (saved && NAMES[saved]) ? saved : (cookieLang() || 'en');
  var gt = 'none';          // none | loading | ready
  var queued = null;        // language to apply once the widget is ready

  function emit(name, detail) {
    var e;
    try { e = new CustomEvent(name, { detail: detail }); }
    catch (err) { e = document.createEvent('CustomEvent'); e.initCustomEvent(name, false, false, detail); }
    document.dispatchEvent(e);
  }
  function mark() {
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === cur)); });
    $$('.lang__cur').forEach(function (s) { s.textContent = NATIVE[cur]; s.setAttribute('translate', 'no'); });
  }
  mark();

  /* Google writes googtrans itself, and on some hosts on more than one domain/path scope. Clearing only
     `path=/` on the bare host left a copy behind, which silently re-applied the old language on the next
     load — so clear every scope we could have written to, and write just one when setting. */
  function cookieScopes() {
    var host = location.hostname, out = [';path=/'], dir = location.pathname.replace(/[^/]*$/, '');
    if (dir && dir !== '/') out.push(';path=' + dir);
    if (host.indexOf('.') > -1) {
      var base = host.replace(/^www\./, '');
      out = out.concat(out.map(function (p) { return p + ';domain=' + host; }), out.map(function (p) { return p + ';domain=.' + base; }));
    }
    return out;
  }
  function setCookie(code) {
    if (code && code !== 'en') {
      document.cookie = 'googtrans=/en/' + code + ';path=/';
      if (location.hostname.indexOf('.') > -1) document.cookie = 'googtrans=/en/' + code + ';path=/;domain=.' + location.hostname.replace(/^www\./, '');
      return;
    }
    cookieScopes().forEach(function (s) { document.cookie = 'googtrans=' + s + ';expires=Thu, 01 Jan 1970 00:00:00 GMT'; });
    /* Google writes its own googtrans back while it restores the page, so a moment after the
       delete above the cookie reads "/en/en" again (seen 10 Nov 2026). Harmless to this build -
       source and target are both English, so nothing is translated - but it is state we said we
       had cleared, and anything reading the cookie to decide "is this visitor in English?" would
       be told the page is translated when it is not. Sweep it again once Google has finished. */
    [400, 1200, 2500].forEach(function (ms) {
      setTimeout(function () {
        if (/googtrans=\/en\/en/.test(document.cookie)) {
          cookieScopes().forEach(function (s) { document.cookie = 'googtrans=' + s + ';expires=Thu, 01 Jan 1970 00:00:00 GMT'; });
        }
      }, ms);
    });
  }

  function combo() { return document.querySelector('.goog-te-combo'); }
  function drive(code) {
    var sel = combo();
    if (!sel) return false;
    /* Switching back to English must set the combo to 'en', NOT ''.
       Found 9 Nov 2026: picking Malayalam and then English left the page in Malayalam. The old line
       set sel.value = '' for English, on the assumption that an empty value tells Google to restore
       the original page. This widget's combo carries 249 options and NO empty one, so the assignment
       matched nothing, the change event did nothing, and the text stayed translated — while <html lang>
       and the pressed button both flipped to English, so the UI claimed a language the page wasn't in.
       'en' is a real option and, as the pageLanguage, restores the original text with no reload. */
    fire(sel, code);
    /* Google resets the combo while it tears down the previous translation — notably in the moment
       just after a restore to English — and that swallows the change event we fired, so the next
       language the visitor picks does nothing at all (found 9 Nov 2026: Malayalam -> English ->
       Tamil stayed English, and only a second click on Tamil took). Re-fire until the combo really
       holds the language we asked for. English is exempt: its restore lands first time, and
       re-firing it would retrigger the very teardown this is working around. */
    if (code !== 'en') {
      var tries = 0;
      (function verify() {
        var s = combo();
        if (!s || s.value === code || ++tries > 8) return;
        fire(s, code);
        setTimeout(verify, 250);
      })();
    }
    return true;
  }
  function fire(sel, code) {
    sel.value = code;
    var ev;
    try { ev = new Event('change', { bubbles: true }); }
    catch (e) { ev = document.createEvent('HTMLEvents'); ev.initEvent('change', true, false); }
    sel.dispatchEvent(ev);
  }
  function loadGt() {
    if (gt === 'ready') { apply(); return; }
    if (gt === 'loading') return;
    gt = 'loading';
    window.aieGtInit = function () {
      try { new google.translate.TranslateElement({ pageLanguage: 'en', autoDisplay: false }, 'gt-el'); }
      catch (e) { gt = 'none'; say('Translation could not be started. Please try again.'); return; }
      var tries = 0;
      (function wait() {                        // the <select> is added a tick after the element is built
        if (combo()) { gt = 'ready'; apply(); return; }
        if (++tries > 80) { gt = 'none'; say('Translation is taking too long. Please check your connection and try again.'); return; }
        setTimeout(wait, 100);
      })();
    };
    var sc = document.createElement('script');
    sc.src = 'https://translate.google.com/translate_a/element.js?cb=aieGtInit';
    sc.onerror = function () { gt = 'none'; queued = null; say('Translation could not be loaded. Please check your connection and try again.'); };
    document.head.appendChild(sc);
  }
  function apply() {
    var code = queued; queued = null;
    if (!code) return;
    if (!drive(code)) return;
    /* <html lang> must stay 'en' until the text really is translated, or Google (pageLanguage: 'en')
       and the browser's own translator disagree about what the page is written in. */
    root.lang = code;
    emit('aie:langchange', { lang: code });
  }

  function setLang(code, silent) {
    if (!NAMES[code] || code === cur) return;
    cur = code;
    setCookie(code);
    store('aie-lang', code === 'en' ? null : code);
    mark();
    /* Always replace any language still waiting on the widget: pressing Telugu and then English before
       the script arrives must not let Telugu land afterwards. */
    queued = code === 'en' ? null : code;
    if (code === 'en') {
      if (gt === 'ready') drive('en');          // restores the original English DOM in place
      root.lang = 'en';
      emit('aie:langchange', { lang: 'en' });
      if (!silent) say('Language changed to English');
      return;
    }
    if (!silent) say('Changing language to ' + NAMES[code]);
    loadGt();
  }
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* Restore the visitor's language on load. cur is reset first so setLang() does not bail out early. */
  if (cur !== 'en') { var want = cur; cur = 'en'; mark(); setLang(want, true); }

  /* Back to top */
  var top = document.querySelector('.totop');
  if (top) {
    var onScroll = function () { top.hidden = window.scrollY < 600; };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
    top.addEventListener('click', function () { window.scrollTo(0, 0); var s = document.querySelector('.skip'); (document.querySelector('.brand') || s).focus(); });
  }

  /* Header shadow once scrolled (sticky navbar) */
  var hdr = document.querySelector('.hdr');
  if (hdr) { var h = function () { hdr.classList.toggle('is-stuck', window.scrollY > 10); }; window.addEventListener('scroll', h, { passive: true }); h(); }
  /* Phones: the dark date bar folds away once you scroll down and comes back at the top.
     Two thresholds (on past 80px, off under 24px) so the bar does not flicker while the header changes height. */
  if (hdr) {
    var compact = false;
    var hc = function () { var y = window.scrollY; if (!compact && y > 80) compact = true; else if (compact && y < 24) compact = false; hdr.classList.toggle('is-compact', compact); };
    window.addEventListener('scroll', hc, { passive: true }); hc();
  }

  /* ---------------- Countdown to the expo ----------------
     Days / hours / minutes until the doors open. The target carries an explicit +05:30 offset, so a
     visitor abroad sees the time remaining until the Indian opening, not until 10am in their own zone.
     Minutes are the smallest unit shown, so it ticks on the minute rather than every second — and the
     first tick is aligned to the next real minute boundary instead of drifting by however long the
     page took to load. The digits are aria-hidden; the one sentence beside them is what a screen
     reader gets, written once and never rewritten, because a live region that changes every minute
     talks over everything else the visitor is trying to read. */
  var cdRoot = document.querySelector('[data-countdown]');
  if (cdRoot) {
    var target = new Date(cdRoot.getAttribute('data-countdown')).getTime();
    var out = {
      days: cdRoot.querySelector('[data-cd="days"]'),
      hours: cdRoot.querySelector('[data-cd="hours"]'),
      mins: cdRoot.querySelector('[data-cd="mins"]'),
      secs: cdRoot.querySelector('[data-cd="secs"]'),
    };
    var srLine = document.querySelector('[data-cd-sr]');
    var section = cdRoot.closest('.cdown');
    /* The ring is a conic gradient whose sweep is driven by the --p custom property. It is
       declared with @property in the stylesheet, so assigning a new number animates it. */
    var dials = {};
    Array.prototype.forEach.call(cdRoot.querySelectorAll('[data-ring]'), function (el) {
      /* --p is declared `inherits: false`, so it has to be set on the ring element itself —
         setting it on the wrapper would never reach the gradient. */
      dials[el.getAttribute('data-ring')] = el.querySelector('i') || el;
    });
    var ring = function (name, frac) {
      var el = dials[name];
      if (!el) return;
      /* 0 after a full sweep would animate backwards the long way; jump without a transition. */
      if (frac === 0) {
        el.style.transition = 'none';
        el.style.setProperty('--p', 0);
        void el.offsetWidth;
        el.style.transition = '';
      } else {
        el.style.setProperty('--p', frac.toFixed(4));
      }
    };

    if (!target || isNaN(target)) {
      if (section) section.hidden = true;                 // bad date in content/site.js: show nothing
    } else {
      var tick = function () {
        var left = target - Date.now();
        if (left <= 0) {
          /* Expo has opened. Swap the counter for a single line rather than counting negatives. */
          if (section) section.classList.add('cdown--live');
          var grid = cdRoot;
          grid.hidden = true;
          var live = section && section.querySelector('[data-cd-live]');
          if (section && !live) {
            live = document.createElement('p');
            live.className = 'cdown__live';
            live.setAttribute('data-cd-live', '');
            live.textContent = 'The expo is on now. We are open at KTPO, Bengaluru.';
            cdRoot.parentNode.insertBefore(live, cdRoot);
          }
          if (srLine) srLine.textContent = 'The expo is on now.';
          return false;                                    // stop scheduling
        }
        var total = Math.floor(left / 1000);
        var d = Math.floor(total / 86400), h = Math.floor((total % 86400) / 3600),
            m = Math.floor((total % 3600) / 60), sec = total % 60;
        /* Re-trigger the roll only on the digit whose value actually changed — animating all three
           every minute would be a distracting flicker for something that mostly stands still. */
        var set = function (el, v) {
          if (!el) return;
          var s = String(v);
          if (el.textContent === s) return;
          el.textContent = s;
          el.classList.remove('is-tick');
          void el.offsetWidth;                            // restart the animation
          el.classList.add('is-tick');
        };
        set(out.days, d);
        set(out.hours, h);
        set(out.mins, m);
        set(out.secs, sec);
        /* Ring sweep for each dial, through its own natural range. These move continuously, which
           is what tells a visitor the panel is live during the 59 seconds when only the seconds
           figure is changing. */
        ring('hours', h / 24);
        ring('mins', m / 60);
        ring('secs', sec / 60);
        return true;
      };

      if (tick()) {
        /* Seconds are shown, so this runs once a second. Each wait is recomputed to the next real
           second boundary rather than a flat 1000ms, which would drift and make the seconds digit
           skip or repeat a number. Paused while the tab is hidden: a background tab does not need
           to tick, and the first frame after it returns is recalculated from the clock anyway. */
        var timer = null;
        var stop = function () { if (timer) { clearTimeout(timer); timer = null; } };
        var run = function () {
          stop();
          if (!tick()) return;
          timer = setTimeout(run, 1000 - (Date.now() % 1000));
        };
        timer = setTimeout(run, 1000 - (Date.now() % 1000));
        document.addEventListener('visibilitychange', function () {
          if (document.hidden) stop(); else run();
        });
      }
      /* Written once, on load. Screen-reader users get the figure without a stream of interruptions. */
      if (srLine) {
        var left0 = target - Date.now();
        if (left0 > 0) {
          var d0 = Math.floor(left0 / 864e5);
          srLine.textContent = d0 + (d0 === 1 ? ' day' : ' days') + ' until the expo opens. ' + srLine.textContent;
        }
      }
    }
  }
})();


/* ===================== VERSION B: voice assistant (mic) =====================
   Opens a small panel: shows "Listening…", what was heard, and clear errors. Speech recognition uses the
   browser's service (Chrome / Edge). A "type instead" box runs the same commands, so it always works. Alt+M.

   Three things this has to get right, because the people who need it most cannot see the screen:
   1. The MOST SPECIFIC intent wins, not the first one in the list. "Register as an exhibitor" contains
      "regist", so an ordered table sent it to Programs & Registration instead of the exhibitor page.
      Every intent now carries a score and the best match wins.
   2. It answers in the language the visitor CHOSE, not the language the page has finished translating
      into. root.lang deliberately stays 'en' until Google's translator has rewritten the text, so
      reading it meant a visitor who picked Telugu was answered in English.
   3. Asking about a page opens it AND reads it aloud. Navigating in silence is useless to a blind
      visitor, which is the whole point of the feature.
   MACHINE-ASSISTED STRINGS — awaiting organiser review (see i18n/languages.js `reviewed`). */
(function () {
  'use strict';
  var btn = document.querySelector('[data-voice]');
  var panel = document.getElementById('voice-panel');
  if (!btn || !panel) return;
  btn.hidden = false;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var stat = panel.querySelector('[data-vstatus]'), heard = panel.querySelector('[data-vheard]');
  var form = panel.querySelector('form'), input = panel.querySelector('input');

  /* ---------------- language ----------------
     The CHOSEN language, not root.lang. */
  var SAY = {
    en: {
      opening: 'Opening %s.', openread: 'Opening %s. I will read it to you.',
      listening: 'Listening… speak now.', notUnderstood: 'Sorry, I did not understand. Say “help” to hear what you can ask.',
      micAgain: "Speak", micStop: "Stop listening",
      speakAgain: "Press the mic to speak again, or type below.",
      reading: 'Reading this page.', stopped: 'Stopped.',
      dates: 'Abilities India Expo 2027 runs for three days, from the twelfth to the fourteenth of April, twenty twenty-seven, at KTPO in Bengaluru.',
      venue: 'The venue is KTPO International Exhibition and Convention Centre, Whitefield, Bengaluru, Karnataka.',
      eligibility: 'Anyone may attend. There are fifteen ways to take part, including visitor, exhibitor, job seeker, employer, performer and award entry. I am opening Programs and Registration and I will read the categories to you.',
      help: 'You can say: I want to register as a visitor. Register as an exhibitor. Open the shopping fest. Where is the venue. When is the expo. Read this page. Make the text bigger. High contrast. Change the language to Telugu. Go back.',
    },
    hi: {
      opening: '%s खोल रहे हैं।', openread: '%s खोल रहे हैं। मैं आपको पढ़कर सुनाऊँगा।',
      listening: 'सुन रहे हैं… अब बोलिए।', notUnderstood: 'क्षमा करें, मैं समझ नहीं पाया। “मदद” कहिए।',
      micAgain: "बोलिए", micStop: "सुनना बंद करें",
      speakAgain: "दोबारा बोलने के लिए माइक दबाइए, या नीचे टाइप कीजिए।",
      reading: 'यह पृष्ठ पढ़ रहे हैं।', stopped: 'रोक दिया।',
      dates: 'एबिलिटीज़ इंडिया एक्सपो 2027, बारह से चौदह अप्रैल 2027 तक, केटीपीओ बेंगलुरु में होगा।',
      venue: 'स्थान है केटीपीओ इंटरनेशनल एग्ज़िबिशन एंड कन्वेंशन सेंटर, बेंगलुरु, कर्नाटक।',
      eligibility: 'कोई भी भाग ले सकता है। पंजीकरण की पंद्रह श्रेणियाँ हैं। मैं पंजीकरण पृष्ठ खोल रहा हूँ।',
      help: 'आप कह सकते हैं: आगंतुक के रूप में पंजीकरण। प्रदर्शक के रूप में पंजीकरण। शॉपिंग फेस्ट खोलिए। स्थान कहाँ है। यह पृष्ठ पढ़िए। बड़ा टेक्स्ट। भाषा बदलिए।',
    },
    kn: {
      opening: '%s ತೆರೆಯಲಾಗುತ್ತಿದೆ.', openread: '%s ತೆರೆಯಲಾಗುತ್ತಿದೆ. ನಾನು ಅದನ್ನು ಓದಿ ಹೇಳುತ್ತೇನೆ.',
      listening: 'ಕೇಳುತ್ತಿದ್ದೇನೆ… ಈಗ ಮಾತನಾಡಿ.', notUnderstood: 'ಕ್ಷಮಿಸಿ, ನನಗೆ ಅರ್ಥವಾಗಲಿಲ್ಲ. “ಸಹಾಯ” ಎಂದು ಹೇಳಿ.',
      micAgain: "ಮಾತನಾಡಿ", micStop: "ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ",
      speakAgain: "ಮತ್ತೆ ಮಾತನಾಡಲು ಮೈಕ್ ಒತ್ತಿರಿ, ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.",
      reading: 'ಈ ಪುಟವನ್ನು ಓದುತ್ತಿದ್ದೇನೆ.', stopped: 'ನಿಲ್ಲಿಸಲಾಗಿದೆ.',
      dates: 'ಅಬಿಲಿಟೀಸ್ ಇಂಡಿಯಾ ಎಕ್ಸ್‌ಪೋ 2027, ಏಪ್ರಿಲ್ ಹನ್ನೆರಡರಿಂದ ಹದಿನಾಲ್ಕರವರೆಗೆ, ಬೆಂಗಳೂರಿನ ಕೆಟಿಪಿಒ ನಲ್ಲಿ ನಡೆಯುತ್ತದೆ.',
      venue: 'ಸ್ಥಳ: ಕೆಟಿಪಿಒ ಇಂಟರ್‌ನ್ಯಾಶನಲ್ ಎಕ್ಸಿಬಿಷನ್ ಅಂಡ್ ಕನ್ವೆನ್ಶನ್ ಸೆಂಟರ್, ಬೆಂಗಳೂರು, ಕರ್ನಾಟಕ.',
      eligibility: 'ಯಾರು ಬೇಕಾದರೂ ಭಾಗವಹಿಸಬಹುದು. ನೋಂದಣಿಯ ಹದಿನೈದು ವಿಭಾಗಗಳಿವೆ. ನಾನು ನೋಂದಣಿ ಪುಟವನ್ನು ತೆರೆಯುತ್ತಿದ್ದೇನೆ.',
      help: 'ನೀವು ಹೀಗೆ ಹೇಳಬಹುದು: ಸಂದರ್ಶಕರಾಗಿ ನೋಂದಣಿ. ಪ್ರದರ್ಶಕರಾಗಿ ನೋಂದಣಿ. ಶಾಪಿಂಗ್ ಫೆಸ್ಟ್ ತೆರೆಯಿರಿ. ಸ್ಥಳ ಎಲ್ಲಿದೆ. ಈ ಪುಟ ಓದಿ. ದೊಡ್ಡ ಅಕ್ಷರ.',
    },
    ml: {
      opening: '%s തുറക്കുന്നു.', openread: '%s തുറക്കുന്നു. ഞാൻ അത് വായിച്ചു കേൾപ്പിക്കാം.',
      listening: 'കേൾക്കുന്നു… ഇപ്പോൾ സംസാരിക്കൂ.', notUnderstood: 'ക്ഷമിക്കണം, മനസ്സിലായില്ല. “സഹായം” എന്ന് പറയൂ.',
      micAgain: "സംസാരിക്കൂ", micStop: "കേൾക്കുന്നത് നിർത്തുക",
      speakAgain: "വീണ്ടും സംസാരിക്കാൻ മൈക്ക് അമർത്തൂ, അല്ലെങ്കിൽ താഴെ ടൈപ്പ് ചെയ്യൂ.",
      reading: 'ഈ പേജ് വായിക്കുന്നു.', stopped: 'നിർത്തി.',
      dates: 'അബിലിറ്റീസ് ഇന്ത്യ എക്സ്പോ 2027, ഏപ്രിൽ പന്ത്രണ്ട് മുതൽ പതിന്നാല് വരെ, ബെംഗളൂരുവിലെ കെ ടി പി ഒ യിൽ നടക്കും.',
      venue: 'വേദി: കെ ടി പി ഒ ഇന്റർനാഷണൽ എക്സിബിഷൻ ആൻഡ് കൺവെൻഷൻ സെന്റർ, ബെംഗളൂരു, കർണാടക.',
      eligibility: 'ആർക്കും പങ്കെടുക്കാം. രജിസ്ട്രേഷന് പതിനഞ്ച് വിഭാഗങ്ങളുണ്ട്. ഞാൻ രജിസ്ട്രേഷൻ പേജ് തുറക്കുന്നു.',
      help: 'നിങ്ങൾക്ക് പറയാം: സന്ദർശകനായി രജിസ്റ്റർ ചെയ്യണം. എക്സിബിറ്റർ ആയി രജിസ്റ്റർ ചെയ്യണം. ഷോപ്പിംഗ് ഫെസ്റ്റ് തുറക്കൂ. വേദി എവിടെയാണ്. ഈ പേജ് വായിക്കൂ.',
    },
    ta: {
      opening: '%s திறக்கிறது.', openread: '%s திறக்கிறது. நான் அதை வாசித்துக் காட்டுகிறேன்.',
      listening: 'கேட்கிறேன்… இப்போது பேசுங்கள்.', notUnderstood: 'மன்னிக்கவும், புரியவில்லை. “உதவி” என்று சொல்லுங்கள்.',
      micAgain: "பேசுங்கள்", micStop: "கேட்பதை நிறுத்து",
      speakAgain: "மீண்டும் பேச மைக்கை அழுத்தவும், அல்லது கீழே தட்டச்சு செய்யவும்.",
      reading: 'இந்தப் பக்கத்தை வாசிக்கிறேன்.', stopped: 'நிறுத்தப்பட்டது.',
      dates: 'அபிலிட்டீஸ் இந்தியா எக்ஸ்போ 2027, ஏப்ரல் பன்னிரண்டு முதல் பதினான்கு வரை, பெங்களூரு கே டி பி ஓ வில் நடைபெறும்.',
      venue: 'இடம்: கே டி பி ஓ இன்டர்நேஷனல் எக்ஸிபிஷன் அண்ட் கன்வென்ஷன் சென்டர், பெங்களூரு, கர்நாடகா.',
      eligibility: 'யார் வேண்டுமானாலும் கலந்துகொள்ளலாம். பதிவுக்கு பதினைந்து பிரிவுகள் உள்ளன. பதிவுப் பக்கத்தைத் திறக்கிறேன்.',
      help: 'நீங்கள் சொல்லலாம்: பார்வையாளராகப் பதிவு செய்ய வேண்டும். கண்காட்சியாளராகப் பதிவு. ஷாப்பிங் ஃபெஸ்ட் திறக்கவும். இடம் எங்கே. இந்தப் பக்கத்தை வாசி.',
    },
    te: {
      opening: '%s తెరుస్తున్నాను.', openread: '%s తెరుస్తున్నాను. నేను దానిని చదివి వినిపిస్తాను.',
      listening: 'వింటున్నాను… ఇప్పుడు మాట్లాడండి.', notUnderstood: 'క్షమించండి, నాకు అర్థం కాలేదు. “సహాయం” అని చెప్పండి.',
      micAgain: "మాట్లాడండి", micStop: "వినడం ఆపు",
      speakAgain: "మళ్లీ మాట్లాడటానికి మైక్ నొక్కండి, లేదా క్రింద టైప్ చేయండి.",
      reading: 'ఈ పేజీని చదువుతున్నాను.', stopped: 'ఆపివేయబడింది.',
      dates: 'ఎబిలిటీస్ ఇండియా ఎక్స్‌పో 2027, ఏప్రిల్ పన్నెండు నుండి పద్నాలుగు వరకు, బెంగళూరులోని కె టి పి ఓ లో జరుగుతుంది.',
      venue: 'వేదిక: కె టి పి ఓ ఇంటర్నేషనల్ ఎగ్జిబిషన్ అండ్ కన్వెన్షన్ సెంటర్, బెంగళూరు, కర్ణాటక.',
      eligibility: 'ఎవరైనా పాల్గొనవచ్చు. నమోదుకు పదిహేను విభాగాలు ఉన్నాయి. నేను నమోదు పేజీని తెరుస్తున్నాను.',
      help: 'మీరు ఇలా చెప్పవచ్చు: సందర్శకుడిగా నమోదు చేయాలి. ఎగ్జిబిటర్‌గా నమోదు. షాపింగ్ ఫెస్ట్ తెరవండి. వేదిక ఎక్కడ ఉంది. ఈ పేజీని చదవండి.',
    },
  };
  function chosenLang() {
    var s = null;
    try { s = localStorage.getItem('aie-lang'); } catch (e) {}
    if (s && SAY[s]) return s;
    var l = (document.documentElement.lang || 'en').slice(0, 2);
    return SAY[l] ? l : 'en';
  }
  function say(key, arg) {
    var p = SAY[chosenLang()] || SAY.en;
    var s = p[key] || SAY.en[key] || '';
    return arg ? s.replace('%s', arg) : s;
  }

  function show(msg) { stat.textContent = msg; }
  function speak(msg) { try { return window.aieSpeak ? window.aieSpeak(msg) : null; } catch (e) { return null; } }
  function done(msg) { show(msg); speak(msg); }

  /* Navigate, and when `read` is set ask the next page to read itself out loud on arrival. */
  function go(path, what, read) {
    var msg = say(read ? 'openread' : 'opening', what);
    show(msg);
    try {
      sessionStorage.removeItem('aie-speak');           // read from the top, not from a saved position
      if (read) sessionStorage.setItem('aie-autoread', '1');
      /* Keep the voice panel open on the page we are about to open, so the visitor can give the next
         command straight away instead of reopening it from the menu. */
      sessionStorage.setItem('aie-voice-open', '1');
    } catch (e) {}
    var u = speak(msg), fired = false;
    var fire = function () { if (!fired) { fired = true; location.href = path; } };
    if (u) u.onend = fire;
    setTimeout(fire, read ? 3200 : 2500);
  }

  /* Display commands: they press the same buttons as the Accessibility Tools panel, so choices are remembered */
  function press(sel) { var b = document.querySelector(sel); if (b) { b.click(); return true; } return false; }
  function textStep(dir) {
    var cur = +(document.documentElement.getAttribute('data-a11y-text') || 0), next = Math.max(0, Math.min(3, cur + dir));
    press('[data-text="' + next + '"]');
    return next === cur ? (dir > 0 ? 'Text is already at the largest size.' : 'Text is already at the standard size.') : (dir > 0 ? 'Text made bigger.' : 'Text made smaller.');
  }
  function toggleTo(name, on) { var b = document.querySelector('[data-toggle="' + name + '"]'); if (b && (b.getAttribute('aria-pressed') === 'true') !== on) b.click(); }

  /* Spoken languages. Both the pattern and the lookup are built from AIE_LANGS, so a language
     added to i18n/languages.js can be asked for out loud the moment it appears in the menu -
     "change the language to Bengali", or just its own name in its own script. Longest name
     first, so "Mizo tawng" wins over "Mizo". Names in Latin letters are fenced with word
     boundaries; names in Indic scripts are not, because to JavaScript every letter of those
     scripts is a non-word character, and a \b beside one would stop it matching at all. */
  var LANGWORDS = {}, LANGRE = null;
  (function () {
    var EXTRA = { 'हिंदी': 'hi', 'oriya': 'or', 'odiya': 'or', 'bangla': 'bn', 'meitei': 'mni-Mtei', 'panjabi': 'pa', 'sanskrit language': 'sa' };
    AIE_LANGS.forEach(function (l) {
      var words = [l.english, l.native];
      /* A name carrying a second one in brackets - "Manipuri (Meiteilon)" - answers to either
         half on its own, which is how people actually say it. */
      var par = l.english.match(/^(.*?)\s*\((.*)\)\s*$/);
      if (par) words.push(par[1], par[2]);
      words.forEach(function (w) {
        w = String(w || '').trim().toLowerCase();
        if (w && !LANGWORDS[w]) LANGWORDS[w] = l.code;
      });
    });
    Object.keys(EXTRA).forEach(function (k) { if (NAMES_HAS(EXTRA[k])) LANGWORDS[k] = EXTRA[k]; });
    function NAMES_HAS(code) { for (var i = 0; i < AIE_LANGS.length; i++) if (AIE_LANGS[i].code === code) return true; return false; }
    var alts = Object.keys(LANGWORDS).sort(function (a, b) { return b.length - a.length; }).map(function (k) {
      var esc = k.replace(/[()]/g, '\\$&');
      return /^[a-z0-9 ]+$/.test(k) ? '\\b' + esc + '\\b' : esc;
    });
    LANGRE = new RegExp('(' + alts.join('|') + ')', 'i');
  })();

  var lastSaid = '';
  var DISPLAY_COMMANDS = [
    [/black (and|&|n) white|black ?& ?white|grey ?scale|gray ?scale|monochrome|no colou?rs?|colou?rless/i, function () { press('[data-cv="mono"]'); done('Black and white is on. Say “normal colours” to undo.'); }],
    [/red.?green|protan|deutan|colou?r ?blind/i, function () { press('[data-cv="rg"]'); done('Red–green safe colours are on.'); }],
    [/blue.?yellow|tritan/i, function () { press('[data-cv="by"]'); done('Blue–yellow safe colours are on.'); }],
    [/(normal|standard|original|default|full) colou?rs?|colou?rs? (back|on)|remove black/i, function () { press('[data-cv=""]'); done('Standard colours are back.'); }],
    [/(increase|bigger|larger|enlarge|zoom in|big|large).{0,12}(text|font|letters|size)|(text|font|letters).{0,12}(bigger|larger|increase|big|large)|zoom in/i, function () { done(textStep(1)); }],
    [/(decrease|smaller|reduce|zoom out|small).{0,12}(text|font|letters|size)|(text|font|letters).{0,12}(smaller|decrease|small)|zoom out/i, function () { done(textStep(-1)); }],
    [/(normal|standard|default|reset).{0,8}(text|font) ?size/i, function () { press('[data-text="0"]'); done('Text is back to the standard size.'); }],
    [/high contrast|more contrast|(increase|turn on).{0,10}contrast/i, function () { toggleTo('contrast', true); done('High contrast is on.'); }],
    [/(normal|less|turn off|remove|low).{0,10}contrast|contrast off/i, function () { toggleTo('contrast', false); done('High contrast is off.'); }],
    [/spacing|space between/i, function () { var on = !/(less|normal|remove|off)/i.test(lastSaid); toggleTo('spacing', on); done(on ? 'Extra spacing is on.' : 'Extra spacing is off.'); }],
    [/underline/i, function () { toggleTo('links', true); done('All links are underlined.'); }],
    [/(stop|reduce|no|less) (motion|animation)|animations? off/i, function () { toggleTo('motion', true); done('Animations are reduced.'); }],
    [/simpl(e|ified)|easy (view|read)/i, function () { toggleTo('simple', true); done('Simplified reading view is on.'); }],
    [/reset|undo all|default settings|back to normal/i, function () { press('[data-a11y-reset]'); press('[data-cv=""]'); done('All display settings are reset.'); }],
    [/accessibility (tools|options|settings|panel)|open (the )?tools/i, function () { press('[data-a11y-open]'); show('Accessibility Tools opened.'); }],
    [/(scroll|go|move) down|next section/i, function () { window.scrollBy({ top: innerHeight * 0.8 }); done('Scrolled down.'); }],
    [/(scroll|go|move) up|previous section/i, function () { window.scrollBy({ top: -innerHeight * 0.8 }); done('Scrolled up.'); }],
    [/(go to |back to )?(the )?top$/i, function () { window.scrollTo(0, 0); done('At the top of the page.'); }],
    [/go back|previous page/i, function () { done('Going back.'); setTimeout(function () { history.back(); }, 600); }],
    [LANGRE, function () {
      var hit = lastSaid.match(LANGRE);
      var code = hit ? LANGWORDS[hit[1].toLowerCase()] : null;
      if (!code) { done('Sorry, I did not catch which language.'); return; }
      /* Store the choice immediately so the very next thing the assistant says is already in that
         language — the page translation lands a moment later and root.lang follows then. */
      try { localStorage.setItem('aie-lang', code === 'en' ? '' : code); } catch (e) {}
      if (code === 'en') { try { localStorage.removeItem('aie-lang'); } catch (e) {} }
      press('[data-lang="' + code + '"]');
      setTimeout(function () { done(say('listening')); }, 400);
    }],
  ];

  /* ---------------- intents ----------------
     `score` decides, not position. A specific category must outrank the generic "register". */
  var INTENTS = [
    /* registration categories */
    { s: 90, re: /(exhibit|exibit|stall|booth)\w*/i, path: '/programs/exhibitor/', name: 'exhibitor registration', read: true },
    { s: 90, re: /job ?seeker|seeking (a )?job|looking for (a )?job|want (a )?job|need (a )?job/i, path: '/programs/job-seeker/', name: 'job seeker registration', read: true },
    { s: 90, re: /employer|hiring|recruit\w*|post (a )?vacanc/i, path: '/programs/employer/', name: 'employer registration', read: true },
    { s: 88, re: /sponsor\w*|associate with/i, path: '/programs/sponsor/', name: 'sponsor enquiry', read: true },
    /* Ahead of the Cultural Fest intent on purpose: "fashion show" also matches nothing there,
       but "I want to be on stage in the fashion show" matches both, and this is the specific one.
       Score decides, not position (see the note above this list). */
    { s: 89, re: /fashion ?show|ramp ?walk|walk the ramp|model(l?ing)?\b/i, path: '/programs/fashion-show-model/', name: 'Fashion Show registration', read: true },
    { s: 88, re: /(cultural|perform\w*|dance|sing|music|stage)/i, path: '/programs/cultural-fest-performer/', name: 'Cultural Fest performer registration', read: true },
    { s: 88, re: /short ?film|film ?entry|documentar/i, path: '/programs/short-film-entry/', name: 'Short Film Fest entry', read: true },
    { s: 86, re: /achievement award|nominate|nomination/i, path: '/programs/achievement-award/', name: 'Achievement Award nomination', read: true },
    { s: 86, re: /(assistive|technolog\w*|innovation|invent\w*) award/i, path: '/programs/assistive-technology-award/', name: 'Assistive Technology Award entry', read: true },
    { s: 86, re: /matrimon\w*|life partner|marriage/i, path: '/programs/matrimonial-meet/', name: 'Matrimonial Meet registration', read: true },
    { s: 84, re: /seminar\w* ?(delegate)?|delegate/i, path: '/programs/seminar-delegate/', name: 'seminar delegate registration', read: true },
    { s: 84, re: /workshop/i, path: '/programs/workshop/', name: 'workshop registration', read: true },
    { s: 84, re: /business ?meet|b2b/i, path: '/programs/business-meet/', name: 'Business Meet registration', read: true },
    { s: 82, re: /visitor|visit(ing)?\b|entry|attend|come to the expo/i, path: '/programs/visitor/', name: 'visitor registration', read: true },

    /* experiences */
    { s: 80, re: /shopping ?fest|buy|products? made|handicraft|handmade/i, path: '/expo/shopping-fest/', name: 'the Shopping Fest', read: true },
    { s: 80, re: /job ?fair/i, path: '/expo/job-fair/', name: 'the Job Fair', read: true },
    { s: 80, re: /accessible tourism|tourism fest|travel|holiday/i, path: '/expo/accessible-tourism-fest/', name: 'the Accessible Tourism Fest', read: true },
    { s: 80, re: /medical tourism|ayurveda|homeopath|naturopath|treatment/i, path: '/expo/medical-tourism-fest/', name: 'the Medical Tourism Fest', read: true },
    { s: 78, re: /assistive tech\w*|wheelchair|hearing aid|braille|mobility device|robotics/i, path: '/expo/assistive-technology-fest/', name: 'the Assistive Technology Fest', read: true },
    { s: 78, re: /elder\w*|senior|old age|care ?giver/i, path: '/expo/elderly-services/', name: 'Elderly Services', read: true },
    { s: 76, re: /free service|personal care|sign language|medical service|rest ?room/i, path: '/expo/services/', name: 'the free services', read: true },
    { s: 74, re: /award/i, path: '/expo/awards/', name: 'the Awards', read: true },

    /* information pages */
    /* Above the exhibitor rule: its /stall/ also matches 'stall grant'. */
    { s: 95, re: /msme|stall grant|subsid/i, path: '/msme-stall-grant/', name: 'the MSME Stall Grant', read: true },
    { s: 68, re: /ambassador|boniface|prabhu|vaikom|vijayalakshmi/i, path: '/ambassadors/', name: 'our ambassadors', read: true },
    { s: 66, re: /gallery|photo|picture/i, path: '/gallery/', name: 'the gallery' },
    { s: 66, re: /media|press|journalist|coverage/i, path: '/media/', name: 'media coverage', read: true },
    { s: 64, re: /international expo|delhi|pragati|2027/i, path: '/international-expo/', name: 'the International Expo 2027', read: true },
    { s: 62, re: /about|founder|simon|walshal|story/i, path: '/about/', name: 'about us', read: true },
    { s: 62, re: /faq|question|frequently/i, path: '/faq/', name: 'the frequently asked questions', read: true },
    { s: 60, re: /contact|call|phone|email|reach you/i, path: '/contact/', name: 'contact', read: true },
    { s: 60, re: /accessib\w*|support|help desk|assistance/i, path: '/accessibility/', name: 'accessibility', read: true },
    { s: 58, re: /refund|cancel/i, path: '/refund/', name: 'the refund policy', read: true },
    { s: 56, re: /privacy|data|personal information/i, path: '/privacy/', name: 'the privacy policy', read: true },
    { s: 50, re: /who visits|visitor profile|which people/i, path: '/visitors/', name: 'who visits', read: true },

    /* generic — deliberately low, so any specific intent above beats it */
    { s: 20, re: /regist\w*|ticket|book|sign ?up|take part|participat\w*|पंजीकरण|रजिस्टर|ನೋಂದಣಿ|രജിസ്റ്റർ|பதிவு|నమోదు/i, path: '/programs/', name: 'Programs and Registration', read: true },
    { s: 15, re: /home|start|main page/i, path: '/', name: 'the home page' },
  ];

  /* Spoken answers that do not navigate. */
  var ANSWERS = [
    { s: 95, re: /eligib\w*|who can (take part|join|register|attend)|am i allowed|qualif\w*/i, fn: function () { done(say('eligibility')); setTimeout(function () { go('/programs/', 'Programs and Registration', true); }, 5200); } },
    { s: 92, re: /when is|what date|which date|how many days|dates?\b|timing|what time|open\w* hours/i, fn: function () { done(say('dates')); } },
    { s: 92, re: /where is|venue|location|address|how (do i|to) (get|reach)|direction|map/i, fn: function () {
        done(say('venue'));
        setTimeout(function () { window.open('https://www.google.com/maps/search/?api=1&query=KTPO+International+Exhibition+and+Convention+Centre+Bengaluru', '_blank'); }, 4200);
      } },
    { s: 98, re: /read (this|the) page|read it|read aloud|read out|listen to (this|the) page/i, fn: function () {
        try { sessionStorage.removeItem('aie-speak'); } catch (e) {}
        var b = document.querySelector('[data-speak]'); if (b) b.click(); show(say('reading'));
      } },
    { s: 98, re: /\b(stop|quiet|silence|be quiet)\b/i, fn: function () { if (window.speechSynthesis) speechSynthesis.cancel(); show(say('stopped')); } },
    /* Anchored: 'help me find it' is a request for something else, not a request for the help text. */
    { s: 96, re: /^(help|options|what can i (say|ask|do)|what can you do|how does this work)\b[\s?.!]*$/i, fn: function () { done(say('help')); } },
  ];

  /* Page index, fetched once on first use: lets any page title be reached by voice without
     hard-coding it here, and keeps the list in step with the build. */
  var PAGES = null, pagesTried = false;
  function loadPages() {
    if (pagesTried) return; pagesTried = true;
    try {
      fetch('/pages.json').then(function (r) { return r.json(); })
        .then(function (j) { if (Array.isArray(j)) PAGES = j.filter(function (p) { return !p.noindex; }); })
        .catch(function () {});
    } catch (e) {}
  }

  var STOP = /^(a|an|the|i|to|of|on|in|at|is|it|me|my|we|you|want|would|like|please|open|show|tell|about|go|and|for|can|could|how|do|does|know|find|help|get|take|part|page|this|that|there|here|with|more|some|them|they)$/;
  function fuzzyPage(said) {
    if (!PAGES) return null;
    var words = said.toLowerCase().split(/[^a-z0-9ऀ-ൿ]+/).filter(function (w) { return w.length > 2 && !STOP.test(w); });
    if (!words.length) return null;
    var best = null, bestScore = 0;
    for (var i = 0; i < PAGES.length; i++) {
      var hay = (PAGES[i].title + ' ' + (PAGES[i].description || '')).toLowerCase(), sc = 0;
      for (var w = 0; w < words.length; w++) if (hay.indexOf(words[w]) > -1) sc++;
      if (sc > bestScore) { bestScore = sc; best = PAGES[i]; }
    }
    return bestScore >= 2 ? best : null;
  }

  /* ---------------- understanding the other five languages ----------------
     When the visitor picks Telugu, rec.lang becomes te-IN and the browser returns TELUGU TEXT.
     Every table below this point is written in English, so nothing matched and the assistant
     answered "Sorry, I did not understand" to perfectly good Telugu — including the request to
     switch back to English, which left the visitor stuck in a language they had only wanted to try.

     Rather than translate every intent table five times, each recognised native word ADDS its
     English equivalent to the string used for matching. "నేను విజిటర్‌గా రిజిస్టర్ చేయించాలనుకుంటున్నాను"
     becomes "…  visitor register", which the existing English rules already understand. The text
     SHOWN to the visitor stays exactly what they said.

     Indian speech services usually write English loanwords phonetically in the local script
     ("విజిటర్", "ರಿಜಿಸ್ಟರ್"), so both the loanword and the native word are listed.

     NOTE ON \b: JavaScript's word boundary is defined by [A-Za-z0-9_], so it never fires next to
     an Indic letter — /\bతెలుగు\b/ cannot match " తెలుగు". That is why the language command failed
     for every non-Latin script. Nothing here uses \b.
     MACHINE-ASSISTED STRINGS — awaiting organiser review, like the spoken replies above. */
  var TRANSLATE = [
    /* --- the languages themselves, so switching works from inside any of them --- */
    [/इंग्लिश|अंग्रेज़ी|अंग्रेजी|ಇಂಗ್ಲಿಷ|ಆಂಗ್ಲ|ഇംഗ്ലീഷ|ആംഗലേയ|ஆங்கில|இங்கிலீஷ்|ఇంగ్లీష|ఆంగ్ల/, 'english'],
    [/हिन्दी|हिंदी|ಹಿಂದಿ|ഹിന്ദി|இந்தி|హిందీ/, 'hindi'],
    [/ಕನ್ನಡ|कन्नड़|കന്നഡ|கன்னட|కన్నడ/, 'kannada'],
    [/മലയാളം|मलयालम|ಮಲಯಾಳಂ|மலையாள|మలయాళం/, 'malayalam'],
    [/தமிழ்|तमिल|ತಮಿಳು|തമിഴ്|తమిళం/, 'tamil'],
    [/తెలుగు|तेलुगु|ತೆಲುಗು|തെലുങ്ക്|தெலுங்கு/, 'telugu'],

    /* --- taking part --- */
    [/विज़िटर|विजिटर|आगंतुक|दर्शक|ವಿಸಿಟರ|ಸಂದರ್ಶಕ|വിസിറ്റ|സന്ദർശക|விசிட்டர|பார்வையாளர|విజిటర|సందర్శక/, 'visitor'],
    [/रजिस्टर|पंजीकरण|पंजीयन|ರಿಜಿಸ್ಟರ|ನೋಂದಣಿ|രജിസ്റ്റ|രജിസ്ട്രേഷ|ரிஜிஸ்டர|பதிவு|రిజిస్టర|నమోదు/, 'register'],
    [/प्रदर्शक|एग्ज़िबिटर|स्टॉल|ಪ್ರದರ್ಶಕ|ಸ್ಟಾಲ್|പ്രദർശക|സ്റ്റാൾ|கண்காட்சி|ஸ்டால்|ఎగ్జిబిటర్|ప్రదర్శన|స్టాల్/, 'exhibitor stall'],
    [/नौकरी|रोज़गार|रोजगार|ಉದ್ಯೋಗ|ಕೆಲಸ|ജോലി|വേലை|வேலை|ఉద్యోగ/, 'job seeker'],   /* 'job' alone matches no intent: the job-seeker rule needs 'job seeker' or 'want a job'. Someone saying just "I need work" in their own language is looking for one; an employer says so with the words on the line below. */
    [/नियोक्ता|एम्प्लॉयर|ಉದ್ಯೋಗದಾತ|തൊഴിലുടമ|முதலாளி|యజమాని|ఎంప్లాయర్/, 'employer'],
    [/सेमिनार|ಸೆಮಿನಾರ್|സെമിനാർ|கருத்தரங்|செமினார்|సెమినార్/, 'seminar'],
    [/वर्कशॉप|कार्यशाला|ಕಾರ್ಯಾಗಾರ|ವರ್ಕ್|ശിൽപശാല|വർക്ക്|பட்டறை|వర్క్‌షాప్|వర్క్ షాప్/, 'workshop'],
    [/सांस्कृतिक|नृत्य|संगीत|डांस|ಸಾಂಸ್ಕೃತಿಕ|ನೃತ್ಯ|ಸಂಗೀತ|സാംസ്കാരിക|നൃത്ത|സംഗീത|கலாச்சார|நடன|இசை|సాంస్కృతిక|నృత్య|సంగీత|డ్యాన్స్/, 'cultural dance music'],
    [/विवाह|शादी|मैट्रिमोनियल|ವಿವಾಹ|ಮದುವೆ|വിവാഹ|മാട്രിമോണി|திருமண|மேட்ரிமோனி|వివాహ|పెళ్లి|మ్యాట్రిమోని/, 'matrimonial'],
    [/नामांकन|नॉमिनेशन|अचीवमेंट|ನಾಮನಿರ್ದೇಶನ|ಸಾಧನೆ|നാമനിർദ്ദേശ|നേട്ട|பரிந்துரை|சாதனை|నామినేష|అచీవ్‌మెంట్|అచీవ్ మెంట్|సాధన/, 'achievement award nomination'],
    [/पुरस्कार|अवार्ड|ಪ್ರಶಸ್ತಿ|ಅವಾರ್ಡ್|പുരസ്കാര|അവാർഡ്|விருது|అవార్డు|పురస్కార/, 'award'],
    [/फिल्म|चलचित्र|ಚಲನಚಿತ್ರ|ಫಿಲ್ಮ್|ചലച്ചിത്ര|ഫിലിം|திரைப்பட|சினிமா|సినిమా|చిత్ర|ఫిల్మ్/, 'film'],
    [/प्रायोजक|स्पॉन्सर|ಪ್ರಾಯೋಜಕ|സ്പോൺസർ|ஸ்பான்சர்|స్పాన్సర్/, 'sponsor'],
    [/खरीद|शॉपिंग|ಶಾಪಿಂಗ್|ഷോപ്പിംഗ്|ஷாப்பிங்|షాపింగ్/, 'shopping'],
    [/बुज़ुर्ग|बुजुर्ग|वरिष्ठ|ಹಿರಿಯ|മുതിർന്ന|முதியோர்|వృద్ధ|సీనియర్/, 'elderly'],

    /* --- questions --- */
    [/कहाँ|कहां|स्थान|ಎಲ್ಲಿ|ಸ್ಥಳ|എവിടെ|സ്ഥലം|எங்கே|இடம்|ఎక్కడ|వేదిక|ప్రదేశం/, 'where venue'],
    [/कब|तारीख|दिनांक|ಯಾವಾಗ|ದಿನಾಂಕ|എപ്പോൾ|തീയതി|எப்போது|தேதி|ఎప్పుడు|తేదీ/, 'when date'],
    [/मदद|सहायता|ಸಹಾಯ|സഹായം|உதவி|సహాయం|హెల్ప్/, 'help'],
    [/पढ़|पढ़कर|ಓದು|വായിക്ക|படி|చదవ|చదువు/, 'read'],
    [/रोक|बंद|ನಿಲ್ಲಿಸು|നിർത്ത|நிறுத்து|ఆపు|ఆపండి/, 'stop'],
    [/कीमत|शुल्क|ಶುಲ್ಕ|ಬೆಲೆ|ഫീസ്|കട്ടണം|கட்டணம்|ఫీజు|రుసుము/, 'fee price'],
    [/संपर्क|फ़ोन|फोन|ಸಂಪರ್ಕ|ಫೋನ್|ബന്ധപ്പെടുക|ഫോൺ|தொடர்பு|தொலைபேசி|సంప్రదించ|ఫోన్/, 'contact phone'],
  ];

  /* Returns the spoken text with an English hint appended for every native word recognised.
     Appends rather than replaces, so a sentence mixing English and Telugu still matches on both. */
  function augment(said) {
    var hints = [];
    for (var i = 0; i < TRANSLATE.length; i++) {
      if (TRANSLATE[i][0].test(said)) hints.push(TRANSLATE[i][1]);
    }
    /* "I am an employer and I need staff" names a job in most of these languages, so both hints
       fire and the job-seeker rule — listed first at the same score — would win. An employer is
       the more specific thing to have said, so it removes the job-seeker hint. */
    if (hints.indexOf('employer') > -1) {
      hints = hints.filter(function (h) { return h !== 'job seeker'; });
    }
    return hints.length ? said + ' ' + hints.join(' ') : said;
  }

  function handle(text) {
    var spoken = String(text || '').trim();
    if (!spoken) return;
    heard.textContent = '“' + spoken + '”';   // the visitor sees their own words, not the hints
    var said = augment(spoken);
    lastSaid = said;
    loadPages();

    /* Display and language commands first: they act on this page and never navigate. */
    for (var d = 0; d < DISPLAY_COMMANDS.length; d++) {
      if (DISPLAY_COMMANDS[d][0].test(said)) { DISPLAY_COMMANDS[d][1](); return; }
    }

    /* Best match across spoken answers and page intents — highest score wins, not first listed. */
    var bestFn = null, bestGo = null, best = 0;
    for (var a = 0; a < ANSWERS.length; a++) if (ANSWERS[a].s > best && ANSWERS[a].re.test(said)) { best = ANSWERS[a].s; bestFn = ANSWERS[a].fn; bestGo = null; }
    for (var n = 0; n < INTENTS.length; n++) if (INTENTS[n].s > best && INTENTS[n].re.test(said)) { best = INTENTS[n].s; bestGo = INTENTS[n]; bestFn = null; }
    if (bestFn) { bestFn(); return; }
    if (bestGo) { go(bestGo.path, bestGo.name, !!bestGo.read); return; }

    var p = fuzzyPage(said);
    if (p) { go(p.path, p.title.split(/[|—–]/)[0].trim(), true); return; }

    show(say('notUnderstood'));
    speak(say('notUnderstood'));
  }
  window.aieVoice = handle; // used by automated tests and the typed box

  var rec = null, on = false;
  if (SR) {
    rec = new SR(); rec.interimResults = true; rec.maxAlternatives = 1; rec.continuous = false;
    rec.onstart = function () { on = true; btn.setAttribute('aria-pressed', 'true'); show(say('listening')); };
    rec.onresult = function (e) {
      var r = e.results[e.results.length - 1], text = r[0].transcript;
      heard.textContent = '“' + text + '”';
      if (r.isFinal) handle(text);
    };
    rec.onerror = function (e) {
      var m = { 'not-allowed': 'Microphone is off for this site. Turn it on from the icon at the left of the address bar.', 'service-not-allowed': 'Microphone is blocked for this site.',
        'no-speech': 'I did not hear anything. Press the mic and try again.', 'audio-capture': 'No microphone was found on this device.',
        'network': 'Voice service is not reachable right now. You can type instead.', 'aborted': 'Stopped listening.' }[e.error] || ('Voice error: ' + e.error + '. Please type your request below.');
      show(m);
    };
    rec.onend = function () { on = false; mark(false); if (stat.textContent === say('listening')) show(say('speakAgain')); };
  }
  /* Both mics — the one in the dock and the big one in the panel — show the same state. */
  var micBtn = panel.querySelector('[data-vmic]'), micLabel = panel.querySelector('[data-vmic-label]');
  function mark(listening) {
    btn.setAttribute('aria-pressed', listening ? 'true' : 'false');
    if (micBtn) micBtn.setAttribute('aria-pressed', listening ? 'true' : 'false');
    if (micLabel) micLabel.textContent = listening ? say('micStop') : say('micAgain');
    if (micBtn) micBtn.classList.toggle('is-live', !!listening);
  }
  function openPanel() { panel.hidden = false; btn.setAttribute('aria-expanded', 'true'); }
  function closePanel() {
    panel.hidden = true; btn.setAttribute('aria-expanded', 'false');
    try { sessionStorage.removeItem('aie-voice-open'); } catch (e) {}
    if (on && rec) rec.abort();
  }
  function startVoice() {
    openPanel();
    loadPages();
    if (!rec) { show('Voice input is not supported in this browser. Type what you need below.'); input.focus(); return; }
    if (on) { rec.stop(); return; }
    if (window.speechSynthesis) speechSynthesis.cancel();
    /* Listen in the language the visitor chose, so Telugu speech is transcribed as Telugu. */
    var lg = chosenLang();
    rec.lang = (lg === 'en' ? 'en' : lg) + '-IN';
    heard.textContent = '';
    var begin = function () {
      try { rec.start(); clearTimeout(window.__aieRecT); window.__aieRecT = setTimeout(function () { try { rec.stop(); } catch (e) {} }, 9000); }
      catch (err) { show('Could not start the microphone. Please type below.'); }
    };
    // Ask for the microphone first: shows Chrome's permission prompt and detects a missing or blocked mic.
    if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
      show(say('listening'));
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) { stream.getTracks().forEach(function (t) { t.stop(); }); begin(); })
        .catch(function (err) { if (err && err.name === 'NotFoundError') show('No microphone found on this device.'); else begin(); /* let speech recognition ask for the mic itself */ });
    } else begin();
  }
  btn.addEventListener('click', startVoice);
  if (micBtn) micBtn.addEventListener('click', startVoice);
  mark(false);
  /* "Change the language to Telugu" is itself a voice command, so the button that takes the NEXT
     command has to follow the visitor into that language — otherwise the assistant answers in
     Telugu above a button still labelled "Speak". */
  document.addEventListener('aie:langchange', function () { mark(on); });

  /* Carry the conversation across a page change. A command like "open exhibitors" navigates, which
     would otherwise end the session: the visitor lands on a new page with the panel gone and has to
     find the mic in the menu again. The flag below reopens the panel on arrival with the mic ready.
     The mic is NOT auto-started — browsers only allow recording after a gesture in the new document,
     and a page that starts recording by itself would be wrong anyway. */
  window.aieVoiceKeepOpen = function () { try { sessionStorage.setItem('aie-voice-open', '1'); } catch (e) {} };
  var reopen = false;
  try { reopen = sessionStorage.getItem('aie-voice-open') === '1'; } catch (e) {}
  if (reopen) {
    try { sessionStorage.removeItem('aie-voice-open'); } catch (e) {}
    openPanel();
    loadPages();
    show(say('speakAgain'));
    if (micBtn) micBtn.focus();
  }
  panel.querySelector('[data-vclose]').addEventListener('click', function () { closePanel(); btn.focus(); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closePanel(); btn.focus(); } });
  form.addEventListener('submit', function (e) { e.preventDefault(); handle(input.value); });
  document.addEventListener('keydown', function (e) { if (e.altKey && (e.key === 'm' || e.key === 'M')) { e.preventDefault(); btn.click(); } });
})();

/* ===================== VERSION B: read the page on arrival =====================
   Set by the voice assistant before it navigates. Browsers only allow speech after a user gesture
   in THIS document, and the gesture happened on the previous page, so the first attempt can be
   refused silently. If nothing is speaking shortly after, arm a one-shot listener and start on the
   visitor's next tap or key press — and say so on screen, because they may not be able to see it. */
(function () {
  'use strict';
  var want = false;
  try { want = sessionStorage.getItem('aie-autoread') === '1'; } catch (e) {}
  if (!want) return;
  try { sessionStorage.removeItem('aie-autoread'); } catch (e) {}

  var b = document.querySelector('[data-speak]');
  if (!b || !window.speechSynthesis) return;

  function start() { try { b.click(); } catch (e) {} }
  start();

  setTimeout(function () {
    var sp = window.speechSynthesis;
    if (sp.speaking || sp.pending) return;              // it worked
    var live = document.getElementById('live');
    if (live) live.textContent = 'Tap anywhere, or press any key, to hear this page read aloud.';
    var once = function () {
      document.removeEventListener('pointerdown', once, true);
      document.removeEventListener('keydown', once, true);
      start();
    };
    document.addEventListener('pointerdown', once, true);
    document.addEventListener('keydown', once, true);
  }, 1200);
})();

/* ===================== VERSION B: exhibitor zone explorer (search + zone filter) ===================== */
(function () {
  'use strict';
  var box = document.querySelector('[data-explorer]');
  if (!box) return;
  var q = box.querySelector('input[type=search]'), status = box.querySelector('[role=status]'), empty = box.querySelector('[data-empty]');
  var btns = Array.prototype.slice.call(box.querySelectorAll('[data-zone]'));
  var cards = Array.prototype.slice.call(box.querySelectorAll('[data-zid]'));
  var zone = 'all', t;
  function apply() {
    var term = q.value.trim().toLowerCase(), shown = 0, zones = 0;
    btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-zone') === zone)); });
    cards.forEach(function (c) {
      var inZone = zone === 'all' || c.getAttribute('data-zid') === zone, n = 0;
      Array.prototype.forEach.call(c.querySelectorAll('.zchips li'), function (li) {
        var hit = inZone && (!term || li.textContent.toLowerCase().indexOf(term) > -1 || c.querySelector('h3').textContent.toLowerCase().indexOf(term) > -1);
        li.hidden = !hit; li.classList.toggle('is-hit', !!term && hit && li.textContent.toLowerCase().indexOf(term) > -1); if (hit) n++;
      });
      c.hidden = n === 0; c.querySelector('[data-count]').textContent = n; shown += n; if (n) zones++;
    });
    empty.hidden = shown > 0;
    status.textContent = shown ? 'Showing ' + shown + ' categories in ' + zones + (zones === 1 ? ' zone' : ' zones') : 'No categories match';
  }
  btns.forEach(function (b) { b.addEventListener('click', function () { zone = b.getAttribute('data-zone'); apply(); }); });
  q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(apply, 200); });
})();

/* ===================== VERSION B: cards reveal one by one while scrolling ===================== */
(function () {
  var els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { Array.prototype.forEach.call(els, function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -10% 0px' });
  Array.prototype.forEach.call(els, function (e) { io.observe(e); });
})();


/* ===================== VERSION B: cinematic scroll effects (not used in Version A) =====================
   Each section gets its own effect; cards stagger in. Count-up numbers. Light parallax on hero images.
   Everything is skipped when the visitor prefers reduced motion or picks "Reduce motion". */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || root.hasAttribute('data-a11y-motion') || root.hasAttribute('data-a11y-simple');
  if (reduce || !('IntersectionObserver' in window)) return;
  var main = document.querySelector('main'); if (!main) return;

  /* The legal pages get NO reveal effects (reported 10 Nov 2026: "privacy policy, terms and
     conditions and refund policy was too slow loading the content").

     The pages were never slow to load - /terms/ is complete in about 420ms. What was slow was
     SEEING it: 23 elements on /terms/, 19 of them policy cards, each started at opacity 0 and only
     faded in when scrolled into view, over 0.9s with up to 0.88s of stagger on top. On a reference
     document 11,000px long, where someone scrolls fast hunting for a clause, every section fades in
     behind them and the page reads as if it is still loading.

     A privacy policy is a document to be read, not a narrative to be revealed, so it opts out
     entirely and its text is visible the moment the HTML arrives. */
  if (main.querySelector('.pol, .policy')) return;

  var GROUPS = ['.iam > li', '.pgrid > *', '.tcards > li', '.partners > li', '.mosaic > li', '.acc__list > li', '.nband__list > li', '.frows > *',
    '.ptiles > *', '.svc > li', '.ask > *', '.ytl > li', '.trio > *', '.journey-b > li', '.regbtns > li', '.tgrid > *', '.xgrid > *', '.web-a11y li',
    '.facts4 > li', '.fly__grid > li', '.khl > li', '.ksteps > li', '.kdet > li', '.klist > li', '.policy > *', '.faq details', '.kgal > li', '.kout__list > li', '.kwho > li', '.about-c__pics > li', '.why-b > *', '.hl-b > li', '.vgroups > *', '.awards2 > *', '.steps > li'];
  var EFFECTS = ['flip', 'from-left', 'zoom', 'pop', 'curtain', 'from-right'];
  var targets = [];
  GROUPS.forEach(function (sel, gi) {
    var items = Array.prototype.slice.call(main.querySelectorAll(sel));
    if (!items.length) return;
    var fx = EFFECTS[gi % EFFECTS.length];
    items.forEach(function (el, i) {
      var f = fx;
      if (sel === '.frows > *' || sel === '.ytl > li') f = i % 2 ? 'from-right' : 'from-left';   // zig-zag rows
      if (sel === '.mosaic > li' || sel === '.fly__grid > li' || sel === '.about-c__pics > li') f = 'zoom';
      el.setAttribute('data-fx', f);
      el.style.setProperty('--fxd', Math.min(i, 8) * 110 + 'ms');
      targets.push(el);
    });
  });
  Array.prototype.forEach.call(main.querySelectorAll('.sec-head, .motto-c blockquote, .regcard > h2, .bio__text, .venue-b > div, .tech-b > div, .acc > div:first-child, .fly > div:first-child, .about-c > div'), function (el) {
    if (el.hasAttribute('data-fx')) return;
    el.setAttribute('data-fx', el.matches('.sec-head') ? 'wipe' : 'from-left'); targets.push(el);
  });
  Array.prototype.forEach.call(main.querySelectorAll('.venue-b__img, .bio__img, .amb-b figure, .frow__img'), function (el) {
    if (!el.hasAttribute('data-fx')) { el.setAttribute('data-fx', 'curtain'); targets.push(el); }
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('fx-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  targets.forEach(function (t) { io.observe(t); });

  /* ---------------- the reveal must never be able to hide content ----------------
     Every target starts invisible (opacity 0, and the zoom effect also starts at blur(6px)) and is
     shown only when the observer fires. That makes the observer a single point of failure for
     READABILITY, not just for the animation: anything it stops watching stays invisible for good.

     The translator is the obvious way to break it. Google rewrites the page in place and can replace
     the very nodes being observed; a replaced node keeps its data-fx attribute but nobody is
     watching it any more, so it never gets .fx-in and the visitor is left with blurred or blank
     patches that no amount of scrolling or waiting repairs.

     Two guards, both cheap:
       1. After any language change, re-run the pass - reveal whatever is on screen now and start
          watching anything that is still pending.
       2. A backstop timer reveals everything that is still pending a few seconds after load. The
          animation is decoration; the words are not. If anything has gone wrong, the page ends up
          plain rather than empty. */
  function revealPass() {
    var pending = main.querySelectorAll('[data-fx]:not(.fx-in)');
    Array.prototype.forEach.call(pending, function (el) {
      var r = el.getBoundingClientRect();
      var onScreen = r.top < (window.innerHeight || 0) * 1.1 && r.bottom > -40;
      if (onScreen) { el.classList.add('fx-in'); io.unobserve(el); }
      else { try { io.observe(el); } catch (e) {} }   // re-watch nodes the translator may have swapped
    });
  }
  document.addEventListener('aie:langchange', function () {
    /* Google rewrites in bursts; re-check for a few seconds rather than once. */
    var n = 0;
    (function again() { revealPass(); if (++n < 8) setTimeout(again, 700); })();
  });
  /* Backstop: nothing stays invisible, whatever happened. */
  setTimeout(function revealAll() {
    Array.prototype.forEach.call(main.querySelectorAll('[data-fx]:not(.fx-in)'), function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < (window.innerHeight || 0) * 1.1 && r.bottom > -40) { el.classList.add('fx-in'); io.unobserve(el); }
    });
    setTimeout(revealAll, 2500);
  }, 2500);

  /* Count-up numbers in the numbers band (final text stays exactly as written) */
  Array.prototype.forEach.call(document.querySelectorAll('.nband__list b'), function (b) {
    var finalText = b.textContent, n = parseInt(finalText.replace(/[^0-9]/g, ''), 10);
    if (!n) return;
    var obs = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; obs.disconnect();
      var t0 = performance.now(), dur = 1600;
      (function tick(now) {
        var p = Math.min(1, (now - t0) / dur), v = Math.round(n * (1 - Math.pow(1 - p, 3)));
        b.textContent = p < 1 ? v.toLocaleString('en-IN') + '+' : finalText;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
    obs.observe(b);
  });

  /* Gentle parallax on hero images */
  var layers = Array.prototype.slice.call(document.querySelectorAll('.phhero__bg, .phero__pic'));
  if (layers.length) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { var y = window.scrollY; layers.forEach(function (l) { l.style.transform = 'translateY(' + Math.min(y * 0.25, 220) + 'px)'; }); ticking = false; });
    }, { passive: true });
  }

  /* Phones: long paragraphs show 2 lines + "…" and a "Read more" button that opens the full text.
     Not for the motto, forms, FAQ answers or the legal pages. The full text stays in the page for screen readers. */
  var phone = window.matchMedia('(max-width: 860px)');
  function qa(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  /* .fees and .terms are never clamped: prices and the conditions of taking part are the
     reason the visitor is on the page, so they must not sit behind a Read more on a phone. */
  /* .notice and .regsoon are never clamped either: a boxed notice is the one thing on the page
     that must not sit behind a Read more on a phone. */
  var SKIP = '.motto-c, form, .form, details, .pol, .policy, .crumbs, .kicker, .hint, .phhero__credit, .edition-tag, .regbox, .fd, .a11y, .vpanel, .mbar, .nav, .hfacts, .tmeta, .cookie, .fees, .terms, .notice, .regsoon';
  function clampAll() {
    qa('.more-btn').forEach(function (b) { b.parentNode.removeChild(b); });
    qa('.is-clamped, .is-open').forEach(function (p) { p.classList.remove('is-clamped', 'is-open'); });
    if (!phone.matches) return;
    qa('main p').forEach(function (p, i) {
      if (p.closest(SKIP) || !p.offsetParent || p.textContent.trim().length < 90) return;
      /* A paragraph that holds buttons is a row of actions, not prose. Clamping one hides half the
         buttons behind a "Read more" and, because the clamp is a -webkit-box, it also throws away
         the gap between them so the pills end up touching. Seen on /sponsorship/ on a phone,
         16 Nov 2026; the same markup is used on /sponsors/ and the registration pages. */
      if (p.querySelector('.btn')) return;
      var lh = parseFloat(getComputedStyle(p).lineHeight) || 28;
      if (p.scrollHeight <= lh * 2.6) return;            // already 2 lines or less
      if (!p.id) p.id = 'rm-' + i;
      p.classList.add('is-clamped');
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'more-btn';
      b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', p.id);
      b.textContent = 'Read more';
      b.addEventListener('click', function () {
        var open = p.classList.toggle('is-open');
        b.setAttribute('aria-expanded', String(open)); b.textContent = open ? 'Show less' : 'Read more';
      });
      p.addEventListener('click', function (e) { if (!p.classList.contains('is-open') && !e.target.closest('a')) b.click(); });
      p.parentNode.insertBefore(b, p.nextSibling);
    });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(clampAll); else clampAll();
  if (phone.addEventListener) phone.addEventListener('change', clampAll);
  /* Translated text is a different length, so the two-line measurement has to be taken again. The
     translator rewrites the page in batches over a second or two; re-measure twice rather than guess
     when it has finished. */
  document.addEventListener('aie:langchange', function () { setTimeout(clampAll, 600); setTimeout(clampAll, 2000); });
})();

/* ---------- Seminar pass chooser ----------
   The markup ships with every step and every price visible, so the page works with no script.
   This narrows it to the steps that apply and reports the running total. */
(function () {
  var form = document.querySelector('[data-pass-chooser]');
  if (!form) return;
  form.classList.add('is-js');

  var totalEl = form.querySelector('[data-pass-total]');
  var cont = form.querySelector('[data-pass-continue]');
  var catStep = form.querySelector('[data-step="cat"]');
  var durStep = form.querySelector('[data-step="dur"]');
  var summary = document.querySelector('[data-pass-summary]');
  function one(sel) { return form.querySelector(sel); }
  function all(sel) { return Array.prototype.slice.call(form.querySelectorAll(sel)); }

  /* Which rate table applies: VIP has no category, a delegate needs one. */
  function group() {
    var t = one('input[name="ptype"]:checked');
    if (!t) return null;
    if (t.value === 'vip') return 'vip';
    var c = one('input[name="pcat"]:checked');
    return c ? c.value : null;
  }

  function render() {
    var t = one('input[name="ptype"]:checked');
    var isDelegate = !!t && t.value === 'delegate';
    var g = group();

    catStep.hidden = !isDelegate;
    if (!isDelegate) all('input[name="pcat"]').forEach(function (i) { i.checked = false; });
    durStep.hidden = !g;

    all('[data-group]').forEach(function (b) {
      var on = b.getAttribute('data-group') === g;
      b.hidden = !on;
      if (!on) {
        Array.prototype.slice.call(b.querySelectorAll('input')).forEach(function (i) { i.checked = false; });
      }
    });

    var d = one('input[name="pdur"]:checked');
    if (d) {
      /* data-total is only written when the build publishes fee amounts (lib.js SHOW_FEE_AMOUNTS).
         With prices withheld the option still has a label, so report the chosen pass and say where
         the fee appears, rather than printing "total payable null". */
      var amount = d.getAttribute('data-total');
      totalEl.textContent = amount
        ? d.getAttribute('data-label') + ' — total payable ' + amount
        : d.getAttribute('data-label') + ' — the fee is shown on the registration form.';
      totalEl.classList.add('is-set');
      cont.setAttribute('aria-disabled', 'false');
      /* Straight to the booking page when that pass has a link; otherwise down to the
         Register panel, which carries the phone number and email. */
      var book = d.getAttribute('data-book');
      cont.setAttribute('href', book || '#register');
      if (book) { cont.setAttribute('rel', 'noopener'); } else { cont.removeAttribute('rel'); }
      if (summary) summary.textContent = d.getAttribute('data-label') + (amount ? ' · ' + amount : '');
    } else {
      totalEl.textContent = !t ? 'Select a pass type to begin.'
        : (isDelegate && !one('input[name="pcat"]:checked')) ? 'Now choose your category.'
        : 'Now choose a duration.';
      totalEl.classList.remove('is-set');
      cont.setAttribute('aria-disabled', 'true');
      if (summary) summary.textContent = '';
    }
  }

  form.addEventListener('change', render);

  /* Incomplete selection: do not navigate, send focus to the step still to be answered. */
  cont.addEventListener('click', function (e) {
    if (cont.getAttribute('aria-disabled') !== 'true') return;
    e.preventDefault();
    var pending = null;
    all('[data-step]').forEach(function (s) {
      if (pending || s.hidden) return;
      if (!s.querySelector('input:checked')) pending = s;
    });
    if (pending) {
      var first = pending.querySelector('input');
      if (first) first.focus();
      totalEl.textContent = 'Please choose an option in step ' + (pending.querySelector('.pchoose__n') || { textContent: '' }).textContent + ' first.';
    }
  });

  render();
})();


/* ===================== Hero background video (home page only) =====================
   The hero carries no src in the HTML: it is attached here, on window load, and only when
   motion is allowed. A visitor who prefers reduced motion - or who picked "Reduce motion" in
   the accessibility panel - downloads none of it, and hero-ai.jpg lies underneath the whole
   time and is what they see instead.

   MUTED IS NOT OPTIONAL AT THE START. Browsers refuse to autoplay a video with sound, so
   unmuting before the first play() would leave the hero frozen on frame one. It therefore
   starts muted every visit and the sound button turns the audio on afterwards - never the
   other way round, and never remembered across pages: sound that comes back on by itself
   on the next page load is the behaviour people hate most on a website.

   The sound button ships hidden and is revealed only once the film is genuinely playing, so it
   is never a button that does nothing. There is no pause button - the organiser asked for it to
   go on 16 Nov 2026; see build/home-b.js for what that costs and what still stops the film. */
(function () {
  'use strict';
  var v = document.querySelector('.phhero__vid[data-hero-src]');
  if (!v) return;
  var root = document.documentElement;
  var snd = document.querySelector('[data-hero-sound]');
  var ctls = document.querySelector('[data-hero-controls]');
  var sec = v.closest ? v.closest('.phhero') : null;
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (mq.matches || root.hasAttribute('data-a11y-motion') || root.hasAttribute('data-a11y-simple')) return;

  function label(b, text) {
    var t = b && b.querySelector('.phhero__vidbtn-t');
    if (t) t.textContent = text;
  }
  function show(on) {
    if (ctls) ctls.hidden = !on;
  }
  /* Give up on PLAYING the film - but leave the element exactly where it is. It used to hide the
     video and fall back to the photograph behind it; since 17 Nov 2026 there is no photograph,
     and the element itself carries the film's opening frame as its `poster`. Hiding it now would
     strip the hero back to a bare gradient with white text on it. A poster shows for exactly as
     long as the video has no frames of its own, which is the state this function describes, so
     the right thing to do here is nothing but put the sound button away.
     Reached only when the film genuinely cannot play - never for a stall, and never for a first
     play() that the browser merely declined. */
  function fail() {
    show(false);
    if (sec) sec.classList.remove('has-video');
  }

  /* THE PHOTOGRAPH IS HIDDEN ONLY ON `playing`, NOT WHEN THE DOWNLOAD STARTS.
     This is the "image first, then the video" flicker reported on 17 Nov 2026. `has-video`
     sets `visibility: hidden` on the hero photograph; it used to be added inside start(), the
     instant the src was set, so for as long as the film took to produce a first frame - seconds
     on a 9 MB file - the hero had neither picture nor video in it and the bare scrim showed
     through. Waiting for `playing` means the photograph holds the frame until there is
     genuinely something to replace it with, and the CSS cross-fades the two. */
  v.addEventListener('playing', function () {
    if (sec) sec.classList.add('has-video');
    v.classList.add('is-live');
    show(true);
  });

  function start() {
    /* iOS Safari checks the muted PROPERTY, not the attribute, when it decides whether an
       autoplay is allowed. The attribute is in the markup for the no-JS case; this is what
       actually makes the phone play it. playsInline likewise - without it iOS takes the video
       fullscreen instead of playing it in place. */
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.hidden = false;                 // must be in the layout BEFORE play(): iOS will not start a video it is not rendering
    v.preload = 'auto';            // decided to play it, so stop being shy about buffering
    v.src = chooseSrc();
    attempt();
  }

  /* WHICH CUT OF THE FILM THIS VISITOR GETS.
     The master is 9 MB at 1920x1080. On a phone link that is roughly a minute before anything
     moves, which is what was reported on 17 Nov 2026. There is now a 1.70 MB 1280x720 cut of the
     same 13 seconds beside it, and phones get that: 5.3x less to pull down, and still more
     pixels than a 390px-wide hero band can show even at 3x.
     THE TEST IS VIEWPORT WIDTH, NOT A CONNECTION GUESS. 860px is the breakpoint the rest of this
     site already uses to mean "phone", it is the width the small cut was sized for, and unlike
     effectiveType it cannot be wrong about what it is measuring - an earlier attempt to infer
     link speed read a 3 Mbps connection as 1.04 and withheld the film from people who could
     watch it. Desktop is deliberately left on the master: the organiser asked for this to change
     on mobile only, and on broadband the 9 MB arrives in well under a second.

     Measured on the VIEWPORT alone, through the same media query the stylesheet uses, so the
     film matches the layout actually being drawn: if the hero is in its stacked phone form, the
     phone cut is the right file for it. An earlier version also consulted screen.width to catch
     a small device with a zoomed-out viewport; it was removed because screen.width is not
     dependable - headless Chrome reports the host screen rather than the emulated device, which
     quietly handed the small cut to desktop as well. One signal, the one the CSS already trusts. */
  var SMALL_UP_TO = 860;
  function chooseSrc() {
    var small = v.getAttribute('data-hero-src-small');
    if (!small) return v.getAttribute('data-hero-src');
    var phone = window.matchMedia
      ? window.matchMedia('(max-width: ' + SMALL_UP_TO + 'px)').matches
      : (window.innerWidth || 9999) <= SMALL_UP_TO;
    return phone ? small : v.getAttribute('data-hero-src');
  }

  /* A rejected play() is NOT a dead video. On a phone it usually means the browser wants the
     data first, or a power-saving rule is in force for the moment. The old code treated the
     first rejection as fatal and hid the film for the rest of the visit, which is most of why
     it never appeared on mobile. Try again when the browser says it has enough to play, and
     only give up after that. */
  var tries = 0;
  function attempt() {
    var p = v.play();
    if (p && typeof p.catch === 'function') {
      p.catch(function () {
        if (++tries <= 3) v.addEventListener('canplay', attempt, { once: true });
        else fail();
      });
    }
  }

  /* A real, final decoding or network failure - not a stall. MEDIA_ERR_ABORTED is what a
     browser reports when it abandons a fetch it started, which happens routinely on a flaky
     mobile link, so it is not treated as fatal either.

     BEFORE GIVING UP, FALL BACK TO THE MASTER. The small cut was produced by Chrome and is a
     fragmented MP4. Every current phone browser plays that, iOS included - it is the same
     shape of file HLS streams - but it is a newer container than the plain progressive MP4 the
     master is, and it was not possible to test it on a real iPhone from here. So if a browser
     rejects it as unsupported or undecodable, the 9 MB master is tried once instead: slower,
     but it is the file that was already working. Only if THAT fails does the poster stay.
     This costs nothing when the small cut works, which is the normal case. */
  var swapped = false;
  v.addEventListener('error', function () {
    var code = v.error && v.error.code;
    var small = v.getAttribute('data-hero-src-small');
    if (!swapped && small && v.currentSrc && v.currentSrc.indexOf(small) > -1 &&
        (code === 3 /* DECODE */ || code === 4 /* SRC_NOT_SUPPORTED */)) {
      swapped = true; tries = 0;
      v.src = v.getAttribute('data-hero-src');
      return attempt();
    }
    if (code === 3) return fail();
    if (++tries > 3) fail();
  });

  if (snd) {
    snd.addEventListener('click', function () {
      v.muted = !v.muted;
      /* Unmuting a film the browser has stopped by itself - a background tab, a power-saving
         rule - should start it again: the visitor has just asked to hear it, and silence from a
         still frame reads as a broken button. */
      if (!v.muted && v.paused) v.play();
      snd.classList.toggle('is-muted', v.muted);
      label(snd, v.muted ? 'Unmute' : 'Mute');
      var live = document.getElementById('live');
      if (live) live.textContent = v.muted ? 'Video sound off' : 'Video sound on';
    });
  }

  /* WHEN TO FETCH 9 MB, AND WHETHER TO FETCH IT AT ALL.

     NOT ON A LINK THAT CANNOT CARRY IT. The file is 9 MB - about twenty times the rest of the
     home page put together - and on a slow connection it does not become a video, it becomes a
     stutter that competes with the page for the whole visit. Where the browser tells us the
     connection is poor, or the visitor has switched on Data Saver, the photograph is the better
     page and not one byte of film is requested. Measured on a 1.6 Mbps link, 17 Nov 2026: the
     film reached 1.8 seconds of playback in twelve, re-buffering five times.

     NOT ON window.load EITHER, which is what produced the long gap on desktop: load waits for
     every image on the page, so the film could not even begin until everything else had
     finished. It now starts as soon as the hero photograph itself is done - that picture is the
     page's largest contentful paint, so nothing that matters is delayed, and the film begins
     seconds earlier. The 4 s timer is a backstop for a photograph that never fires either
     event, so a cached or broken image cannot strand the video. */
  /* WHO DOES NOT GET THE FILM. Two signals only, and both are the visitor telling us outright:
     Data Saver switched on, and a 2g connection, which at 9 MB would be minutes of download for
     a 13-second clip.

     THE 3g BUCKET USED TO BE IN THIS LIST AND IS NOT ANY MORE (17 Nov 2026, organiser: the hero
     "showing image instead of video"). effectiveType is a rounded guess from recent throughput,
     not a measurement of what the link can do now, and Chrome hands out '3g' freely on
     connections that play a 9 MB clip perfectly well - including, on this machine, one
     reporting downlink 1.55 while the film ran without a stall. A visitor in that bucket got no
     film at all and no way to ask for one, which is a worse failure than a few seconds of
     buffering. 2g and Data Saver stay: those are unambiguous. */
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (conn && (conn.saveData === true || /(^|-)2g$/.test(conn.effectiveType || ''))) return;

  /* WHEN IT STARTS. As soon as the hero photograph is painted - not on window.load, which waits
     for every image on the page and left the photograph sitting there for seconds with the film
     queued behind things nobody is looking at. The photograph is this page largest contentful
     paint and is fetched eagerly, so by the time it is done the page has what it needs and the
     film can have the bandwidth. The timer is a backstop: a cached image may fire no event at
     all, and that must not strand the video.

     WHAT THIS CANNOT FIX is the 9 MB itself. The browser needs roughly a second of video before
     it can show a frame, so on any ordinary link the photograph is still what loads first - it
     is simply there for a shorter time now. The real repair is a smaller file: the same clip at
     2-3 MB would start almost at once. The MP4 is at least already faststart (its moov index is
     in the first 16 KB, checked 17 Nov 2026), so the browser is not made to fetch the whole
     thing before it can begin. */
  var begun = false;
  function begin() { if (begun) return; begun = true; start(); }
  var heroImg = document.querySelector('.phhero__bg img');
  if (!heroImg || heroImg.complete) begin();
  else {
    heroImg.addEventListener('load', begin, { once: true });
    heroImg.addEventListener('error', begin, { once: true });
  }
  setTimeout(begin, 3000);
})();
