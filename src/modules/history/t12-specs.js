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
  objective: b('Design an Indian hill fort balancing bastions, bent defensive gates, double walls, rainwater cisterns and grain storage against long sieges.', 'लंबे घेरे से बचने के लिए बुर्ज, टेढ़े द्वार, दोहरी प्राचीर, वर्षा-जल कुंड व अन्न भंडार के साथ भारतीय पहाड़ी दुर्ग का डिज़ाइन बनाएँ।'),
  note: { kind: 'reconstruction', en: 'Simplified schematic inspired by Chittorgarh, Kumbhalgarh, Raigad and Golconda fort engineering. Scores are invented teaching indices, not historical siege probabilities.', hi: 'चित्तौड़गढ़, कुंभलगढ़, रायगढ़ व गोलकोंडा से प्रेरित सरल रेखाचित्र। स्कोर काल्पनिक शिक्षण सूचक हैं, वास्तविक घेराबंदी संभावना नहीं।' },
  init: () => ({ bastions: 4, bentGate: true, cisterns: 3, granaryMonths: 8, doubleWall: true }),
  controls: [
    { id: 'bastions', type: 'slider', label: b('Corner/flank bastions (burj)', 'बुर्ज संख्या'), min: 2, max: 8, step: 1 },
    { id: 'bentGate', type: 'toggle', label: b('Zig-zag bent gate (slows charges)', 'टेढ़ा मुख्य द्वार (सीधे हमले धीमे करे)') },
    { id: 'doubleWall', type: 'toggle', label: b('Double concentric inner rampart', 'दोहरी भीतरी प्राचीर') },
    { id: 'cisterns', type: 'slider', label: b('Rock-cut rainwater cisterns (baori/tanka)', 'वर्षा जल कुंड / बावड़ी'), min: 0, max: 5, step: 1 },
    { id: 'granaryMonths', type: 'slider', label: b('Stored grain supply (months)', 'अन्न भंडार (महीने)'), min: 2, max: 14, step: 2 },
  ],
  view(S) {
    const f = H.fortDesign(S);
    let g = `<rect x="20" y="16" width="600" height="220" rx="10" fill="#e7e5e4" stroke="#78716c"/>`;
    // Plan view of fort
    g += `<rect x="70" y="34" width="320" height="184" rx="10" fill="#d6b48c" stroke="#7c2d12" stroke-width="5"/>`;
    if (S.doubleWall) g += `<rect x="115" y="64" width="230" height="124" rx="6" fill="none" stroke="#9a3412" stroke-width="4" stroke-dasharray="10 4"/>`;
    for (let i = 0; i < S.bastions; i++) {
      const ang = (i / S.bastions) * Math.PI * 2;
      const bx = 230 + Math.cos(ang) * 155, by = 126 + Math.sin(ang) * 88;
      g += `<circle cx="${bx.toFixed(0)}" cy="${by.toFixed(0)}" r="11" fill="#7c2d12" stroke="#fff" stroke-width="1.5"/>`;
    }
    if (S.bentGate) g += `<path d="M210,218 L210,235 L252,235" fill="none" stroke="#1e293b" stroke-width="6"/><text class="txt sm b" x="230" y="210" text-anchor="middle">${esc(P('Bent gate', 'टेढ़ा द्वार'))}</text>`;
    for (let i = 0; i < S.cisterns; i++) g += `<rect x="${145 + i * 32}" y="135" width="22" height="22" rx="3" fill="#0284c7" stroke="#fff"/>`;
    g += `<rect x="180" y="84" width="100" height="34" rx="4" fill="#a16207"/><text class="txt sm b" x="230" y="105" text-anchor="middle" fill="#fff">${esc(P('Granary', 'अन्नागार'))}</text>`;
    // Score readouts on right (explicitly toy indices)
    const col = f.overall >= 75 ? '#146c2e' : f.overall >= 50 ? '#d97706' : '#c0392b';
    g += `<text class="txt b" x="505" y="68" text-anchor="middle">${esc(P('Defence index', 'रक्षा सूचक'))}: ${f.defence}</text>`;
    g += `<text class="txt b" x="505" y="108" text-anchor="middle">${esc(P('Supply index', 'आपूर्ति सूचक'))}: ${f.siegeEndurance}</text>`;
    g += `<text class="txt b" x="505" y="158" text-anchor="middle" fill="${col}">${esc(P('Model score (toy)', 'मॉडल स्कोर (काल्पनिक)'))}: ${f.overall}</text>`;
    return {
      plate: {
        src: 'assets/images/plates/t12-fort.jpg',
        en: 'Indian hill-fort defences: tap the circular stone bastions, 90° bent Hathipol gate or stepped baori water cistern.',
        hi: 'पहाड़ी दुर्ग रक्षा-व्यवस्था: गोलाकार बुर्ज, टेढ़े हाथीपोल द्वार व सीढ़ीदार जल बावड़ी पर टैप करें।',
        spots: [
          { x: 16, y: 64, en: '8 Flank Bastions + Double Rampart', hi: '8 बुर्ज व दोहरी प्राचीर', detail: b('Layered circular bastions give defenders cross-fire coverage.', 'गोलाकार बुर्ज व दोहरी दीवारें चारों ओर से रक्षकों को सुरक्षित कोण देती हैं।'), set: { bastions: 8, doubleWall: true } },
          { x: 56, y: 44, en: 'Zig-Zag Bent Gate (Hathipol)', hi: 'टेढ़ा द्वार (हाथीपोल)', detail: b('Sharp 90° turn breaks war-elephant ramming momentum.', '90° का मोड़ भारी दरवाज़ों पर हाथी के सीधे प्रहार का वेग कम करता है।'), set: { bentGate: true } },
          { x: 82, y: 78, en: '5 Baori Cisterns + 12-Mo Granary', hi: '5 जल बावड़ी व 12 माह अन्न', detail: b('Captured monsoon rock cisterns beside vaulted granary support longer defence.', 'चट्टानी वर्षा-जल कुंड व अन्न भंडार लंबी घेराबंदी में सहारा देते हैं।'), set: { cisterns: 5, granaryMonths: 12 } },
        ],
      },
      svg: `<svg viewBox="0 0 640 250" class="chart" role="img" xmlns="http://www.w3.org/2000/svg">${g}</svg>`,
      aria: `Illustrative fort index ${f.overall}: defence ${f.defence}, supply ${f.siegeEndurance}`,
      lines: [
        { en: `Toy model index: ${f.overall}/100 (Wall defence ${f.defence}, Water & grain ${f.siegeEndurance}). These invented weights illustrate design trade-offs, not real siege outcomes.`, hi: `काल्पनिक मॉडल सूचक: ${f.overall}/100 (प्राचीर रक्षा ${f.defence}, जल व अन्न ${f.siegeEndurance})। ये काल्पनिक भार डिज़ाइन संतुलन दिखाते हैं, वास्तविक युद्ध परिणाम नहीं।`, cls: f.overall >= 75 ? 'balanced' : 'warn' },
        b('Real sieges also depended on alliances, leadership, relief armies, disease and treason — water and grain were critical, though not the only factors.', 'वास्तविक घेराबंदी गठबंधन, नेतृत्व, सहायक सेना, बीमारी और राजनीति पर भी निर्भर करती थी — जल व अन्न महत्त्वपूर्ण थे, पर अकेले कारक नहीं।'),
      ],
    };
  },
  discover: [b('Give your fort 8 bastions and double walls, then set cisterns to 0. Why does siege endurance drop dramatically?', '8 बुर्ज व दोहरी दीवार रखकर जल कुंड 0 कर दें। घेराबंदी क्षमता तेज़ी से क्यों गिरती है?')],
  predictions: [
    {
      id: 'p1',
      stem: b('Why did Indian hill forts build L-shaped or zig-zag gateways (like Hathipol) rather than straight entrances?', 'भारतीय पहाड़ी दुर्गों में सीधे प्रवेश द्वार के बजाय L-आकार या टेढ़ा द्वार क्यों बनाया जाता था?'),
      options: [opt('charge', 'To block war elephants from charging at full speed into wooden gates while exposing attackers to flanking walls', 'ताकि युद्ध-हाथी पूरी गति से लकड़ी के फाटक न तोड़ सकें और हमलावर दीवारों की मार में आएँ'), opt('view', 'So carts could drive faster', 'ताकि गाड़ियाँ तेज़ निकल सकें')],
      run: (S) => { S.bentGate = true; return 'charge'; },
      explain: () => b('A 90-degree turn kills momentum before battering the iron-spiked teak doors.', '90 डिग्री का मोड़ दरवाज़े तोड़ने की गति को खत्म कर देता था।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('What single inner feature let hill forts like Chittorgarh or Raigad endure months-long sieges far above rivers?', 'नदियों से बहुत ऊँचाई पर स्थित चित्तौड़गढ़ या रायगढ़ जैसे दुर्गों को महीनों की घेराबंदी सहने की शक्ति किसने दी?'),
      correct: 'water',
      options: [
        { id: 'water', ...b('Rock-cut rainwater cisterns, stepwells (baoris) and underground granaries catching monsoon rain.', 'मानसूनी वर्षा सहेजने वाले पहाड़ी जल कुंड, बावड़ियाँ व भूमिगत अन्नागार।') },
        { id: 'tunnel', ...b('Plastic water pipes pumped by diesel engines.', 'डीज़ल पंप से चलने वाले प्लास्टिक पाइप।'), why: b('Medieval forts engineered gravity catchment channels into stone reservoirs.', 'मध्यकालीन दुर्गों ने ढलान चैनलों से पत्थर के कुंडों में वर्षा जल संचित किया।') },
      ],
      explain: b('Water engineering on stone summits was as decisive as thick bastions.', 'पहाड़ी शिखर पर जल अभियांत्रिकी मोटी दीवारों जितनी ही निर्णायक थी।'),
      hint: b('Slide Rock-cut cisterns from 0 to 4.', 'वर्षा जल कुंड स्लाइडर को 0 से 4 पर ले जाएँ।'),
    },
  ],
  reflect: b('Notice how a fort is both a military shelter and a miniature planned water-harvesting city. What happens inside if water runs out?', 'ध्यान दें कि दुर्ग केवल किला नहीं बल्कि एक लघु जल-संचयन नगर भी है। जल समाप्त होने पर भीतर क्या स्थिति होगी?'),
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
  { id: 'alvar', lon: 79.1, lat: 10.8, en: 'Alvars & Nayanars (Tamil Nadu, 6th–9th c.)', hi: 'अलवार व नयनार (तमिलनाडु)' },
  { id: 'basava', lon: 75.7, lat: 16.8, en: 'Basavanna & Akka Mahadevi (Karnataka, 12th c.)', hi: 'बसवन्ना व अक्का महादेवी (कर्नाटक)' },
  { id: 'warkari', lon: 75.3, lat: 17.7, en: 'Jnaneshwar, Tukaram & Janabai (Maharashtra)', hi: 'ज्ञानेश्वर, तुकाराम व जनाबाई (महाराष्ट्र)' },
  { id: 'kabir', lon: 83.0, lat: 25.3, en: 'Kabir, Ravidas & Tulsidas (Varanasi)', hi: 'कबीर व रविदास (वाराणसी)' },
  { id: 'nanak', lon: 74.8, lat: 31.6, en: 'Guru Nanak Dev (Punjab, Langar equality)', hi: 'गुरु नानक देव (पंजाब)' },
  { id: 'mira', lon: 73.9, lat: 25.8, en: 'Mirabai (Merta / Mewar, Rajasthan)', hi: 'मीराबाई (मेवाड़, राजस्थान)' },
  { id: 'sankardev', lon: 92.8, lat: 26.5, en: 'Srimanta Sankardev (Assam Namghar)', hi: 'श्रीमंत शंकरदेव (असम नामघर)' },
];

