// T12 Resistance and Resilience (1000–1700 CE) lab specs (L1–L5).
import * as H from '../../engines/domain/history.js';
import { indiaMapSvg } from '../../engines/viz.js';
import { esc } from '../../core/dom.js';
import { pair as P } from '../../core/i18n.js';

const b = (en, hi) => ({ en, hi });
const opt = (id, en, hi, why) => ({ id, en, hi, ...(why ? { why } : {}) });

// ================================================================ T12.L1 Regional political maps & alliance scenario
const T12_MAPS = {
  1050: {
    en: 'c. 1050 CE: Chola Maritime Realm, Paramaras, Palas & Western Chalukyas',
    hi: 'लगभग 1050 ई.: चोल समुद्री राज्य, परमार, पाल व चालुक्य',
    pts: [{ lon: 79.1, lat: 10.8, l: b('Thanjavur (Chola)', 'तंजावुर (चोल)') }, { lon: 77.6, lat: 23.1, l: b('Bhojpur (Paramara)', 'भोजपुर (परमार)') }, { lon: 87.3, lat: 25.3, l: b('Vikramashila / Pala', 'विक्रमशिला / पाल') }],
    note: b('Several regional powers and learning centres existed at the same time. Vikramashila is near present-day Bhagalpur, Bihar.', 'कई क्षेत्रीय सत्ताएँ और अध्ययन केंद्र एक समय में थे। विक्रमशिला वर्तमान बिहार के भागलपुर के पास है।'),
  },
  1350: {
    en: 'c. 1350 CE: Delhi Sultanate, Vijayanagara, Bahmani & Eastern Ganga (Odisha)',
    hi: 'लगभग 1350 ई.: दिल्ली सल्तनत, विजयनगर, बहमनी व पूर्वी गंग (ओडिशा)',
    pts: [{ lon: 77.2, lat: 28.6, l: b('Delhi', 'दिल्ली') }, { lon: 76.5, lat: 15.3, l: b('Hampi (Vijayanagara)', 'हम्पी (विजयनगर)') }, { lon: 94.6, lat: 26.9, l: b('Ahom (Assam)', 'अहोम (असम)') }],
    note: b('Delhi, Vijayanagara, the Bahmani kingdom and other regional powers had changing relationships, including alliances and conflict.', 'दिल्ली, विजयनगर, बहमनी राज्य और अन्य क्षेत्रीय सत्ताओं के संबंध बदलते रहे, जिनमें गठबंधन और संघर्ष शामिल थे।'),
  },
  1680: {
    en: 'c. 1680 CE: Mughal Empire, Maratha Swarajya, Rajput & Ahom Resistance',
    hi: 'लगभग 1680 ई.: मुगल साम्राज्य, मराठा स्वराज्य, राजपूत व अहोम प्रतिरोध',
    pts: [{ lon: 73.4, lat: 18.2, l: b('Raigad (Maratha)', 'रायगढ़ (मराठा)') }, { lon: 73.7, lat: 24.6, l: b('Udaipur (Mewar)', 'उदयपुर (मेवाड़)') }, { lon: 91.7, lat: 26.1, l: b('Saraighat (1671)', 'सरायघाट (1671)') }],
    note: b('Fort networks, diplomacy, alliances and river warfare shaped different conflicts. The Saraighat marker refers to the 1671 battle, not a 1680 event.', 'दुर्ग, कूटनीति, गठबंधन और नदी युद्ध ने अलग संघर्षों को आकार दिया। सरायघाट चिह्न 1671 के युद्ध का है, 1680 की घटना का नहीं।'),
  },
};

