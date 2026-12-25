// T13.L1 trade examples: approximate windows and schematic links between modern map anchors.
// Historical references and limits: data/history/SOURCES.md.
import * as R from '../../engines/domain/tradeRoutes.js';
import { fmt, esc } from '../../core/dom.js';
import { pair as P } from '../../core/i18n.js';
const b = (en, hi) => ({ en, hi });
const opt = (id, en, hi) => ({ id, en, hi });
export const LAND = { polys: null }; // filled after fetch; the view degrades to a plain grid without it
const COL = { 'indus-mesopotamia': '#b5651d', 'silk-road': '#7b3fa0', 'silk-india-branch': '#a0509f', 'roman-india': '#1f6fb2', barygaza: '#2e8b57', 'bay-of-bengal': '#c0392b' };
const W = 640, Hh = 330;
const year = (v) => R.yearLabel(v);

export const trade = {
  id: 'T13.L1',
  objective: b('Compare source-backed examples of long-distance exchange and broad date windows. Treat the map links and travel arithmetic as classroom models, not recovered routes or historical journey times.', 'दूर-दराज़ के संपर्क के स्रोत-समर्थित उदाहरणों और व्यापक काल-सीमाओं की तुलना करें। मानचित्र की रेखाओं और यात्रा-गणना को कक्षा-मॉडल मानें, खोजे गए मार्ग या ऐतिहासिक यात्रा-समय नहीं।'),
  note: {
    kind: 'reconstruction',
    en: 'Each window is approximate and does not mean a route operated continuously in every year. Lines join modern map anchors; they are not itineraries. The 30 km/day caravan and 120 km/day sea rates are invented comparison assumptions. Straight-leg distances and model-days are arithmetic only—not historical travel-time estimates. Sources: [H1–H6].',
    hi: 'हर काल-सीमा अनुमानित है; इसका अर्थ यह नहीं कि मार्ग हर वर्ष लगातार चला। रेखाएँ आधुनिक मानचित्र-बिंदुओं को जोड़ती हैं; वे यात्रा-वृत्तांत नहीं। कारवाँ के 30 किमी/दिन और समुद्र के 120 किमी/दिन की दरें केवल तुलना हेतु बनाई गई धारणाएँ हैं। सीधी दूरी और मॉडल-दिन केवल गणना हैं—ऐतिहासिक यात्रा-समय के अनुमान नहीं। स्रोत: [H1–H6]।',
  },
  init: () => ({ year: -2000 }),
  controls: [{ id: 'year', type: 'slider', label: b('Selected year (BCE is negative)', 'चुना वर्ष (ई.पू. ऋणात्मक)'), min: -2700, max: 1200, step: 50, fmt: year }],
  view(S) {
    const examples = R.routeExamplesAt(S.year), pj = (c) => R.project(R.CITIES[c], W, Hh);
    let g = `<defs><linearGradient id="tr-sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#cde9fc"/><stop offset="100%" stop-color="#e8f5ff"/></linearGradient></defs><rect class="sea-fill" x="0" y="0" width="${W}" height="${Hh}" style="fill:url(#tr-sea)" rx="8"/>`;
    for (let lon = 30; lon <= 120; lon += 30) { const [x] = R.project({ lat: 0, lon }, W, Hh); g += `<line class="grid" x1="${x}" x2="${x}" y1="0" y2="${Hh}"/><text class="txt sm mut" x="${x + 3}" y="${Hh - 4}">${lon}°E</text>`; }
    for (let lat = 0; lat <= 40; lat += 20) { const [, y] = R.project({ lat, lon: 20 }, W, Hh); g += `<line class="grid" x1="0" x2="${W}" y1="${y}" y2="${y}"/><text class="txt sm mut" x="3" y="${y - 3}">${lat}°N</text>`; }
    if (LAND.polys) for (const poly of LAND.polys) { const d = 'M' + poly[0].map(([lo, la]) => R.project({ lat: la, lon: lo }, W, Hh).map((v) => v.toFixed(1)).join(',')).join('L') + 'Z'; g += `<path class="land-fill" d="${d}"/>`; }
    const used = new Set();
    for (const r of examples) {
      const pts = r.stops.map(pj);
      g += `<path class="route" style="stroke:${COL[r.id]};opacity:.22;stroke-width:8" d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}"/><path class="route" style="stroke:${COL[r.id]}${r.mode === 'caravan' ? ';stroke-dasharray:9 6' : ''}" d="M${pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join('L')}"/>`;
      r.stops.forEach((s) => used.add(s));
    }
    for (const s of used) { const [x, y] = pj(s), c = R.CITIES[s]; g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="#f59e0b" opacity=".25"/><circle class="stop" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/><text class="txt sm b" x="${(x + 7).toFixed(1)}" y="${(y - 6).toFixed(1)}">${esc(P(c.en, c.hi))}</text>`; }
    g += `<text class="txt b" x="${W - 8}" y="20" text-anchor="end">${esc(year(S.year))}</text>`;
    const lines = [];
    if (!examples.length) lines.push({
      en: `${year(S.year)} falls outside the example windows in this lab. That gap is not evidence that exchange or travel was absent.`,
      hi: `${year(S.year)} इस प्रयोगशाला की उदाहरण-काल सीमाओं से बाहर है। यह खाली अवधि संपर्क या यात्रा न होने का प्रमाण नहीं है।`, cls: 'warn',
    });
    for (const r of examples) {
      const km = R.routeKm(r), days = R.modelDays(r), mode = R.MODES[r.mode];
      const anchors = r.stops.map((s) => R.CITIES[s]);
      const goods = r.goods.length
        ? `Examples in the broader source context (not a cargo list for this line): ${r.goods.map((x) => x.en).join(', ')}.`
        : 'No specific cargo is assigned to this schematic regional comparison.';
      const goodsHi = r.goods.length
        ? `व्यापक स्रोत-संदर्भ के उदाहरण (इस रेखा की माल-सूची नहीं): ${r.goods.map((x) => x.hi).join(', ')}।`
        : 'इस योजनाबद्ध क्षेत्रीय तुलना में कोई विशिष्ट माल नहीं जोड़ा गया है।';
      const period = `c. ${year(r.start)}–${year(r.end)}`;
      const refs = `[${r.refs.join(', ')}]`;
      lines.push({
        en: `Map anchors: ${anchors.map((c) => c.en).join(' → ')} (${mode.en}; broad display window ${period}). Modern-coordinate straight-leg total: about ${fmt(km, 0)} km. At an invented ${mode.assumedKmPerDay} km/day, the arithmetic is about ${fmt(days, 0)} model-days—not a historical travel-time estimate. ${goods} ${r.note.en} ${refs}`,
        hi: `मानचित्र-बिंदु: ${anchors.map((c) => c.hi).join(' → ')} (${mode.hi}; व्यापक प्रदर्शन-काल ${period})। आधुनिक निर्देशांकों की सीधी खंड-दूरी: लगभग ${fmt(km, 0)} किमी। बनाई गई ${mode.assumedKmPerDay} किमी/दिन की दर पर गणना लगभग ${fmt(days, 0)} मॉडल-दिन है—ऐतिहासिक यात्रा-समय का अनुमान नहीं। ${goodsHi} ${r.note.hi} ${refs}`,
      });
    }
    lines.push({
      en: 'Solid = a schematic sea connection; dashed = a schematic overland connection. Line colour identifies an example only. Neither line type nor colour proves a route, date, cargo or journey.',
      hi: 'ठोस रेखा = योजनाबद्ध समुद्री संपर्क; बिंदीदार = योजनाबद्ध स्थल संपर्क। रंग केवल उदाहरण पहचानते हैं। रेखा या रंग किसी मार्ग, तिथि, माल या यात्रा को सिद्ध नहीं करते।', cls: 'note',
    });
    return {
      plate: {
        src: 'assets/images/plates/t13-silkspice.jpg',
        en: 'Illustration of caravans and ships. Tap a pin for a selected example; neither the picture nor the map is a historical itinerary.',
        hi: 'कारवाँ और जहाज़ों का चित्रण। चुने उदाहरण के लिए पिन दबाएँ; चित्र और मानचित्र किसी ऐतिहासिक यात्रा-पथ का प्रमाण नहीं हैं।',
        spots: [
          { x: 26, y: 56, en: 'c. 2600–1900 BCE: Indus–Mesopotamia contacts', hi: 'लगभग 2600–1900 ई.पू.: सिंधु–मेसोपोटामिया संपर्क', detail: b('Mesopotamian texts name Meluhha and finds such as Indus-type seals and carnelian beads support contact [H1]. The line is not evidence for a Lothal–Dilmun–Ur voyage.', 'मेसोपोटामियाई पाठों में मेलुहा का उल्लेख है और सिंधु-प्रकार की मुहरें तथा कार्नेलियन मनके जैसे अवशेष संपर्क का समर्थन करते हैं [H1]। रेखा लोथल–दिल्मुन–उर की यात्रा का प्रमाण नहीं है।'), set: { year: -2000 } },
          { x: 54, y: 46, en: 'c. 1st century CE: selected networks', hi: 'लगभग पहली सदी ई.: चुने संपर्क-जाल', detail: b('The broad classroom windows show selected Silk Road and Roman-era examples at 100 CE. This does not mean they peaked simultaneously, were one connected route or operated continuously [H2–H5].', 'व्यापक कक्षा-काल सीमाएँ 100 ई. पर रेशम मार्ग और रोमन-काल के चुने उदाहरण दिखाती हैं। इसका अर्थ यह नहीं कि वे एक साथ चरम पर थे, एक मार्ग थे या लगातार चलते रहे [H2–H5]।'), set: { year: 100 } },
          { x: 80, y: 58, en: 'c. 7th–12th centuries: regional comparison', hi: 'लगभग 7वीं–12वीं सदी: क्षेत्रीय तुलना', detail: b('The Bengal–Southeast Asia line is a regional teaching comparison, not a documented Tamralipti–Palembang voyage. It does not establish a “Spice Guild” or a specific cargo [H6].', 'बंगाल–दक्षिण-पूर्व एशिया की रेखा क्षेत्रीय शिक्षण-तुलना है, प्रलेखित ताम्रलिप्ति–पालेम्बांग यात्रा नहीं। इससे “मसाला संघ” या विशिष्ट माल स्थापित नहीं होता [H6]।'), set: { year: 1050 } },
        ],
      },
      svg: `<svg viewBox="0 0 ${W} ${Hh}" class="chart" role="img" xmlns="http://www.w3.org/2000/svg">${g}</svg>`,
      aria: `Schematic examples shown for ${year(S.year)}: ${examples.map((r) => r.id).join(', ') || 'none'}.`, lines,
    };
  },
  discover: [
    b('Choose 2000 BCE, 100 CE and 1050 CE. Which examples fall inside the selected display windows? What source supports each, and why does a gap on this map not prove that contact stopped?', '2000 ई.पू., 100 ई. और 1050 ई. चुनें। कौन-से उदाहरण चुनी काल-सीमा में आते हैं? किस स्रोत से उनका समर्थन है, और मानचित्र का खाली अंतर संपर्क रुकने का प्रमाण क्यों नहीं है?'),
    b('Compare the two classroom rates. Which assumed rate is larger? Name two missing variables—such as season, winds, terrain, stops or transfers—that make the model-days unsuitable as historical journey times.', 'कक्षा की दोनों दरों की तुलना करें। किस मानी गई दर का मान अधिक है? ऋतु, हवा, भू-भाग, पड़ाव या माल-हस्तांतरण जैसे दो छूटे कारक बताएँ, जिनसे मॉडल-दिन ऐतिहासिक यात्रा-समय नहीं बनते।'),
    b('The Periplus describes seasonal sailing conditions [H3]. Why might timing matter to a voyage, and why should we avoid generalising one account to every ship or year?', 'पेरिप्लस मौसमी नौकायन स्थितियों का वर्णन करता है [H3]। यात्रा के समय का महत्त्व क्यों हो सकता है, और एक विवरण को हर जहाज़ या वर्ष पर लागू क्यों नहीं करना चाहिए?'),
  ],
  predictions: [
    {
      id: 'p1', revision: 't13-accuracy-l1-p1', stem: b('Which evidence supports contact between the Indus region and Mesopotamia in the Harappan period?', 'हड़प्पा काल में सिंधु क्षेत्र और मेसोपोटामिया के बीच संपर्क का कौन-सा प्रमाण समर्थन करता है?'),
      options: [
        opt('mes', 'Mesopotamian references to Meluhha together with Indus-type finds at Mesopotamian sites', 'मेसोपोटामिया में मेलुहा के उल्लेख और वहाँ मिले सिंधु-प्रकार के अवशेष'),
        opt('silk', 'A single known Lothal–Dilmun–Ur ship itinerary', 'लोथल–दिल्मुन–उर की एक ज्ञात जहाज़-यात्रा'),
        opt('rome', 'Roman imperial records from the Harappan period', 'हड़प्पा काल के रोमन साम्राज्य के अभिलेख'),
      ],
      run: (S) => { S.year = -2000; return R.routeExamplesAt(-2000).some((r) => r.id === 'indus-mesopotamia') ? 'mes' : 'silk'; },
      explain: () => b('Texts and material finds support contact; they do not name a Lothal–Dilmun–Ur itinerary, identify every trader, or prove how each object moved [H1].', 'पाठ और पुरावशेष संपर्क का समर्थन करते हैं; वे लोथल–दिल्मुन–उर यात्रा-पथ नहीं बताते, हर व्यापारी की पहचान नहीं करते या हर वस्तु की यात्रा सिद्ध नहीं करते [H1]।'),
    },
    {
      id: 'p2', revision: 't13-accuracy-l1-p2', stem: b('In this classroom calculation only, the Chang’an–Antioch straight-leg distance is divided by an invented 30 km/day rate. Which broad answer fits the model?', 'केवल इस कक्षा-गणना में चांगान–एंटिओक की सीधी खंड-दूरी को बनाई गई 30 किमी/दिन की दर से भाग दिया जाता है। कौन-सा व्यापक उत्तर मॉडल से मेल खाता है?'),
      options: [opt('weeks', 'A few weeks', 'कुछ सप्ताह'), opt('months', 'Many months', 'कई महीने'), opt('years', 'More than three years', 'तीन वर्ष से अधिक')],
      run: (S) => { S.year = 100; const d = R.modelDays(R.ROUTES.find((r) => r.id === 'silk-road')); return d < 60 ? 'weeks' : d < 1000 ? 'months' : 'years'; },
      explain: () => {
        const route = R.ROUTES.find((r) => r.id === 'silk-road');
        return b(`The model gives about ${fmt(R.routeKm(route), 0)} straight-leg kilometres and ${fmt(R.modelDays(route), 0)} arithmetic days at the invented rate. It is not a real travel-time estimate and cannot show that one person or caravan made the whole journey [H4].`, `मॉडल लगभग ${fmt(R.routeKm(route), 0)} सीधी खंड-दूरी किमी और बनाई गई दर से ${fmt(R.modelDays(route), 0)} गणितीय दिन देता है। यह वास्तविक यात्रा-समय का अनुमान नहीं और यह नहीं दिखाता कि एक व्यक्ति या कारवाँ ने पूरी यात्रा की [H4]।`);
      },
    },
  ],
  exit: [{
    id: 'e1-accuracy', stem: b('What can historians investigate besides the movement of goods, and what caution applies to the map?', 'वस्तुओं की आवाजाही के अलावा इतिहासकार क्या जाँच सकते हैं, और मानचित्र के लिए कौन-सी सावधानी ज़रूरी है?'), correct: 'ideas', options: [
      { id: 'ideas', ...b('People, texts and ideas could also move through varied contacts, but the drawn lines do not prove a particular journey or direction.', 'लोग, ग्रंथ और विचार भी अलग-अलग संपर्कों से जा सकते थे, पर खींची रेखाएँ किसी विशेष यात्रा या दिशा को सिद्ध नहीं करतीं।') },
      { id: 'nothing', ...b('Only goods moved, and every line is an exact route.', 'केवल वस्तुएँ चलीं और हर रेखा सटीक मार्ग है।'), why: b('Texts, people and beliefs also travelled; these lines are classroom connectors, not recovered itineraries.', 'ग्रंथ, लोग और विश्वास भी चले; ये रेखाएँ कक्षा के जोड़ हैं, खोजे गए यात्रा-पथ नहीं।') },
    ],
    explain: b('Exchange included people and ideas, but its channels and dates varied. Use each source and find in its own context; do not infer a direct route from a schematic line [H1–H6].', 'आदान-प्रदान में लोग और विचार भी शामिल थे, पर माध्यम और तिथियाँ अलग थीं। हर स्रोत और खोज को उसके संदर्भ में पढ़ें; योजनाबद्ध रेखा से सीधा मार्ग न निकालें [H1–H6]।'),
    hint: b('Compare a source or find with the map line drawn for it.', 'किसी स्रोत या पुरावशेष की तुलना उसके लिए खींची मानचित्र-रेखा से करें।'),
  }],
  reflect: b('Choose one item or idea from the lab. Separate what the source records, what the map illustrates and what remains uncertain.', 'प्रयोगशाला से एक वस्तु या विचार चुनें। स्रोत में दर्ज बात, मानचित्र का चित्रण और अब भी अनिश्चित बात अलग-अलग लिखें।'),
};