export const bhaktiNetwork = {
  id: 'T12.L4',
  objective: b('Map how Bhakti and Sufi traditions travelled across regions from South to North and East India, challenging caste/ritual barriers through vernacular devotion.', 'मानचित्र पर देखें कि भक्ति व सूफी परंपराएँ दक्षिण से उत्तर व पूर्व भारत में कैसे फैलीं और लोकभाषा द्वारा समता का संदेश दिया।'),
  note: { kind: 'documented', en: 'Approximate centres mapped on modern state outlines; traditions spanned roughly the 6th to 17th centuries CE. Dashed spokes show broad cultural links, not one single travel route.', hi: 'आधुनिक राज्य रूपरेखा पर अनुमानित केंद्र; परंपराएँ लगभग 6वीं से 17वीं सदी ई. तक फैलीं। बिंदुकित रेखाएँ व्यापक सांस्कृतिक संवाद दिखाती हैं, कोई एक यात्रा-मार्ग नहीं।' },
  init: () => ({ focus: 'warkari' }),
  controls: [{ id: 'focus', type: 'chips', label: b('Saint / movement', 'संत / परंपरा चुनें'), options: BHAKTI_SAINTS.map((s) => ({ id: s.id, en: s.en.split(' (')[0], hi: s.hi.split(' (')[0] })) }],
  view(S) {
    const cur = BHAKTI_SAINTS.find((x) => x.id === S.focus) || BHAKTI_SAINTS[0];
    // Connect the selected centre loosely to others as dialogue links rather than implying one chronological straight road.
    const paths = BHAKTI_SAINTS.filter((x) => x.id !== cur.id).map((x) => ({ coords: [[cur.lon, cur.lat], [x.lon, x.lat]], stroke: '#c026d3', width: 1.5, dash: '5 5' }));
    const markers = BHAKTI_SAINTS.map((x) => ({ lon: x.lon, lat: x.lat, r: x.id === S.focus ? 9.5 : 5.8, fill: x.id === S.focus ? '#9333ea' : '#64748b', pulse: x.id === S.focus, label: x.id === S.focus ? { en: x.en.split(' (')[0], hi: x.hi.split(' (')[0] } : null }));
    const svg = indiaMapSvg({ w: 640, h: 410, paths, markers, aria: `Bhakti network map highlighting ${cur.en}` });
    return {
      plate: {
        src: 'assets/images/plates/t12-bhakti.jpg',
        en: 'Bhakti community gathering in spoken vernaculars — tap pins to spotlight Warkari, Kabir/Ravidas or Guru Nanak traditions.',
        hi: 'लोकभाषा में भक्ति कीर्तन समागम — वारकरी, कबीर/रविदास व गुरु नानक परंपरा देखने हेतु पिन पर टैप करें।',
        spots: [
          { x: 26, y: 54, en: 'Maharashtra Warkari Abhangs', hi: 'महाराष्ट्र वारकरी अभंग', detail: b('Jnaneshwar, Tukaram & Janabai carried Marathi verse to pilgrims across communities.', 'ज्ञानेश्वर, तुकाराम व जनाबाई ने मराठी अभंगों से समता का संदेश दिया।'), set: { focus: 'warkari' } },
          { x: 54, y: 48, en: 'Varanasi Nirguna Verse (Kabir/Ravidas)', hi: 'कबीर व रविदास (वाराणसी)', detail: b('Artisan-poets challenged empty ritual and caste division in sharp couplets.', 'बुनकर व चर्मकार संतों ने दोहों से आडंबर व जाति-भेद को चुनौती दी।'), set: { focus: 'kabir' } },
          { x: 80, y: 60, en: 'Punjab Langar Equality (Guru Nanak)', hi: 'गुरु नानक व लंगर (पंजाब)', detail: b('Shared community meals made social equality everyday practice.', 'साझा लंगर ने समानता को कविता से दैनिक जीवन में उतारा।'), set: { focus: 'nanak' } },
        ],
      },
      svg,
      aria: cur.en,
      lines: [
        { en: cur.en, hi: cur.hi, cls: 'balanced' },
        b('Many Bhakti and Sufi traditions questioned caste or ritual barriers and composed in spoken languages. However, practices varied by place and period, and social inequalities did not vanish everywhere.', 'कई भक्ति व सूफी परंपराओं ने जाति व कर्मकांड की सीमाओं पर प्रश्न उठाए और लोकभाषा में रचना की। किंतु व्यवहार स्थान और समय के साथ अलग था, और असमानता हर जगह समाप्त नहीं हुई।'),
      ],
    };
  },
  discover: [b('Switch across Tamil Nadu, Karnataka, Maharashtra, Varanasi, Punjab and Assam. Notice why these centres are shown as a web of regional dialogues rather than one single line.', 'तमिलनाडु, कर्नाटक, महाराष्ट्र, वाराणसी, पंजाब व असम चुनें। देखें कि इन्हें एक सीधी रेखा के बजाय क्षेत्रीय संवाद के जाल के रूप में क्यों दिखाया गया है।')],
  predictions: [
    {
      id: 'p1',
      stem: b('How did Guru Nanak’s Langar and Sankardev’s Namghar reshape everyday community life?', 'गुरु नानक के लंगर और शंकरदेव के नामघर ने सामुदायिक जीवन को कैसे बदला?'),
      options: [opt('eq', 'Everyone sat and ate or sang side by side regardless of caste or wealth', 'जाति या धन के भेदभाव बिना सब साथ बैठकर भोजन व कीर्तन करते थे'), opt('sep', 'They closed doors to ordinary villagers', 'वे आम ग्रामीणों के लिए बंद थे')],
      run: (S) => { S.focus = 'nanak'; return 'eq'; },
      explain: () => b('Shared kitchens and community prayer halls turned equality from poetry into daily practice.', 'साझा रसोई व सभा-घरों ने समानता को कविता से दैनिक जीवन में उतारा।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('Why did Bhakti poets sing in Tamil, Marathi, Hindi/Awadhi and Assamese rather than keeping teachings locked in scholarly treatises?', 'भक्ति संतों ने उपदेश केवल कठिन शास्त्रों के बजाय तमिल, मराठी, अवधी और असमिया गीतों में क्यों गाए?'),
      correct: 'reach',
      options: [
        { id: 'reach', ...b('So farmers, artisans and families everywhere could understand, remember and sing them together.', 'ताकि किसान, शिल्पकार और सभी परिवार उन्हें समझ सकें, याद रख सकें व साथ गा सकें।') },
        { id: 'forget', ...b('So nobody could understand them.', 'ताकि कोई समझ न सके।'), why: b('Vernacular songs made philosophy accessible across regions.', 'लोकभाषा के गीतों ने दर्शन को सर्वसुलभ बनाया।') },
      ],
      explain: b('Oral songs carried ideas of compassion and dignity across the subcontinent.', 'मौखिक पदों ने करुणा व समानता के विचार पूरे उपमहाद्वीप में पहुँचाए।'),
      hint: b('Click through three saints on the India map.', 'मानचित्र पर तीन संतों को चुनें।'),
    },
  ],
  reflect: b('Recall any couplet (doha), abhang, vachana or bhajan you have heard in your home region and what social message it gives.', 'अपने क्षेत्र का कोई दोहा, अभंग, वचन या भजन याद करें और बताएँ कि वह क्या सामाजिक संदेश देता है।'),
};

// ================================================================ T12.L5 Continuity-and-change timeline
export const continuityTimeline = {
  id: 'T12.L5',
  objective: b('Distinguish continuities from changes in economy, agriculture, currency and state governance across 1000–1700 CE.', '1000–1700 ई. में अर्थव्यवस्था, कृषि, मुद्रा और राज्य शासन में निरंतरता तथा परिवर्तन की पहचान करें।'),
  note: { kind: 'documented', en: 'Overlapping themes across 1000–1700 CE. Labels show domains of continuity and change, not abrupt switches in a single year.', hi: '1000–1700 ई. में परस्पर जुड़ते विषय। लेबल निरंतरता व परिवर्तन के क्षेत्र दिखाते हैं, किसी एक वर्ष में अचानक बदलाव नहीं।' },
  init: () => ({ area: 'agri' }),
  controls: [{ id: 'area', type: 'chips', label: b('Domain of change', 'क्षेत्र चुनें'), options: [opt('agri', 'Agriculture & irrigation', 'कृषि व सिंचाई'), opt('money', 'Coins, Hundis & trade', 'मुद्रा, हुंडी व व्यापार'), opt('state', 'Village council vs state', 'ग्राम समाज व राज्य')] }],
  view(S) {
    const info = {
      agri: { c: b('Continuity: Monsoon farming, village ploughs & traditional tanks.', 'निरंतरता: मानसूनी खेती, हल व पारंपरिक तालाब।'), ch: b('Change: Persian wheel (rahat) expanded deeper well irrigation; New-World crops (potato, chilli, maize) spread from the 16th–17th c.', 'परिवर्तन: रहट (पर्शियन व्हील) से गहरे कुओं से सिंचाई बढ़ी; 16वीं–17वीं सदी से आलू, मिर्च, मक्का जैसी नई फसलें फैलीं।') },
      money: { c: b('Continuity: Indian spices, cotton textiles & coastal ports remained active across regions.', 'निरंतरता: भारतीय मसाले, सूती वस्त्र व तटीय बंदरगाह सक्रिय बने रहे।'), ch: b('Change: Standardised silver tanka/rupaiya coins and Hundi (credit bills) widened links across Surat, Agra, Patna & Dhaka.', 'परिवर्तन: मानक चाँदी का टंका/रुपया व हुंडी (साख-पत्र) ने सूरत, आगरा, पटना व ढाका के व्यापार को जोड़ा।') },
      state: { c: b('Continuity: Village assemblies & craft guilds handled many everyday local disputes.', 'निरंतरता: ग्राम सभाएँ व शिल्पी संघ अनेक स्थानीय विवाद सुलझाते रहे।'), ch: b('Change: Written land-revenue registers (zabt / surveys), artillery and mansab/jagirdari systems spread unevenly across regions.', 'परिवर्तन: लिखित भूमि-राजस्व पंजिका (ज़ब्त प्रणाली), तोपखाना व मनसबदारी व्यवस्था अलग क्षेत्रों में अलग ढंग से फैली।') },
    }[S.area];
    const svg = `<svg viewBox="0 0 640 190" class="chart" role="img" xmlns="http://www.w3.org/2000/svg"><line x1="50" y1="95" x2="590" y2="95" stroke="var(--pri)" stroke-width="5"/><g data-set='{"area":"agri"}' role="button" tabindex="0"><circle cx="110" cy="95" r="${S.area === 'agri' ? 14 : 10}" fill="var(--pri)"/><text class="txt sm b" x="110" y="68" text-anchor="middle">${esc(P('Farms & Rahat', 'कृषि व रहट'))}</text></g><g data-set='{"area":"money"}' role="button" tabindex="0"><circle cx="320" cy="95" r="${S.area === 'money' ? 14 : 10}" fill="var(--pri)"/><text class="txt sm b" x="320" y="68" text-anchor="middle">${esc(P('Coins & Hundi', 'मुद्रा व हुंडी'))}</text></g><g data-set='{"area":"state"}' role="button" tabindex="0"><circle cx="530" cy="95" r="${S.area === 'state' ? 14 : 10}" fill="var(--pri)"/><text class="txt sm b" x="530" y="68" text-anchor="middle">${esc(P('Panchayat & Zabt', 'पंचायत व ज़ब्त'))}</text></g><text class="txt sm mut" x="50" y="122">1000 CE</text><text class="txt sm mut" x="590" y="122" text-anchor="end">1700 CE</text><text class="txt b" x="320" y="154" text-anchor="middle">${esc(P('Continuity and change across seven centuries', 'सात शताब्दियों में निरंतरता और परिवर्तन'))}</text></svg>`;
    return {
      plate: {
        src: 'assets/images/plates/t12-heritage.jpg',
        en: 'Seven centuries of continuity & transformation (1000–1700 CE) — tap pins or timeline nodes below.',
        hi: '1000–1700 ई. में निरंतरता व परिवर्तन — नीचे पिन या समय-बिंदुओं पर टैप करके क्षेत्र बदलें।',
        spots: [
          { x: 26, y: 54, en: 'Persian Wheel & Columbian Crops', hi: 'रहट सिंचाई व नई फसलें', detail: b('Monsoon farming stayed rooted while chillies, potatoes & rahat wheels transformed farms.', 'मानसूनी खेती बनी रही पर रहट व आलू-मिर्च जैसी नई फसलों ने क्रांति लाई।'), set: { area: 'agri' } },
          { x: 54, y: 44, en: 'Silver Tanka/Rupaiya & Hundi Bills', hi: 'टंका/रुपया व हुंडी साख-पत्र', detail: b('Indian textiles kept global leadership while Sarraf Hundi paper settled long-distance trade.', 'सूती वस्त्र अग्रणी रहे और हुंडी से बिना भारी सिक्के ढोए व्यापार चला।'), set: { area: 'money' } },
          { x: 76, y: 74, en: 'Village Panchayats vs Land Registers', hi: 'ग्राम पंचायत बनाम ज़ब्त पंजिका', detail: b('Local councils settled everyday disputes even as Zabt surveys central-taxed crops.', 'केंद्रीय भूमि-पंजिका के बावजूद ग्राम पंचायतें दैनिक विवाद निपटाती रहीं।'), set: { area: 'state' } },
        ],
      },
      svg, aria: `Continuity and change in ${S.area}`, lines: [info.c, info.ch],
    };
  },
  discover: [b('Look across Agriculture, Currency and Governance. Notice daily village continuity persisted even when emperors changed!', 'कृषि, मुद्रा व शासन तीनों देखें। ध्यान दें कि सम्राट बदलने पर भी ग्रामीण ढाँचा कैसे टिका रहा!')],
  predictions: [
    {
      id: 'p1',
      stem: b('How did a merchant in 1650 safely send money from Agra to Surat without hauling heavy bags of silver coins over bandit roads?', '1650 ई. में कोई व्यापारी आगरा से सूरत बिना भारी चाँदी के थैले ढोए सुरक्षित धन कैसे भेजता था?'),
      options: [opt('hundi', 'By buying a paper Hundi (credit bill of exchange) from a banker redeemable in Surat', 'सराफ़ से हुंडी (कागज़ी साख-पत्र) खरीदकर जिसे सूरत में भुनाया जाता था'), opt('wire', 'By internet mobile app', 'मोबाइल ऐप द्वारा')],
      run: (S) => { S.area = 'money'; return 'hundi'; },
      explain: () => b('Sarrafs (indigenous bankers) operated trusted Hundi networks spanning major Indian cities and even Red Sea ports.', 'सराफ़ों का भरोसेमंद हुंडी नेटवर्क पूरे भारत और पश्चिमी बंदरगाहों तक काम करता था।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('Which everyday crops now central to Indian cooking actually arrived only after 1500 CE via global sea routes?', 'भारतीय रसोई की कौन-सी आम फसलें वास्तव में 1500 ई. के बाद समुद्री मार्गों से भारत पहुँचीं?'),
      correct: 'chillies',
      options: [
        { id: 'chillies', ...b('Chillies, potatoes, tomatoes and maize (originally from the Americas)', 'मिर्च, आलू, टमाटर और मक्का (मूलतः अमेरिका महाद्वीप से)') },
        { id: 'rice', ...b('Rice and black pepper', 'चावल और काली मिर्च'), why: b('Rice and black pepper were native to India millennia earlier.', 'चावल और काली मिर्च हज़ारों वर्ष पहले से भारत की उपज हैं।') },
      ],
      explain: b('The Columbian Exchange reshaped Indian farms and kitchens during the 16th–17th centuries.', '16वीं–17वीं सदी के वैश्विक आदान-प्रदान ने भारतीय खेती और खान-पान को नया रूप दिया।'),
      hint: b('Check the Agriculture & irrigation timeline card.', 'कृषि व सिंचाई कार्ड पढ़ें।'),
    },
  ],
  reflect: b('Give one example from your family or village of something that has stayed similar for centuries and one thing that changed completely.', 'अपने घर या गाँव से एक ऐसी चीज़ बताएँ जो सदियों से लगभग वैसी है और एक जो पूरी तरह बदल गई।'),
};
