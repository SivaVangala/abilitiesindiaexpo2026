/*
 * The languages the website offers.
 *
 * THIS IS THE ONE LIST. build/lib.js draws the switcher and the Accessibility Tools panel from it
 * and writes it into every page as <script id="aie-langs" type="application/json">, which is where
 * assets/js/site.js reads it — so the header menu, the panel and the voice assistant can never
 * disagree about what is on offer. Add a language here and it appears in all three.
 *
 *  published: pages for this language are built (/hi/…). Set by tools/translate.js once a
 *             translation cache exists. It does NOT control whether the language is offered —
 *             every language in this list is offered, and until a cache exists the choice is
 *             served by Google's website translator (see assets/js/site.js).
 *  reviewed:  the organiser has approved the translation. Only reviewed languages get hreflang
 *             tags and are indexable.
 *
 * WIDENED TO ALL OF INDIA, 16 Nov 2026, at the organiser's request. English plus 27 Indian
 * languages: 20 of the 22 in the Eighth Schedule of the Constitution, and seven that are widely
 * spoken without being scheduled — Awadhi, Bhojpuri, Khasi, Kokborok, Marwadi, Mizo and Tulu.
 *
 * TWO SCHEDULED LANGUAGES ARE MISSING AND CANNOT BE ADDED YET: Kashmiri (ks) and Bodo (brx).
 * Google's website translator does not carry them — its list of 249 languages was read from the
 * live widget on 16 Nov 2026 and neither code is in it. A button for either would change the
 * <html lang>, announce that it had switched, and leave the page in English. They go in the moment
 * Google adds them; nothing else here needs to change.
 *
 * Every code below is the value Google's own <select> uses, checked against that same live list,
 * because that value is what the switcher feeds the widget. They are not all two letters:
 * 'gom' is Konkani, 'mni-Mtei' is Manipuri in Meitei Mayek, 'sat' is Santali in Ol Chiki.
 *
 * Order: English first, then alphabetical by English name, which is how a visitor scans a list
 * this long. The native name is what the button shows; the English name sits under it, so a
 * script the visitor's device has no font for still reads as something.
 */
module.exports = [
  { code: 'en', native: 'English', english: 'English', published: true, reviewed: true },
  { code: 'as', native: 'অসমীয়া', english: 'Assamese', published: false, reviewed: false },
  { code: 'awa', native: 'अवधी', english: 'Awadhi', published: false, reviewed: false },
  { code: 'bn', native: 'বাংলা', english: 'Bengali', published: false, reviewed: false },
  { code: 'bho', native: 'भोजपुरी', english: 'Bhojpuri', published: false, reviewed: false },
  { code: 'doi', native: 'डोगरी', english: 'Dogri', published: false, reviewed: false },
  { code: 'gu', native: 'ગુજરાતી', english: 'Gujarati', published: false, reviewed: false },
  { code: 'hi', native: 'हिन्दी', english: 'Hindi', published: true, reviewed: false },
  { code: 'kn', native: 'ಕನ್ನಡ', english: 'Kannada', published: true, reviewed: false },
  { code: 'kha', native: 'Khasi', english: 'Khasi', published: false, reviewed: false },
  { code: 'trp', native: 'Kokborok', english: 'Kokborok', published: false, reviewed: false },
  { code: 'gom', native: 'कोंकणी', english: 'Konkani', published: false, reviewed: false },
  { code: 'mai', native: 'मैथिली', english: 'Maithili', published: false, reviewed: false },
  { code: 'ml', native: 'മലയാളം', english: 'Malayalam', published: true, reviewed: false },
  { code: 'mni-Mtei', native: 'ꯃꯤꯇꯩꯂꯣꯟ', english: 'Manipuri (Meiteilon)', published: false, reviewed: false },
  { code: 'mr', native: 'मराठी', english: 'Marathi', published: false, reviewed: false },
  { code: 'mwr', native: 'मारवाड़ी', english: 'Marwadi', published: false, reviewed: false },
  { code: 'lus', native: 'Mizo ṭawng', english: 'Mizo', published: false, reviewed: false },
  { code: 'ne', native: 'नेपाली', english: 'Nepali', published: false, reviewed: false },
  { code: 'or', native: 'ଓଡ଼ିଆ', english: 'Odia', published: false, reviewed: false },
  { code: 'pa', native: 'ਪੰਜਾਬੀ', english: 'Punjabi', published: false, reviewed: false },
  { code: 'sa', native: 'संस्कृतम्', english: 'Sanskrit', published: false, reviewed: false },
  { code: 'sat', native: 'ᱥᱟᱱᱛᱟᱲᱤ', english: 'Santali', published: false, reviewed: false },
  { code: 'sd', native: 'سنڌي', english: 'Sindhi', published: false, reviewed: false },
  { code: 'ta', native: 'தமிழ்', english: 'Tamil', published: true, reviewed: false },
  { code: 'te', native: 'తెలుగు', english: 'Telugu', published: true, reviewed: false },
  { code: 'tcy', native: 'ತುಳು', english: 'Tulu', published: false, reviewed: false },
  { code: 'ur', native: 'اردو', english: 'Urdu', published: false, reviewed: false },
];