export const regionalPolitiesMap = {
  id: 'T12.L1',
  objective: b('Compare dated political maps of India (1000–1700 CE) and analyse why terrain and local alliances shaped resistance and resilience.', '1000–1700 ई. के भारत के ऐतिहासिक मानचित्रों की तुलना करें और समझें कि भूभाग व गठबंधनों ने प्रतिरोध को कैसे आकार दिया।'),
  note: { kind: 'reconstruction', en: 'Approximate example locations on modern state outlines, not historical borders or a complete map of power. The alliance switch is an imagined discussion prompt, not evidence of an actual pact or outcome.', hi: 'आधुनिक राज्य रूपरेखा पर अनुमानित उदाहरण स्थल हैं, ऐतिहासिक सीमाएँ या सत्ता का पूरा मानचित्र नहीं। गठबंधन स्विच काल्पनिक चर्चा है, वास्तविक समझौते या परिणाम का साक्ष्य नहीं।' },
  init: () => ({ year: '1350', alliance: true }),
  prepareState(S) { if (!Object.hasOwn(T12_MAPS, S.year)) S.year = '1350'; S.alliance = !!S.alliance; },
  controls: [
    { id: 'year', type: 'chips', label: b('Snapshot year', 'वर्ष चुनें'), options: [opt('1050', 'c. 1050 CE', '1050 ई.'), opt('1350', 'c. 1350 CE', '1350 ई.'), opt('1680', 'c. 1680 CE', '1680 ई.')] },
    { id: 'alliance', type: 'toggle', label: b('Imagine a local alliance', 'काल्पनिक स्थानीय गठबंधन') },
  ],
  view(S) {
    const m = T12_MAPS[S.year];
    const markers = m.pts.map((p) => ({ lon: p.lon, lat: p.lat, r: 7.5, fill: '#b91c1c', pulse: true, label: p.l }));
    const svg = indiaMapSvg({ w: 640, h: 410, markers, aria: P(`Approximate locations: ${m.en}. Modern outlines are not historical borders.`, `अनुमानित स्थल: ${m.hi}। आधुनिक सीमाएँ ऐतिहासिक सीमाएँ नहीं हैं।`) });
    return {
      plate: {
        src: 'assets/images/plates/t12-heritage.jpg',
        en: 'Schematic regional centres: tap a pin to change the map example. Modern state outlines are not historical borders.',
        hi: 'योजनाबद्ध क्षेत्रीय केंद्र: मानचित्र उदाहरण बदलने को पिन चुनें। आधुनिक राज्य सीमाएँ ऐतिहासिक सीमाएँ नहीं हैं।',
        spots: [
          { x: 24, y: 52, en: 'c. 1050 CE Chola & Paramara Realms', hi: 'ल. 1050 ई. चोल व परमार राज्य', detail: b('Maritime Cholas, Dhara & Pala universities flourished across vibrant regions.', 'तंजावुर, धार व पाल केंद्रों ने कला व समुद्री कूटनीति बढ़ाई।'), set: { year: '1050' } },
          { x: 52, y: 42, en: 'c. 1350 CE Hampi, Mewar & Ahom', hi: 'ल. 1350 ई. हम्पी, मेवाड़ व अहोम', detail: b('Vijayanagara, Eastern Ganga & Ahom fortified regional states resiliently.', 'विजयनगर, ओडिशा व अहोम ने सुदृढ़ क्षेत्रीय स्वायत्तता खड़ी की।'), set: { year: '1350' } },
          { x: 74, y: 66, en: 'c. 1680 CE Maratha Swarajya & Saraighat', hi: 'ल. 1680 ई. मराठा व सरायघाट', detail: b('Hill forts and Brahmaputra river tactics checked imperial overreach.', 'पहाड़ी दुर्ग व नदी युद्ध नीति ने साम्राज्य विस्तार को रोका।'), set: { year: '1680', alliance: true } },
        ],
      },
      svg,
      aria: m.en,
      lines: [
        { en: m.en, hi: m.hi, cls: 'balanced' },
        m.note,
        S.alliance
          ? b('Imagined alliance: who might cooperate, on what terms, and whose needs could be overlooked? This switch does not predict a historical outcome.', 'काल्पनिक गठबंधन: कौन किन शर्तों पर सहयोग कर सकता है और किसकी ज़रूरतें छूट सकती हैं? स्विच ऐतिहासिक परिणाम नहीं बताता।')
          : b('Imagined separate decisions: how might different leaders and residents respond? Real alliances and conflicts changed over time.', 'काल्पनिक अलग निर्णय: अलग नेता और निवासी कैसे प्रतिक्रिया कर सकते हैं? वास्तविक गठबंधन व संघर्ष समय के साथ बदले।'),
        b('Dots are approximate examples. Modern state outlines are not historical borders.', 'बिंदु अनुमानित उदाहरण हैं। आधुनिक राज्य रूपरेखा ऐतिहासिक सीमाएँ नहीं हैं।'),
      ],
    };
  },
  discover: [b('Compare the 1350 and 1680 examples. How might terrain, alliances and different residents’ interests have mattered? What evidence would you seek?', '1350 और 1680 के उदाहरण तुलना करें। भूभाग, गठबंधन और अलग निवासियों के हित कैसे महत्त्वपूर्ण हो सकते थे? आप कौन-सा साक्ष्य खोजेंगे?')],
  predictions: [
    {
      id: 'p1', revision: 't12-step12',
      stem: b('Which feature was important in the 1671 Battle of Saraighat?', '1671 के सरायघाट युद्ध में कौन-सी विशेषता महत्त्वपूर्ण थी?'),
      options: [opt('river', 'River warfare on the Brahmaputra and knowledge of local terrain', 'ब्रह्मपुत्र पर नदी युद्ध और स्थानीय भूभाग का ज्ञान'), opt('desert', 'A battle on open sand dunes', 'खुले रेगिस्तानी टीलों पर युद्ध')],
      run: (S) => { S.year = '1680'; S.alliance = true; return 'river'; },
      explain: () => b('Ahom forces under Lachit Borphukan fought Mughal forces at Saraighat in 1671. Terrain, planning and river warfare mattered; a map alone cannot explain every cause.', 'लचित बोरफुकन के नेतृत्व में अहोम सेना ने 1671 में सरायघाट पर मुगल सेना से युद्ध किया। भूभाग, योजना और नदी युद्ध महत्त्वपूर्ण थे; अकेला मानचित्र हर कारण नहीं बताता।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('Why was no single ruler able to easily erase regional kingdoms across India between 1000 and 1700 CE?', '1000 से 1700 ई. के बीच कोई भी एक सत्ता पूरे भारत के क्षेत्रीय राज्यों को आसानी से समाप्त क्यों नहीं कर पाई?'),
      correct: 'geo',
      options: [
        { id: 'geo', ...b('Mountain/river geography (Western Ghats, Aravalli, Brahmaputra) plus deep-rooted local identities and forts.', 'पर्वत-नदी भूगोल, सुदृढ़ दुर्ग और गहरी स्थानीय सांस्कृतिक जड़ें।') },
        { id: 'empty', ...b('There were no towns or armies outside Delhi.', 'दिल्ली के बाहर कोई नगर या सेना ही नहीं थी।'), why: b('Hampi, Thanjavur, Chittor and Garhgaon were wealthy, fortified capitals.', 'हम्पी, तंजावुर, चित्तौड़ व गढ़गाँव समृद्ध दुर्ग-नगर थे।') },
      ],
      explain: b('Geographic diversity and strong regional governance fostered persistent political and cultural resilience.', 'भौगोलिक विविधता व मज़बूत क्षेत्रीय शासन ने निरंतर दृढ़ता बनाए रखी।'),
      hint: b('Look at the three markers on the 1680 CE map.', '1680 ई. के मानचित्र के तीन चिह्न देखें।'),
    },
  ],
  reflect: b('Why is studying regional powers like Vijayanagara, Ahoms, Mewar and the Marathas essential alongside Delhi/Agra chronicles?', 'दिल्ली/आगरा के विवरणों के साथ विजयनगर, अहोम, मेवाड़ और मराठा जैसे क्षेत्रीय राज्यों का अध्ययन क्यों ज़रूरी है?'),
};

// ================================================================ T12.L2 3D Fort Cutaway & Design Challenge
export const fortBuilder = {
  id: 'T12.L2',
  objective: b('Explore how a hypothetical hill-fort design combines terrain, walls, entrances and stores. Compare the model’s assumptions rather than treating its score as a historical verdict.', 'काल्पनिक पहाड़ी-दुर्ग डिज़ाइन में भूभाग, प्राचीर, प्रवेश और भंडार की भूमिका देखें। मॉडल की मान्यताओं की तुलना करें—इसके अंक को ऐतिहासिक निष्कर्ष न मानें।'),
  note: { kind: 'reconstruction', en: 'A composite teaching model, not one surveyed fort or a single historical moment. Geometry, feature counts, assumed food-store months and all 0–100 indices are invented; they are not measured capacities, probabilities or siege outcomes. Fort designs and their uses varied by place and period.', hi: 'यह संयुक्त शिक्षण-मॉडल है, किसी सर्वेक्षित दुर्ग या एक ऐतिहासिक क्षण का चित्र नहीं। बनावट, विशेषताओं की संख्या, अनुमानित अन्न-भंडार अवधि और सभी 0–100 सूचक काल्पनिक हैं; ये मापी क्षमता, संभावना या घेराबंदी के परिणाम नहीं। दुर्गों की बनावट और उपयोग स्थान व काल के अनुसार बदलते थे।' },
  init: () => ({ bastions: 4, bentGate: true, cisterns: 3, granaryMonths: 8, doubleWall: true }),
  controls: [
    { id: 'bastions', type: 'slider', label: b('Bastions in this design (count)', 'इस डिज़ाइन में बुर्ज (संख्या)'), min: 2, max: 8, step: 1 },
    { id: 'bentGate', type: 'toggle', label: b('Bent entrance (one possible design)', 'टेढ़ा प्रवेश (एक संभावित डिज़ाइन)') },
    { id: 'doubleWall', type: 'toggle', label: b('Add an inner wall (design choice)', 'भीतरी प्राचीर जोड़ें (डिज़ाइन विकल्प)') },
    { id: 'cisterns', type: 'slider', label: b('Illustrative water-store units (not a site count)', 'जल-भंडार की उदाहरण इकाइयाँ (स्थल की संख्या नहीं)'), min: 0, max: 5, step: 1 },
    { id: 'granaryMonths', type: 'slider', label: b('Assumed food-store duration in toy months', 'मॉडल में मानी गई अन्न-भंडार अवधि (काल्पनिक माह)'), min: 2, max: 14, step: 2 },
  ],
  view(S) {
    const f = H.fortDesign(S);
    let g = `<rect x="20" y="16" width="600" height="220" rx="10" fill="#e7e5e4" stroke="#78716c"/>`;
    // Schematic plan view; it is not a surveyed fort layout.
    g += `<rect x="70" y="34" width="320" height="184" rx="10" fill="#d6b48c" stroke="#7c2d12" stroke-width="5"/>`;
    if (S.doubleWall) g += `<rect x="115" y="64" width="230" height="124" rx="6" fill="none" stroke="#9a3412" stroke-width="4" stroke-dasharray="10 4"/>`;
    for (let i = 0; i < S.bastions; i++) {
      const ang = (i / S.bastions) * Math.PI * 2;
      const bx = 230 + Math.cos(ang) * 155, by = 126 + Math.sin(ang) * 88;
      g += `<circle cx="${bx.toFixed(0)}" cy="${by.toFixed(0)}" r="11" fill="#7c2d12" stroke="#fff" stroke-width="1.5"/>`;
    }
    if (S.bentGate) g += `<path d="M210,218 L210,235 L252,235" fill="none" stroke="#1e293b" stroke-width="6"/><text class="txt sm b" x="230" y="210" text-anchor="middle">${esc(P('Bent entrance (schematic)', 'टेढ़ा प्रवेश (योजनाबद्ध)'))}</text>`;
    for (let i = 0; i < S.cisterns; i++) g += `<rect x="${145 + i * 32}" y="135" width="22" height="22" rx="3" fill="#0284c7" stroke="#fff"/>`;
    g += `<rect x="180" y="84" width="100" height="34" rx="4" fill="#a16207"/><text class="txt sm b" x="230" y="105" text-anchor="middle" fill="#fff">${esc(P('Granary', 'अन्नागार'))}</text>`;
    // Invented point totals are shown for comparing this activity's settings, never as percentages.
    g += `<text class="txt sm b" x="505" y="56" text-anchor="middle">${esc(P('Wall-feature points', 'दीवार-विशेषता अंक'))}: ${f.wallFeaturePoints}</text>`;
    g += `<text class="txt sm b" x="505" y="100" text-anchor="middle">${esc(P('Stores-feature points', 'भंडार-विशेषता अंक'))}: ${f.storesFeaturePoints}</text>`;
    g += `<text class="txt sm b" x="505" y="150" text-anchor="middle" fill="#0f766e">${esc(P('Combined toy score', 'संयुक्त मॉडल अंक'))}: ${f.combinedToyScore}</text>`;
    return {
      plate: {
        src: 'assets/images/plates/t12-fort.jpg',
        en: 'Schematic hill-fort design: tap the illustrative wall, entrance and water-store symbols. This is not a plan of a named fort.',
        hi: 'योजनाबद्ध पहाड़ी-दुर्ग डिज़ाइन: दीवार, प्रवेश और जल-भंडार के उदाहरण-चिह्न चुनें। यह किसी नामित दुर्ग का नक्शा नहीं है।',
        spots: [
          { x: 16, y: 64, en: 'Illustrative bastion count + inner wall', hi: 'उदाहरण बुर्ज संख्या व भीतरी दीवार', detail: b('The drawing places bastions around a schematic wall. Their count, shape and arrangement are design choices here, not a survey of a historical fort.', 'चित्र में योजनाबद्ध दीवार के चारों ओर बुर्ज दिखाए गए हैं। उनकी संख्या, आकार व व्यवस्था यहाँ डिज़ाइन विकल्प हैं, किसी ऐतिहासिक दुर्ग का सर्वेक्षण नहीं।'), set: { bastions: 8, doubleWall: true } },
          { x: 56, y: 44, en: 'One possible bent entrance', hi: 'एक संभावित टेढ़ा प्रवेश', detail: b('This toggle changes the activity’s toy points. The schematic does not establish why a particular historical gate was built or how well it worked.', 'यह विकल्प गतिविधि के काल्पनिक अंक बदलता है। चित्र किसी ऐतिहासिक द्वार के निर्माण का कारण या उसकी प्रभावशीलता सिद्ध नहीं करता।'), set: { bentGate: true } },
          { x: 82, y: 78, en: 'Illustrative water stores + assumed months', hi: 'उदाहरण जल-भंडार व माने गए माह', detail: b('Water and food supply matter to people in a fort, but the shown count and duration are invented. The model cannot estimate a real fort’s capacity or siege duration.', 'दुर्ग के लोगों के लिए जल व अन्न की आपूर्ति महत्त्वपूर्ण है, पर दिखी संख्या व अवधि काल्पनिक हैं। मॉडल किसी वास्तविक दुर्ग की क्षमता या घेराबंदी अवधि का अनुमान नहीं लगा सकता।'), set: { cisterns: 5, granaryMonths: 12 } },
        ],
      },
      svg: `<svg viewBox="0 0 640 250" class="chart" role="img" xmlns="http://www.w3.org/2000/svg">${g}</svg>`,
      aria: P(`Fort-design toy score ${f.combinedToyScore} out of 100 invented points. It is not a real fort measurement.`, `दुर्ग-डिज़ाइन का मॉडल अंक ${f.combinedToyScore} में से 100 काल्पनिक अंक। यह वास्तविक दुर्ग की माप नहीं है।`),
      lines: [
        { en: `Toy score ${f.combinedToyScore}/100 (invented points; wall-feature score ${f.wallFeaturePoints}, stores-feature score ${f.storesFeaturePoints}).`, hi: `काल्पनिक मॉडल अंक ${f.combinedToyScore}/100 (दीवार-विशेषता अंक ${f.wallFeaturePoints}, भंडार-विशेषता अंक ${f.storesFeaturePoints})।`, cls: 'note' },
        b('The combined score uses invented weights: 52 of 100 parts for wall features and 48 of 100 for stores. It compares this activity’s settings only; it does not measure real defensive strength, supplies or siege survival.', 'संयुक्त अंक के भार काल्पनिक हैं: 100 में से 52 भाग दीवार-विशेषताओं के और 48 भंडार के। यह केवल गतिविधि की सेटिंग की तुलना करता है; वास्तविक रक्षा-क्षमता, आपूर्ति या घेराबंदी में टिकने की माप नहीं।'),
      ],
    };
  },
  discover: [b('Set the model’s water-store units to 0, then restore them. How does the toy score change, and why can that change not tell us a real fort’s siege duration?', 'मॉडल के जल-भंडार की इकाइयाँ 0 करें, फिर उन्हें बढ़ाएँ। काल्पनिक अंक कैसे बदलते हैं और इससे वास्तविक दुर्ग की घेराबंदी अवधि क्यों नहीं जानी जा सकती?')],
  predictions: [
    {
      id: 'p1',
      stem: b('What can this schematic model tell us about a bent entrance?', 'यह योजनाबद्ध मॉडल टेढ़े प्रवेश के बारे में क्या बता सकता है?'),
      options: [opt('model', 'Only how the activity’s invented score changes; site-specific evidence is needed to explain a real gate’s design or use', 'केवल यह कि गतिविधि का काल्पनिक अंक कैसे बदलता है; वास्तविक द्वार की बनावट या उपयोग समझने के लिए स्थल-विशेष का साक्ष्य चाहिए'), opt('all', 'That every Indian hill fort used the same gate to stop elephants', 'कि हर भारतीय पहाड़ी दुर्ग ने हाथियों को रोकने के लिए यही द्वार बनाया')],
      run: (S) => { S.bentGate = true; return 'model'; },
      explain: () => b('A schematic and its scoring rule illustrate a comparison, not a historical cause or a measured effect. Check a named site’s plans, remains and records before making a claim.', 'योजनाबद्ध चित्र और उसका अंक-नियम तुलना दिखाते हैं, ऐतिहासिक कारण या मापा प्रभाव नहीं। दावा करने से पहले नामित स्थल के नक्शे, अवशेष और अभिलेख देखें।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('A historical hill fort has a documented water-storage feature. Which is the most careful inference?', 'किसी ऐतिहासिक पहाड़ी दुर्ग में जल-संग्रह की विशेषता दर्ज है। सबसे सावधान निष्कर्ष कौन-सा है?'),
      correct: 'water',
      options: [
        { id: 'water', ...b('It shows water management mattered there; estimating supply or siege duration needs evidence about capacity, demand and conditions.', 'यह दिखाता है कि वहाँ जल-प्रबंधन महत्त्वपूर्ण था; आपूर्ति या घेराबंदी अवधि जानने के लिए क्षमता, मांग और परिस्थितियों के साक्ष्य चाहिए।') },
        { id: 'months', ...b('It proves the fort could withstand any siege for a set number of months.', 'यह सिद्ध करता है कि दुर्ग हर घेराबंदी में निश्चित महीनों तक टिक सकता था।'), why: b('A feature alone does not reveal its capacity, condition, water yield, population or supply needs.', 'केवल एक विशेषता से उसकी क्षमता, दशा, जल-उपज, आबादी या आपूर्ति की ज़रूरतें नहीं पता चलतीं।') },
      ],
      explain: b('A cistern or other store is evidence of water management, but survival depended on many site-specific circumstances. Do not read the toy score as a siege forecast.', 'कुंड या अन्य भंडार जल-प्रबंधन का साक्ष्य है, पर टिकना कई स्थल-विशेष परिस्थितियों पर निर्भर था। मॉडल के अंक को घेराबंदी का पूर्वानुमान न मानें।'),
      hint: b('Inspect the schematic water-store symbols, then read the activity note.', 'योजनाबद्ध जल-भंडार चिह्न देखें, फिर गतिविधि की टिप्पणी पढ़ें।'),
    },
  ],
  reflect: b('How might a fort’s water source, catchment and stores have mattered to people inside? What site-specific evidence would you need before estimating supply or siege duration?', 'दुर्ग के भीतर लोगों के लिए जल-स्रोत, जलग्रहण और भंडार कैसे महत्त्वपूर्ण रहे होंगे? आपूर्ति या घेराबंदी अवधि का अनुमान लगाने से पहले स्थल-विशेष के कौन-से साक्ष्य चाहिए होंगे?'),
};

// ================================================================ T12.L3 Art, architecture & literature gallery
const HERITAGE_T12 = {
  arch: { en: 'Temple & Indo-Islamic Synthesis Architecture', hi: 'मंदिर व इंडो-इस्लामिक स्थापत्य संश्लेषण', ex: b('Hampi stone chariot & musical pillars (Vijayanagara), Konark wheel, Qutb/Gol Gumbaz arches, stepwells (Rani ki Vav) blending stone corbelling, domes and carvings.', 'हम्पी का पाषाण रथ व संगीत स्तंभ, कोणार्क चक्र, गोल गुंबज़ व रानी की वाव—पत्थर नक्काशी, मेहराब व गुंबद का अद्भुत संगम।') },
  paint: { en: 'Miniature Painting Schools (Mughal, Rajasthani, Pahari)', hi: 'लघु चित्रकला शैलियाँ (मुगल, राजस्थानी, पहाड़ी)', ex: b('Natural mineral pigments on handmade paper illustrating epics, ragamala music moods, nature birds and court chronicles.', 'हस्तनिर्मित कागज़ पर खनिज रंगों से महाकाव्यों, रागमाला, पक्षियों व दरबारी प्रसंगों का सूक्ष्म अंकन।') },
  lit: { en: 'Rise of Regional Languages & Literature', hi: 'क्षेत्रीय भाषाओं व साहित्य का उत्कर्ष', ex: b('Tamil (Kamban), Marathi (Jnaneshwari), Awadhi (Tulsidas/Jayasi), Assamese (Sankardev Ankia Nat), Kannada Vachanas and Persian histories brought literature to everyday citizens.', 'तमिल, मराठी, अवधी, असमिया, कन्नड़ वचन और फ़ारसी इतिहास ने साहित्य को जनसामान्य की भाषा में पहुँचाया।') },
};

export const heritageGallery = {
  id: 'T12.L3',
  objective: b('Examine continuity and innovation in Indian art, architecture and regional languages between 1000 and 1700 CE.', '1000 से 1700 ई. के बीच भारतीय कला, स्थापत्य और क्षेत्रीय भाषाओं में निरंतरता व नवाचार का अन्वेषण करें।'),
  note: { kind: 'documented', en: 'Curated synthesis of UNESCO & NCERT heritage monuments and literary traditions.', hi: 'यूनेस्को व एनसीईआरटी धरोहर स्मारकों और साहित्य परंपराओं का संकलित विवरण।' },
  init: () => ({ cat: 'arch' }),
  controls: [{ id: 'cat', type: 'chips', label: b('Heritage gallery', 'धरोहर दीर्घा'), options: Object.entries(HERITAGE_T12).map(([id, o]) => ({ id, en: o.en.split(' (')[0], hi: o.hi.split(' (')[0] })) }],
  view(S) {
    const h = HERITAGE_T12[S.cat];
    const svg = `<svg viewBox="0 0 640 180" class="chart" role="img" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="16" width="604" height="148" rx="12" fill="#fae8ff" stroke="#7e22ce" stroke-width="2.5"/><text class="txt b" x="320" y="68" text-anchor="middle">${esc(P(h.en, h.hi))}</text><text class="txt sm mut" x="320" y="106" text-anchor="middle">${esc(P('Craft Guilds · Patronage · Multilingual Exchange', 'शिल्पी संघ · संरक्षण · बहुभाषी आदान-प्रदान'))}</text></svg>`;
    const plate = S.cat === 'arch'
      ? {
          src: 'assets/images/plates/t12-heritage.jpg',
          en: 'Carved mandapa pillars, scalloped arches & stepped reservoir — tap pins to explore Architecture, Painting & Literature.',
          hi: 'तराशे मंडप स्तंभ, मेहराब व सीढ़ीदार कुंड — स्थापत्य, चित्रकला व साहित्य देखने हेतु पिन पर टैप करें।',
          spots: [
            { x: 14, y: 52, en: 'Stone-Carved Pillars & Corbels', hi: 'तराशे पाषाण स्तंभ', detail: b('Indigenous craft guilds blended lotus carvings into Indo-Islamic arches.', 'भारतीय शिल्पियों ने स्थानीय नक्काशी को मेहराबों व गुंबदों से जोड़ा।'), set: { cat: 'arch' } },
            { x: 46, y: 40, en: 'Miniature Painting Workshops', hi: 'लघु चित्रकला शालाएँ', detail: b('Switch exhibit to mineral-pigment court & hill miniatures.', 'खनिज रंगों की मुगल, राजस्थानी व पहाड़ी लघुचित्र शैली देखें।'), set: { cat: 'paint' } },
            { x: 70, y: 74, en: 'Regional Vernacular Literature', hi: 'क्षेत्रीय लोकभाषा साहित्य', detail: b('Switch exhibit to Tamil, Marathi, Awadhi, Kannada & Assamese classics.', 'तमिल, मराठी, अवधी, कन्नड़ व असमिया साहित्य का उत्कर्ष देखें।'), set: { cat: 'lit' } },
          ],
        }
      : {
          src: 'assets/images/plates/t12-miniature.jpg',
          en: 'Artisan painting a regional miniature using mineral pigments — tap pins to switch gallery exhibits.',
          hi: 'खनिज रंगों से लघुचित्र बनाते कलाकार — प्रदर्श बदलने हेतु पिन पर टैप करें।',
          spots: [
            { x: 30, y: 46, en: 'Stone & Stepwell Architecture', hi: 'स्थापत्य संश्लेषण', detail: b('Inspect Hampi, Konark & Rani ki Vav craft traditions.', 'हम्पी, कोणार्क व रानी की वाव स्थापत्य परंपरा देखें।'), set: { cat: 'arch' } },
            { x: 58, y: 58, en: 'Mineral Pigments & Ragamala Art', hi: 'खनिज रंग व लघुचित्र', detail: b('Inspect Mughal, Rajasthani & Pahari miniature albums.', 'मुगल, राजस्थानी व पहाड़ी चित्रकला शैली देखें।'), set: { cat: 'paint' } },
            { x: 82, y: 66, en: 'Vernacular Epics & Plays', hi: 'लोकभाषा महाकाव्य व नाटक', detail: b('Inspect everyday spoken tongues replacing court exclusivity.', 'जनसामान्य की बोलियों में रचे गए साहित्य का विस्तार देखें।'), set: { cat: 'lit' } },
          ],
        };
    return { plate, svg, aria: h.en, lines: [{ en: h.en, hi: h.hi, cls: 'balanced' }, h.ex] };
  },
  discover: [b('Inspect Architecture, Paintings and Literature. How did temple/fort artisans borrow motifs across regions?', 'स्थापत्य, चित्रकला व साहित्य देखें। शिल्पकारों ने विभिन्न क्षेत्रों की शैलियों को आपस में कैसे जोड़ा?')],
  predictions: [
    {
      id: 'p1',
      stem: b('Why did literature in Marathi, Awadhi, Tamil, Bengali and Assamese flourish rapidly during 1100–1700 CE?', '1100–1700 ई. में मराठी, अवधी, तमिल, बांग्ला व असमिया साहित्य इतनी तेज़ी से क्यों फला-फूला?'),
      options: [opt('people', 'Poets and saints composed songs, plays and epics in spoken regional tongues everyone understood', 'संतों और कवियों ने जनसामान्य की बोलचाल की भाषाओं में गीत व काव्य रचे'), opt('ban', 'All books were burned', 'सभी पुस्तकें जला दी गईं')],
      run: (S) => { S.cat = 'lit'; return 'people'; },
      explain: () => b('Vernacular poetry carried philosophical debates directly from scholar halls to villages and craftsfolk.', 'लोकभाषा काव्य ने दार्शनिक विचारों को गाँवों व शिल्पियों के घरों तक पहुँचाया।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('What does the blend of stone brackets, domes, stepwells and floral calligraphy in 15th–17th century Indian buildings show?', '15वीं–17वीं सदी की इमारतों में पत्थर के तोड़े, गुंबद, बावड़ी व बेलबूटे का मिश्रण क्या दर्शाता है?'),
      correct: 'synth',
      options: [
        { id: 'synth', ...b('Artisan workshops merged indigenous stone-carving skills with West/Central Asian arches and domes.', 'भारतीय कारीगरों ने स्वदेशी पत्थर-शिल्प को पश्चिम/मध्य एशियाई मेहराब व गुंबद तकनीकों से जोड़ा।') },
        { id: 'copy', ...b('No local artisans worked on any building.', 'किसी स्थानीय कारीगर ने काम नहीं किया।'), why: b('Local stone masons carved motifs like lotuses, bells and jharokhas into shared designs.', 'स्थानीय संगतराशों ने कमल, झरोखे व कलश जैसी आकृतियाँ रचीं।') },
      ],
      explain: b('Cultural interaction produced distinctive Indian regional and imperial styles.', 'सांस्कृतिक संवाद से विशिष्ट भारतीय स्थापत्य शैलियाँ जन्मीं।'),
      hint: b('Open the Architecture card.', 'स्थापत्य कार्ड खोलें।'),
    },
  ],
  reflect: b('Name one monument, painting style, or song tradition from your state and what makes it distinctive.', 'अपने राज्य के किसी एक स्मारक, चित्रकला शैली या लोकगीत परंपरा का नाम व विशेषता लिखें।'),
};

// ================================================================ T12.L4 Bhakti tradition network map
const BHAKTI_SAINTS = [
  { id: 'alvar', lon: 79.1, lat: 10.8, en: 'Alvars & Nayanars (Tamil region, 6th–9th c.)', hi: 'अलवार व नयनार (तमिल क्षेत्र, 6वीं–9वीं सदी)' },
  { id: 'basava', lon: 75.7, lat: 16.8, en: 'Basavanna & Akka Mahadevi (Karnataka, 12th c.)', hi: 'बसवन्ना व अक्का महादेवी (कर्नाटक, 12वीं सदी)' },
  { id: 'warkari', lon: 75.3, lat: 17.7, en: 'Warkari poets (Maharashtra, 13th–17th c.)', hi: 'वारकरी कवि (महाराष्ट्र, 13वीं–17वीं सदी)' },
  { id: 'kabir', lon: 83.0, lat: 25.3, en: 'Kabir & Ravidas (Varanasi region, 15th–16th c.)', hi: 'कबीर व रविदास (वाराणसी क्षेत्र, 15वीं–16वीं सदी)' },
  { id: 'nanak', lon: 74.8, lat: 31.6, en: 'Guru Nanak (Punjab region, 15th–16th c.)', hi: 'गुरु नानक (पंजाब क्षेत्र, 15वीं–16वीं सदी)' },
  { id: 'mira', lon: 73.9, lat: 25.8, en: 'Mirabai (Merta / Mewar region, 16th c.)', hi: 'मीराबाई (मेड़ता / मेवाड़ क्षेत्र, 16वीं सदी)' },
  { id: 'sankardev', lon: 92.8, lat: 26.5, en: 'Srimanta Sankardev (Assam, 15th–16th c.)', hi: 'श्रीमंत शंकरदेव (असम, 15वीं–16वीं सदी)' },
];

export const bhaktiNetwork = {
  id: 'T12.L4',
  objective: b('Explore selected Bhakti traditions through approximate places associated with poets and institutions. Compare dates, languages and ideas without treating them as one route or assuming identical participation.', 'कवियों और संस्थाओं से जुड़े अनुमानित स्थानों के माध्यम से चुनिंदा भक्ति परंपराएँ देखें। तिथियों, भाषाओं और विचारों की तुलना करें—उन्हें एक मार्ग या समान भागीदारी वाली एकरूप परंपरा न मानें।'),
  note: { kind: 'schematic', en: 'Dots mark approximate associated regions on a modern outline. These examples span different periods and are not a travel route, historical boundary or complete map; social participation and effects varied by community and time.', hi: 'बिंदु आधुनिक रूपरेखा पर अनुमानित संबंधित क्षेत्रों को दिखाते हैं। उदाहरण अलग-अलग काल के हैं; ये यात्रा-मार्ग, ऐतिहासिक सीमा या पूरा मानचित्र नहीं। सामाजिक भागीदारी और प्रभाव समुदाय व समय के अनुसार बदलते थे।' },
  init: () => ({ focus: 'warkari' }),
  controls: [{ id: 'focus', type: 'chips', label: b('Saint / movement', 'संत / परंपरा चुनें'), options: BHAKTI_SAINTS.map((s) => ({ id: s.id, en: s.en.split(' (')[0], hi: s.hi.split(' (')[0] })) }],
  view(S) {
    const cur = BHAKTI_SAINTS.find((x) => x.id === S.focus) || BHAKTI_SAINTS[0];
    const markers = BHAKTI_SAINTS.map((x) => ({ lon: x.lon, lat: x.lat, r: x.id === S.focus ? 9.5 : 5.5, fill: x.id === S.focus ? '#9333ea' : '#64748b', pulse: x.id === S.focus, label: x.id === S.focus ? { en: x.en.split(' (')[0], hi: x.hi.split(' (')[0] } : null }));
    const svg = indiaMapSvg({ w: 640, h: 410, markers, aria: `Selected Bhakti-associated regions, not a route; highlighting ${cur.en}` });
    return {
      plate: {
        src: 'assets/images/plates/t12-bhakti.jpg',
        en: 'Illustrative gathering for a Bhakti tradition — tap a pin to compare selected regional examples.',
        hi: 'भक्ति परंपरा का उदाहरणात्मक समागम — चुने हुए क्षेत्रीय उदाहरणों की तुलना के लिए पिन चुनें।',
        spots: [
          { x: 26, y: 54, en: 'Warkari poets and Marathi abhangs', hi: 'वारकरी कवि व मराठी अभंग', detail: b('Jnaneshwar, Janabai and Tukaram are associated with different centuries. This map groups them by tradition, not as one contemporaneous group or a travel route.', 'ज्ञानेश्वर, जनाबाई और तुकाराम अलग-अलग सदियों से जुड़े हैं। यह मानचित्र उन्हें एक परंपरा के अंतर्गत रखता है, एक ही समय का समूह या यात्रा-मार्ग नहीं दिखाता।'), set: { focus: 'warkari' } },
          { x: 54, y: 48, en: 'Kabir and Ravidas (Varanasi region)', hi: 'कबीर व रविदास (वाराणसी क्षेत्र)', detail: b('Their poetry is associated with critiques of ritual and social hierarchy. It does not show that caste divisions ended or that all communities participated equally.', 'उनकी कविता कर्मकांड और सामाजिक पदानुक्रम की आलोचना से जुड़ी है। इससे जाति-भेद समाप्त होना या सभी समुदायों की समान भागीदारी सिद्ध नहीं होती।'), set: { focus: 'kabir' } },
          { x: 80, y: 60, en: 'Guru Nanak and the langar tradition', hi: 'गुरु नानक व लंगर परंपरा', detail: b('Langar represents a Sikh ideal of shared food and community. To assess historical access and practice, consider evidence from a specific place and period.', 'लंगर साझा भोजन और समुदाय के सिख आदर्श को दर्शाता है। ऐतिहासिक पहुँच और व्यवहार समझने के लिए किसी विशिष्ट स्थान व काल के साक्ष्य देखें।'), set: { focus: 'nanak' } },
        ],
      },
      svg,
      aria: cur.en,
      lines: [
        { en: cur.en, hi: cur.hi, cls: 'balanced' },
        b('These traditions differ in date, language, practice and context. Some voices questioned social or ritual boundaries; access, institutions, women’s roles and effects varied. The dots show approximate associations, not a continuous route.', 'इन परंपराओं की तिथि, भाषा, प्रथा और संदर्भ अलग हैं। कुछ आवाज़ों ने सामाजिक या कर्मकांड की सीमाओं पर प्रश्न उठाए; पहुँच, संस्थाएँ, महिलाओं की भूमिकाएँ और प्रभाव अलग-अलग थे। बिंदु अनुमानित संबंध दिखाते हैं, निरंतर मार्ग नहीं।'),
      ],
    };
  },
  discover: [b('Select several examples and compare their dates, languages and ideas. What does this map show—and what can it not show? The approximate dots are not a travel route or proof of equal participation.', 'कई उदाहरण चुनकर उनकी तिथियों, भाषाओं और विचारों की तुलना करें। यह मानचित्र क्या दिखाता है और क्या नहीं? अनुमानित बिंदु यात्रा-मार्ग या समान भागीदारी का प्रमाण नहीं हैं।')],
  predictions: [
    {
      id: 'p1',
      stem: b('What can a study of Sikh langar and Assamese Namghar institutions examine?', 'सिख लंगर और असम के नामघर संस्थानों का अध्ययन किस बात की जाँच कर सकता है?'),
      options: [opt('shared', 'Ideas and settings for shared devotional or community participation, while practice and access varied by place and time', 'साझी भक्ति या सामुदायिक भागीदारी के विचार और स्थल—यह मानते हुए कि व्यवहार व पहुँच स्थान और समय के अनुसार बदले'), opt('universal', 'Proof that caste distinctions disappeared everywhere', 'इसका प्रमाण कि हर जगह जाति-भेद समाप्त हो गया')],
      run: (S) => { S.focus = 'nanak'; return 'shared'; },
      explain: () => b('These institutions offer examples for studying devotional and community life. They do not establish universal equality; compare evidence for a particular community and period.', 'ये संस्थाएँ भक्ति और सामुदायिक जीवन के अध्ययन के उदाहरण देती हैं। ये सार्वभौमिक समानता सिद्ध नहीं करतीं; किसी विशेष समुदाय और काल के साक्ष्य की तुलना करें।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('What can the use of a regional language in a devotional composition suggest?', 'भक्ति-रचना में क्षेत्रीय भाषा का उपयोग क्या संकेत दे सकता है?'),
      correct: 'access',
      options: [
        { id: 'access', ...b('It could reach audiences beyond some elite literary settings; who could hear, read or participate still varied.', 'यह कुछ अभिजात साहित्यिक परिवेशों से बाहर के श्रोताओं तक पहुँच सकती थी; कौन सुन, पढ़ या भाग ले सका, यह फिर भी अलग-अलग था।') },
        { id: 'same', ...b('Everyone across the subcontinent spoke and understood the same language.', 'पूरे उपमहाद्वीप में हर व्यक्ति एक ही भाषा बोलता और समझता था।'), why: b('The traditions used many languages and registers; a regional language did not reach everyone equally.', 'परंपराओं में अनेक भाषाएँ और रूप थे; क्षेत्रीय भाषा हर व्यक्ति तक समान रूप से नहीं पहुँची।') },
      ],
      explain: b('Regional-language compositions could make ideas accessible to additional audiences and enrich local literatures. Their audiences, forms and social effects varied; do not assume universal access.', 'क्षेत्रीय भाषाओं की रचनाएँ अतिरिक्त श्रोताओं तक विचार पहुँचा सकती थीं और स्थानीय साहित्य समृद्ध करती थीं। उनके श्रोता, रूप और सामाजिक प्रभाव अलग थे; सार्वभौमिक पहुँच न मानें।'),
      hint: b('Compare the language and date of several map examples.', 'मानचित्र के कई उदाहरणों की भाषा और तिथि की तुलना करें।'),
    },
  ],
  reflect: b('Choose a doha, abhang, vachana or bhajan from your region. What audience or concern does it address, and what context would help you interpret it?', 'अपने क्षेत्र का कोई दोहा, अभंग, वचन या भजन चुनें। वह किस श्रोता या चिंता से जुड़ता है, और उसकी व्याख्या के लिए कौन-सा संदर्भ चाहिए?'),
};

// ================================================================ T12.L5 Continuity-and-change timeline
export const continuityTimeline = {
  id: 'T12.L5',
  objective: b('Compare selected examples of continuity and change in farming, trade, money and governance across 1000–1700 CE. Treat the dated nodes as contextual examples, not a uniform national sequence.', '1000–1700 ई. के दौरान खेती, व्यापार, मुद्रा और शासन में निरंतरता व परिवर्तन के चुने हुए उदाहरणों की तुलना करें। तिथिबद्ध बिंदुओं को संदर्भ-उदाहरण मानें, पूरे देश का एकसमान क्रम नहीं।'),
  note: { kind: 'documented', en: 'Selected examples from different regions and regimes. Nodes are approximate, not to scale; practices and dates varied. See the linked NCERT chapters for classroom context.', hi: 'अलग-अलग क्षेत्रों और शासन-कालों के चुने हुए उदाहरण। बिंदु अनुमानित हैं, पैमाने के अनुसार नहीं; प्रथाएँ और तिथियाँ बदलती रहीं। कक्षा-संदर्भ के लिए जुड़े NCERT अध्याय देखें।' },
  init: () => ({ area: 'agri' }),
  controls: [{ id: 'area', type: 'chips', label: b('Domain of change', 'क्षेत्र चुनें'), options: [opt('agri', 'Agriculture & irrigation', 'कृषि व सिंचाई'), opt('money', 'Coins, Hundis & trade', 'मुद्रा, हुंडी व व्यापार'), opt('state', 'Village council vs state', 'ग्राम समाज व राज्य')] }],
  view(S) {
    const info = {
      agri: { c: b('Continuity: Seasonal farming and local irrigation continued in many places, with substantial regional variation.', 'निरंतरता: कई स्थानों पर मौसमी खेती और स्थानीय सिंचाई जारी रही, पर क्षेत्रीय अंतर भी महत्त्वपूर्ण थे।'), ch: b('Change: Crops from the Americas, including chilli, maize and potato, spread after 1500; adoption varied. Rahat / Persian-wheel use is not assigned one arrival date here.', 'परिवर्तन: अमेरिका से आई मिर्च, मक्का और आलू 1500 के बाद फैले; उनका अपनाना अलग-अलग था। यहाँ रहट / पर्शियन व्हील के आगमन की एक निश्चित तिथि नहीं दी गई है।') },
      money: { c: b('Continuity: Indian Ocean trade and merchant networks persisted, but goods, routes and participants changed.', 'निरंतरता: हिंद महासागर का व्यापार और व्यापारी नेटवर्क जारी रहे, पर वस्तुएँ, मार्ग और भागीदार बदलते रहे।'), ch: b('Change: The Sultanate tanka and the later rupee belong to different dynastic contexts. Hundis served as credit or payment instruments in some merchant networks; this is not one uniform currency system.', 'परिवर्तन: सल्तनत का टंका और बाद का रुपया अलग-अलग राजवंशीय संदर्भों के हैं। कुछ व्यापारी नेटवर्क में हुंडी साख या भुगतान का साधन थी; यह एक समान मुद्रा-व्यवस्था नहीं थी।') },
      state: { c: b('Continuity: Local councils or assemblies handled some community matters in some regions; their authority and roles varied.', 'निरंतरता: कुछ क्षेत्रों में स्थानीय परिषदें या सभाएँ सामुदायिक मामलों को देखती थीं; उनके अधिकार और भूमिकाएँ अलग-अलग थीं।'), ch: b('Change: Akbar’s late-16th-century zabt revenue assessment was used in some regions. It was not the only system or a uniform practice across India.', 'परिवर्तन: अकबर की 16वीं सदी के उत्तरार्ध की ज़ब्त राजस्व-मूल्यांकन पद्धति कुछ क्षेत्रों में लागू थी। यह भारत भर की एकमात्र या एकसमान व्यवस्था नहीं थी।') },
    }[S.area];
    const svg = `<svg viewBox="0 0 640 190" class="chart" role="img" xmlns="http://www.w3.org/2000/svg"><text class="txt sm mut" x="320" y="24" text-anchor="middle">${esc(P('Selected examples across 1000–1700 CE · not to scale', '1000–1700 ई. के चुने उदाहरण · पैमाने के अनुसार नहीं'))}</text><line x1="50" y1="100" x2="590" y2="100" stroke="var(--pri)" stroke-width="5"/><g data-set='{"area":"money"}' role="button" tabindex="0"><circle cx="90" cy="100" r="${S.area === 'money' ? 14 : 10}" fill="var(--pri)"/><text class="txt sm b" x="90" y="70" text-anchor="middle">${esc(P('13th c. · Tanka', '13वीं सदी · टंका'))}</text></g><g data-set='{"area":"agri"}' role="button" tabindex="0"><circle cx="320" cy="100" r="${S.area === 'agri' ? 14 : 10}" fill="var(--pri)"/><text class="txt sm b" x="320" y="70" text-anchor="middle">${esc(P('16th–17th c. · New crops', '16वीं–17वीं सदी · नई फसलें'))}</text></g><g data-set='{"area":"state"}' role="button" tabindex="0"><circle cx="550" cy="100" r="${S.area === 'state' ? 14 : 10}" fill="var(--pri)"/><text class="txt sm b" x="550" y="70" text-anchor="middle">${esc(P('Late 16th c. · Zabt', '16वीं सदी का उत्तरार्ध · ज़ब्त'))}</text></g><text class="txt b" x="320" y="156" text-anchor="middle">${esc(P('Dates and practices differed by region', 'तिथियाँ और प्रथाएँ क्षेत्रानुसार अलग थीं'))}</text></svg>`;
    return {
      plate: {
        src: 'assets/images/plates/t12-heritage.jpg',
        en: 'Selected examples of continuity and change across 1000–1700 CE. The timeline is approximate and not to scale; tap a pin or node to compare.',
        hi: '1000–1700 ई. में निरंतरता और परिवर्तन के चुने उदाहरण। समय-रेखा अनुमानित और पैमाने के अनुसार नहीं; तुलना के लिए पिन या बिंदु चुनें।',
        spots: [
          { x: 26, y: 54, en: 'Irrigation and crops from the Americas', hi: 'सिंचाई व अमेरिका से आई फसलें', detail: b('Maize, chilli and potato spread after 1500, with regional differences. The diagram does not assign a single arrival date to rahat / Persian-wheel irrigation.', 'मक्का, मिर्च और आलू 1500 के बाद फैले, पर क्षेत्रीय अंतर थे। चित्र रहट / पर्शियन व्हील सिंचाई के लिए एक निश्चित आगमन-तिथि नहीं देता।'), set: { area: 'agri' } },
          { x: 54, y: 44, en: 'Different coinage and merchant credit', hi: 'अलग मुद्राएँ व व्यापारी साख', detail: b('The tanka and later rupee belong to distinct dynastic settings. Some merchants used hundis for credit or payment; no connected list of city “banks” is implied.', 'टंका और बाद का रुपया अलग राजवंशीय संदर्भों के हैं। कुछ व्यापारी साख या भुगतान के लिए हुंडी का उपयोग करते थे; नगरों के “बैंकों” की कोई जुड़ी सूची अभिप्रेत नहीं है।'), set: { area: 'money' } },
          { x: 76, y: 74, en: 'Local institutions and revenue systems', hi: 'स्थानीय संस्थाएँ व राजस्व प्रणालियाँ', detail: b('Local authority varied. Akbar’s late-16th-century zabt assessment applied in some regions; it should not be treated as a uniform system across India.', 'स्थानीय अधिकार अलग-अलग थे। अकबर की 16वीं सदी के उत्तरार्ध की ज़ब्त पद्धति कुछ क्षेत्रों में लागू थी; इसे भारत भर की एकसमान व्यवस्था न मानें।'), set: { area: 'state' } },
        ],
      },
      svg, aria: `Continuity and change in ${S.area}`, lines: [info.c, info.ch],
    };
  },
  discover: [b('Compare the dates attached to the tanka, New-World crops and Akbar’s zabt. Which claims are regional examples rather than all-India rules? What sources would help check them?', 'टंका, नई दुनिया की फसलों और अकबर की ज़ब्त से जुड़ी तिथियों की तुलना करें। कौन-से दावे क्षेत्रीय उदाहरण हैं, पूरे भारत के नियम नहीं? उनकी जाँच में कौन-से स्रोत मदद करेंगे?')],
  predictions: [
    {
      id: 'p1',
      stem: b('What might a merchant use to arrange credit or payment across cities without carrying all the coin?', 'सारा सिक्का साथ ले जाए बिना नगरों के बीच साख या भुगतान की व्यवस्था के लिए व्यापारी क्या इस्तेमाल कर सकता था?'),
      options: [opt('hundi', 'A hundi, used within a merchant or banker network under agreed terms', 'हुंडी, जिसका उपयोग व्यापारी या साहूकार के नेटवर्क में तय शर्तों के अनुसार होता था'), opt('wire', 'A modern internet mobile app', 'आधुनिक इंटरनेट मोबाइल ऐप')],
      run: (S) => { S.area = 'money'; return 'hundi'; },
      explain: () => b('Historical hundis were credit or payment instruments in some merchant networks. Their use depended on people, places and terms; they were not modern banknotes or a guarantee of risk-free travel.', 'ऐतिहासिक हुंडी कुछ व्यापारी नेटवर्क में साख या भुगतान का साधन थी। उनका उपयोग व्यक्ति, स्थान और शर्तों पर निर्भर करता था; वे आधुनिक बैंकनोट या जोखिम-मुक्त यात्रा की गारंटी नहीं थीं।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('Which group of crops from the Americas spread into South Asia after 1500 CE, though adoption differed by region?', 'अमेरिका से आई फसलों का कौन-सा समूह 1500 ई. के बाद दक्षिण एशिया में फैला, हालाँकि उनका अपनाना क्षेत्रानुसार अलग था?'),
      correct: 'chillies',
      options: [
        { id: 'chillies', ...b('Chillies, potatoes, tomatoes and maize (originally from the Americas)', 'मिर्च, आलू, टमाटर और मक्का (मूलतः अमेरिका महाद्वीप से)') },
        { id: 'rice', ...b('Rice and black pepper', 'चावल और काली मिर्च'), why: b('Rice and black pepper were native to India millennia earlier.', 'चावल और काली मिर्च हज़ारों वर्ष पहले से भारत की उपज हैं।') },
      ],
      explain: b('Several crops originating in the Americas spread to South Asia after 1492; their arrival and adoption were not simultaneous everywhere. The 16th–17th-century label is a broad teaching range, not one exact date.', '1492 के बाद अमेरिका-मूल की कई फसलें दक्षिण एशिया में फैलीं; उनका आगमन और अपनाना हर जगह एक साथ नहीं हुआ। 16वीं–17वीं सदी की सीमा व्यापक शिक्षण-संदर्भ है, कोई एक सटीक तिथि नहीं।'),
      hint: b('Check the Agriculture & irrigation example and its date range.', 'कृषि व सिंचाई का उदाहरण और उसकी तिथि-सीमा देखें।'),
    },
  ],
  reflect: b('Name one example of continuity and one of change. What evidence and dates would you need before saying how old or widespread each was?', 'निरंतरता और परिवर्तन का एक-एक उदाहरण दें। यह कहने से पहले कि वे कितने पुराने या व्यापक थे, आपको कौन-से साक्ष्य और तिथियाँ चाहिए होंगी?'),
};
