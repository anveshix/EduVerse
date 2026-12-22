// T13 Living Cutaways: India and the World-I (1900 BCE–1200 CE).
// Scene 01: Indian Ocean monsoon port (Arikamedu / Muziris-type) with bobbing dhows, amphorae, bead furnace & monsoon flip.
// Scene 02: Mountain pass caravan, stupa monastery & astronomy courtyard (Aryabhata boat simile + manuscript exchange).
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, E, G, HID, RECON,
  FLAME, SMOKE, CLOUD, BIRD, FLOW, BOB, DHOW, PALM, TREE, POT, COINS, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  ncert: { url: 'https://ncert.nic.in/textbook/pdf/fees106.pdf', label: b('NCERT: India and Early Connections', 'NCERT: भारत और प्रारंभिक संपर्क') },
  unesco: { url: 'https://whc.unesco.org/en/list/1502/', label: b('UNESCO: Archaeological Site of Nalanda', 'यूनेस्को: नालंदा महाविहार') },
};

// ============================================================ Scene 01 — Monsoon Trade Port (300 m × 62 m)
function monsoonPortSvg() {
  const wl = 38;
  const qy = 33;
  let s = DEFS + BG(300, 62, '#e7c6a5', '#1e5c82') + R(0, 0, 300, 62, 'url(#cutSkyWarm)');
  s += C(262, 10, 4, '#f4bf46', 'stroke="none" opacity=".92"');
  s += CLOUD(48, 12, 1.3, 0) + CLOUD(168, 9, 1.4, -5) + BIRD(122, 17, 1.1, -2);

  // Indian Ocean water cutaway & sandy seabed
  s += R(0, wl, 162, 24, 'url(#cutSea)') + R(0, wl, 162, 2.2, 'url(#cutWater)', 'opacity=".8"');
  s += P([[0, 56], [42, 54], [98, 57], [162, 52], [162, 62], [0, 62]], '#9a825c');
  s += FLOW('M12 41H148', '#dff4ff', 1.5, 'opacity=".7"');

  // Stone quay & coastal soil
  s += R(156, qy, 144, 29, 'url(#cutDeep)') + BR(153, qy, 5, 22, 'url(#cutStone)');
  s += PALM(284, qy, 13, -1) + PALM(212, qy, 11, -4);

  const surv = [], rec = [];
  // Coastal beacon / lighthouse tower (schematic)
  surv.push(BR(157, qy - 11, 5.5, 11, 'url(#cutStone)'), FLAME(159.8, qy - 11.4, 1.15));
  rec.push(BR(156.2, qy - 13.5, 7, 2.5, 'url(#cutStone)', RECON));

  // Roman wine amphorae & pepper sacks warehouse
  surv.push(
    BR(174, qy - 7.5, 34, 7.5, 'url(#cutBrick)'),
    R(176, qy - 5.8, 30, 5.8, '#f6e7c9'),
    POT(180, qy, 1.6, '#b9552f'), POT(183, qy, 1.5, '#a24d2b'), POT(186, qy, 1.6, '#b9552f'),
    // Black pepper sacks & gold coins counter
    E(195, qy - 1.1, 2.2, 1.3, '#5c4b37'), E(200, qy - 1.1, 2.2, 1.3, '#4e3f2d'),
    COINS(191, qy - 0.1, 4, '#e6b422', 0.85),
  );
  rec.push(BR(173, qy - 9, 36, 1.5, '#8b5a2b', RECON));

  // Tamil bead-making furnace & workshop (Arikamedu-type)
  surv.push(
    BR(222, qy - 6.5, 30, 6.5, 'url(#cutMud)'),
    R(224, qy - 5, 26, 5, '#f2e1be'),
    BR(228, qy - 2.6, 5, 2.6, 'url(#cutBrick)'),
    R(229.4, qy - 1.3, 2.2, 1.3, '#2b1f18'),
    FLAME(230.5, qy - 0.1, 0.8),
    ...[0, 1, 2, 3, 4].map((i) => C(238 + i * 1.1, qy - 0.8, 0.36, '#c4421f', 'stroke-width=".5"')),
  );
  rec.push(BR(221.2, qy - 7.8, 31.6, 1.3, '#8b5a2b', RECON));
  surv.push(SMOKE(230.5, qy - 3.6, 0.95, -2));

  // Bobbing merchant vessels: Roman/Mediterranean ship & Indian Ocean dhow
  const ships = BOB(DHOW(46, wl + 0.4, 1, '#efe4c8', '#6b4226', POT(-4.6, -4, 1.4, '#b9552f') + POT(-2.4, -4, 1.3, '#a24d2b')), 0)
    + BOB(DHOW(112, wl + 0.5, -1, '#fae3b4', '#854d27', E(-4, -5.0, 2.0, 1.15, '#4e3f2d')), -1.8);

  // Monsoon wind overlays
  const swWind = FLOW('M12 22Q58 18 118 22T152 24', '#0284c7', 3) + FLOW('M26 28Q72 24 128 28', '#0284c7', 2.4);
  const neWind = FLOW('M152 23Q108 26 52 22T14 24', '#c2410c', 3) + FLOW('M140 29Q92 31 32 28', '#c2410c', 2.4);

  s += G('ships', ships) + G('structures', surv.join('')) + G('recon', rec.join(''));
  s += G('swmonsoon', swWind, HID) + G('nemonsoon', neWind, HID);
  return s;
}

const portPins = [
  { id: 'sw', n: 1, x: 46, y: 27, zoom: 120, tag: 'evidence', lo: 'T13.O1',
    title: b('Riding the southwest monsoon', 'दक्षिण-पश्चिम मानसून की सवारी'),
    body: b('From roughly June to September, steady southwest winds carried ships from the Red Sea and Persian Gulf toward Indian west-coast ports like Muziris (Pattanam). Merchants timed voyages to this annual wind rhythm.', 'लगभग जून से सितंबर तक चलने वाली दक्षिण-पश्चिम हवाएँ लाल सागर व फ़ारस की खाड़ी से जहाज़ों को मुज़िरिस (पट्टनम) जैसे तटों तक लाती थीं।'),
    fact: b('Summer wind: West Asia → India', 'ग्रीष्म हवा: पश्चिम एशिया → भारत'), src: [SRC.ncert] },
  { id: 'dhow', n: 2, x: 112, y: 31, zoom: 65, tag: 'inference', lo: 'T13.O1',
    title: b('Indian Ocean dhow & stitched hulls', 'हिंद महासागर के पोत'),
    body: b('Texts and ship reliefs suggest coastal vessels carried pepper, cotton cloth, ivory and beads. Most wooden wrecks rot in tropical seas, so exact hull details remain partly reconstructed.', 'ग्रंथ और शिल्प-चित्र बताते हैं कि तटीय नावें मिर्च, सूती वस्त्र, हाथीदाँत व मनके ढोती थीं। उष्णकटिबंधीय समुद्र में लकड़ी सड़ जाती है, अतः अनेक विवरण पुनर्निर्मित हैं।'),
    fact: b('Monsoon timing drove sailing schedules', 'मानसून ने समुद्री यात्रा की समय-सारणी तय की'), src: [SRC.ncert] },
  { id: 'beacon', n: 3, x: 160, y: 24, zoom: 45, tag: 'recon', lo: 'T13.O1',
    title: b('Harbour fire-beacon (reconstructed)', 'बंदरगाह प्रकाश-स्तंभ (पुनर्निर्माण)'),
    body: b('Harbour beacons and local pilots guided ships past shoals at dusk. Exact tower shapes on every coast are not preserved.', 'बंदरगाह की अग्नि-ज्योति व स्थानीय नाविक जहाज़ों को उथले जल से सुरक्षित लाते थे। हर तट पर मीनार का सटीक आकार सुरक्षित नहीं है।'),
    fact: b('Schematic harbour guide', 'योजनाबद्ध बंदरगाह संकेत'), src: [SRC.ncert] },
  { id: 'amphora', n: 4, x: 183, y: 30, zoom: 42, tag: 'evidence', lo: 'T13.O4',
    title: b('Roman wine amphorae', 'रोमन मदिरा मटके (एम्फ़ोरा)'),
    body: b('Double-handled pointed clay jars made in the Mediterranean have been excavated at Arikamedu (Puducherry). Their kiln stamps help archaeologists trace where they were made and where they ended up.', 'भूमध्यसागर में बने दो हत्थों वाले नुकीले मटके अरिकामेडु (पुदुचेरी) की खुदाई में मिले हैं। इन पर लगी भट्ठी मुहरें मूल स्थान और व्यापार मार्ग बताती हैं।'),
    fact: b('Origin ≠ find-spot → provenance!', 'निर्माण स्थान ≠ प्राप्ति-स्थल → उत्पत्ति!'), src: [SRC.ncert] },
  { id: 'pepper', n: 5, x: 196, y: 31, zoom: 42, tag: 'evidence', lo: 'T13.O4',
    title: b('Black pepper & gold coins', 'काली मिर्च व स्वर्ण सिक्के'),
    body: b('Hoards of Roman gold coins (aurei) found near Coimbatore point to strong demand for Malabar spices, beryl gems and fine textiles.', 'कोयंबटूर के पास मिले रोमन स्वर्ण सिक्कों के ढेर मालाबार के मसालों, रत्नों व वस्त्रों की भारी माँग दर्शाते हैं।'),
    fact: b('Two-way trade linked ports & interiors', 'दो-तरफ़ा व्यापार ने तट और भीतर को जोड़ा'), src: [SRC.ncert] },
  { id: 'beads', n: 6, x: 235, y: 30, zoom: 44, tag: 'evidence', lo: 'T13.O4',
    title: b('Local bead-making furnaces', 'स्थानीय मनका भट्ठियाँ'),
    body: b('Excavations beside imported amphorae uncovered glass and semi-precious stone bead workshops — showing coastal hubs both exported local crafts and welcomed foreign goods.', 'आयातित मटकों के पास काँच और पत्थर के मनके बनाने की कार्यशालाएँ मिलीं — जो दिखाता है कि बंदरगाह स्थानीय शिल्प बेचते और विदेशी माल मँगाते थे।'),
    fact: b('Export workshop + import jars side by side', 'निर्यात कार्यशाला व आयातित पात्र साथ-साथ'), src: [SRC.ncert] },
  { id: 'ne', n: 7, x: 82, y: 20, zoom: 110, tag: 'inference', lo: 'T13.O1',
    title: b('Waiting for the winter wind', 'शीतकालीन हवा की प्रतीक्षा'),
    body: b('When winds reversed from the northeast in winter, ships could sail home across the Arabian Sea. That months-long pause helped sailors share songs, food, words and ideas.', 'सर्दियों में हवाएँ उत्तर-पूर्व से लौटने लगती थीं। कई माह के इस ठहराव में नाविक भाषा, भोजन, गीत और विचार साझा करते थे।'),
    fact: b('Seasonal stays fostered cultural exchange', 'मौसमी ठहराव से सांस्कृतिक संवाद बढ़ा'), src: [SRC.ncert] },
  { id: 'names', n: 8, x: 255, y: 22, zoom: 90, tag: 'unknown', lo: 'T13.O2',
    title: b('Unnamed dockworkers & sailors', 'अनाम नाविक व गोदी मज़दूर'),
    body: b('Ancient texts name famous kings and ports, yet rarely record the everyday dockworkers, bead-polishers or cooks who made trade possible.', 'प्राचीन ग्रंथ राजाओं और बंदरगाहों के नाम लेते हैं, पर रोज़मर्रा के गोदी मज़दूरों, कारीगरों और रसोइयों के नाम कम ही मिलते हैं।'),
    fact: b('Many everyday voices left no written name', 'कई आम लोगों के नाम दर्ज नहीं हुए'), src: [SRC.ncert] },
];
spreadPins(portPins, 300, [6, 14]);

const portPeople = [
  { id: 'trader', name: b('Mediterranean trader (imagined)', 'भूमध्यसागरीय व्यापारी (काल्पनिक)'), role: b('Arrives on the summer monsoon', 'ग्रीष्म मानसून से पहुँचता है'), color: '#0369a1', speed: 7,
    stops: [
      stop(46, 38, 'Arrival', 'आगमन', 'Steps onto the stone quay with clay wine amphorae stamped near Italy.', 'इटली के पास बने मदिरा पात्रों के साथ पत्थर के घाट पर उतरता है।', 'T13.O4'),
      stop(186, 33, 'Warehouse', 'गोदाम', 'Trades silver and gold coins for sacks of black pepper.', 'सोने-चाँदी के सिक्कों के बदले काली मिर्च के बोरे लेता है।', 'T13.O4'),
    ] },
  { id: 'beadmaker', name: b('Tamil bead-worker (imagined)', 'तमिल मनका शिल्पी (काल्पनिक)'), role: b('Shapes & polishes glass and agate beads', 'काँच व अकीक मनके तराशता है'), color: '#c2410c', speed: 6,
    stops: [
      stop(231, 33, 'Furnace', 'भट्ठी', 'Heats raw glass and stone by the brick hearth.', 'ईंट की भट्ठी पर कच्चे काँच व पत्थर को गर्म करता है।', 'T13.O4'),
      stop(199, 33, 'Quay market', 'घाट बाज़ार', 'Brings finished strands to the warehouse before the winter wind shifts.', 'शीतकालीन हवा बदलने से पहले तैयार मालाएँ गोदाम लाता है।', 'T13.O1'),
    ] },
];

const portActions = [
  { id: 'monsoonflip', label: b('Flip the monsoon winds', 'मानसूनी हवाएँ पलटें'), desc: b('Compare summer arrival winds (blue) with winter return winds (amber).', 'ग्रीष्म आगमन (नीला) और शीतकालीन वापसी (नारंगी) हवाओं की तुलना करें।'),
    steps: [
      { show: ['swmonsoon'], caption: b('June–September (SW Monsoon): steady winds blow from West Asia toward India, bringing ships to port.', 'जून–सितंबर (दक्षिण-पश्चिम मानसून): हवाएँ पश्चिम एशिया से भारत की ओर जहाज़ लाती हैं।'), cam: { cx: 110, cy: 31, w: 220 } },
      { hide: ['swmonsoon'], show: ['nemonsoon'], caption: b('November–February (NE Monsoon): winds reverse! Laden ships sail back west across the Arabian Sea.', 'नवंबर–फ़रवरी (उत्तर-पूर्व मानसून): हवाएँ पलट जाती हैं और माल-भरे जहाज़ पश्चिम लौटते हैं।'), cam: { cx: 110, cy: 31, w: 220 } },
    ] },
];

const T13_PORT_SCENE = {
  id: 'monsoonport', no: '01',
  title: b('Indian Ocean monsoon port', 'हिंद महासागर मानसूनी बंदरगाह'),
  kicker: b('c. 1st c. BCE–3rd c. CE · Muziris / Arikamedu-type schematic', 'ल. 1ली सदी ई.पू.–3री सदी ई. · मुज़िरिस/अरिकामेडु-प्रकार रेखाचित्र'),
  blurb: b('Watch ships ride seasonal monsoon winds into a stone quay lined with Roman amphorae, pepper sacks and a working bead furnace.', 'देखें कि जहाज़ मौसमी मानसून पर कैसे घाट पर आते हैं जहाँ रोमन मटके, काली मिर्च और मनका भट्ठियाँ साथ काम करती थीं।'),
  note: b('Composite reconstruction informed by archaeological finds at Arikamedu and Pattanam. Exact buildings and people are illustrative.', 'अरिकामेडु व पट्टनम की खोजों पर आधारित संयुक्त पुनर्निर्माण। भवन और पात्र उदाहरण मात्र हैं।'),
  provenance: 'reconstruction', syllabus: ['T13.O1', 'T13.O2', 'T13.O4'],
  world: { w: 300, h: 62 },
  layers: [
    { id: 'ships', on: true }, { id: 'structures', on: true },
    { id: 'recon', on: true, toggle: true, label: b('Reconstructed roofs & beacon', 'पुनर्निर्मित छत व मीनार') },
    { id: 'swmonsoon', on: false }, { id: 'nemonsoon', on: false },
  ],
  svg: monsoonPortSvg, pins: portPins, people: portPeople, actions: portActions,
  tour: portPins.map((p) => p.id),
};

// ============================================================ Scene 02 — Caravan Pass & Monastery Courtyard (280 m × 66 m)
function monasterySvg() {
  const gy = 48;
  let s = DEFS + BG(280, 66, '#bcd8e8', '#7c5d3a') + R(0, 0, 280, 66, 'url(#cutSky)');
  s += C(245, 11, 3.8, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(56, 12, 1.2, -1) + CLOUD(164, 9, 1.4, -7) + BIRD(120, 17, 1, -3);
  // Distant mountain pass silhouettes
  s += P([[0, gy], [32, 22], [68, gy], [108, 25], [148, gy]], '#b3bcc4', 'stroke="none" opacity=".55"');
  s += R(0, gy, 280, 18, 'url(#cutSoil)') + L(`M0 ${gy}H280`, INK);
  s += TREE(86, gy, 10, '#4f7d3f', -1) + TREE(256, gy, 11, '#4f7d3f', -4);

  const surv = [], rec = [];
  // Caravan path & silk/manuscript bundles
  surv.push(P([[18, gy], [52, gy], [52, gy - 0.6], [18, gy - 0.6]], '#d3b88c'));
  surv.push(E(30, gy - 1.5, 2.2, 1.1, '#a87b4a') + E(38, gy - 1.4, 2.1, 1.1, '#8c6239'));
  surv.push(FLAME(46, gy - 0.1, 0.7) + SMOKE(46, gy - 2, 0.8, -1));

  // Stupa dome (reconstruction upper umbrella/harmika)
  surv.push(
    BR(106, gy - 3, 28, 3, 'url(#cutBrick)'),
    P([[109, gy - 3], [112, gy - 13], [128, gy - 13], [131, gy - 3]], '#e8d8b7'),
  );
  rec.push(
    BR(117.5, gy - 15.8, 5, 2.8, 'url(#cutBrick)', RECON),
    L(`M120 ${gy - 15.8}V${gy - 21}`, INK, 'stroke-width="1.6" stroke-dasharray="3 2"'),
  );

  // Nalanda-type brick courtyard monastery & manuscript library
  surv.push(
    BR(154, gy - 8, 52, 8, 'url(#cutBrick)'),
    R(156.5, gy - 6.2, 47, 6.2, '#f4e8ce'),
    ...[0, 1, 2, 3].map((i) => R(161 + i * 10, gy - 4.4, 5.2, 4.4, '#46372c')),
    // Palm-leaf manuscript shelves
    R(188, gy - 3, 12, 0.6, '#8b5a2b') + R(188, gy - 1.7, 12, 0.6, '#8b5a2b'),
  );
  rec.push(BR(153, gy - 9.4, 54, 1.4, '#8b5a2b', RECON));

  // Astronomy courtyard platform (Aryabhata rotation observation)
  surv.push(
    BR(218, gy - 3.5, 26, 3.5, 'url(#cutStone)'),
    C(231, gy - 8, 4.2, 'none', `stroke="${INK}" stroke-width="1.6"`),
    L(`M226.8 ${gy - 8}H235.2M231 ${gy - 12.2}V${gy - 3.5}`, '#b45309', 'stroke-width="1.4"'),
  );

  const ideaFlow = FLOW('M42 36Q88 18 120 26T180 34T231 32', '#7e22ce', 2.8);
  s += G('structures', surv.join('')) + G('recon', rec.join('')) + G('ideaflow', ideaFlow, HID);
  return s;
}

const monoPins = [
  { id: 'pass', n: 1, x: 34, y: 40, zoom: 100, tag: 'inference', lo: 'T13.O1',
    title: b('Caravan passes & resting stops', 'पर्वत दर्रे व काफ़िला पड़ाव'),
    body: b('Overland routes linked North India with Central Asia, Iran and China across mountain passes. Rest-stops let traders and monks exchange food, stories and manuscripts.', 'स्थल मार्गों ने उत्तर भारत को मध्य एशिया, ईरान और चीन से जोड़ा। पड़ावों पर व्यापारी व भिक्षु भोजन, कथाएँ और ग्रंथ साझा करते थे।'),
    fact: b('Trade and ideas travelled the same roads', 'व्यापार और विचार एक ही मार्ग से चले'), src: [SRC.ncert] },
  { id: 'stupa', n: 2, x: 120, y: 36, zoom: 65, tag: 'evidence', lo: 'T13.O2',
    title: b('Stupa & pilgrim networks', 'स्तूप व तीर्थयात्री नेटवर्क'),
    body: b('Pilgrims such as Faxian and Xuanzang travelled long distances to visit stupas and monasteries, carrying texts and art styles between India, Central Asia and East Asia.', 'फ़ाह्यान व ह्वेनसांग जैसे यात्री स्तूपों व विहारों की यात्रा करते और भारत व एशिया के बीच ग्रंथ तथा कला शैलियाँ ले जाते थे।'),
    fact: b('Cross-regional learning & translation', 'अंतर-क्षेत्रीय अध्ययन व अनुवाद'), src: [SRC.unesco] },
  { id: 'library', n: 3, x: 180, y: 42, zoom: 55, tag: 'evidence', lo: 'T13.O2',
    title: b('Brick monastery & manuscript shelves', 'ईंट विहार व पांडुलिपि संग्रह'),
    body: b('Sites like Nalanda (in Bihar) brought together students and teachers across regions. Excavated brick courtyards survive; timber roofs and upper floors are reconstructed.', 'नालंदा (बिहार) जैसे केंद्र दूर-दराज़ के विद्यार्थियों और आचार्यों को जोड़ते थे। ईंटों के आँगन बचे हैं; ऊपरी छतें पुनर्निर्मित हैं।'),
    fact: b('Bihar hub of Asian scholarship', 'बिहार में एशियाई विद्या का प्रमुख केंद्र'), src: [SRC.unesco] },
  { id: 'astro', n: 4, x: 231, y: 39, zoom: 50, tag: 'inference', lo: 'T13.O3',
    title: b('Observing Earth’s rotation (Aryabhata)', 'पृथ्वी का घूर्णन (आर्यभट)'),
    body: b('In 499 CE Aryabhata compared stars appearing to move westward with shore objects seen from a moving boat — explaining apparent sky motion via Earth’s own spin.', '499 ई. में आर्यभट ने चलती नाव की उपमा से समझाया कि तारे पश्चिम जाते इसलिए दिखते हैं क्योंकि पृथ्वी स्वयं घूमती है।'),
    fact: b('Primary source wording preserved in L3', 'मूल उद्धरण L3 में उपलब्ध'), src: [SRC.unesco] },
  { id: 'numerals', n: 5, x: 150, y: 26, zoom: 120, tag: 'evidence', lo: 'T13.O2',
    title: b('Two-way exchange of numerals & stories', 'अंकों और कथाओं का दो-तरफ़ा संवाद'),
    body: b('Indian place-value numerals, zero, Panchatantra fables and Chaturanga travelled outward, while Greco-Roman styles, astronomy terms and West Asian crafts moved inward.', 'भारतीय स्थानीय मान अंक, शून्य, पंचतंत्र व चतुरंग बाहर गए, और यूनानी-रोमन शैली, खगोल शब्द व पश्चिम एशियाई शिल्प भारत आए।'),
    fact: b('Two-way exchange, never one-way', 'दो-तरफ़ा संवाद, एकतरफ़ा नहीं'), src: [SRC.ncert] },
];
spreadPins(monoPins, 280, [6, 14]);

const monoPeople = [
  { id: 'pilgrim', name: b('Travelling monk (imagined)', 'यात्री भिक्षु (काल्पनिक)'), role: b('Carries manuscripts from caravan to library', 'काफ़िले से विहार तक ग्रंथ लाता है'), color: '#b45309', speed: 7,
    stops: [
      stop(36, 48, 'Pass camp', 'पड़ाव', 'Joins a merchant caravan crossing the foothills before winter snow.', 'बर्फ़ से पहले व्यापारियों के काफ़िले संग दर्रा पार करता है।', 'T13.O1'),
      stop(182, 48, 'Library', 'पुस्तकालय', 'Copies palm-leaf texts inside the brick courtyard monastery.', 'ईंट आँगन वाले विहार में ताड़पत्र पांडुलिपियों की नकल करता है।', 'T13.O2'),
    ] },
  { id: 'scholar', name: b('Student observer (imagined)', 'खगोल विद्यार्थी (काल्पनिक)'), role: b('Notes star paths at the stone terrace', 'पत्थर के चबूतरे से तारे देखता है'), color: '#7e22ce', speed: 6,
    stops: [
      stop(192, 48, 'Reading', 'अध्ययन', 'Checks mathematical notes before walking out to the open platform.', 'खुले चबूतरे पर जाने से पहले गणना-टिप्पणियाँ देखता है।', 'T13.O3'),
      stop(231, 44.5, 'Night watch', 'रात्रि प्रेक्षण', 'Tracks apparent star motion and compares it with Aryabhata’s boat analogy.', 'तारों की आभासी गति को आर्यभट की नाव उपमा से जोड़ता है।', 'T13.O3'),
    ] },
];

const monoActions = [
  { id: 'ideas', label: b('Trace ideas across Asia', 'एशिया में विचारों का प्रवाह'), desc: b('Light up the corridor connecting caravans, monasteries and observation terraces.', 'काफ़िलों, विहारों व प्रेक्षण चबूतरों को जोड़ने वाला मार्ग देखें।'),
    steps: [
      { show: ['ideaflow'], caption: b('Ideas moved alongside silk, spice and pilgrims — never sealed inside one border.', 'विचार रेशम, मसालों व यात्रियों के साथ चले — किसी एक सीमा में बंद नहीं रहे।'), cam: { cx: 140, cy: 36, w: 260 } },
    ] },
];

const T13_MONO_SCENE = {
  id: 'monastery', no: '02',
  title: b('Caravan pass & Nalanda-type monastery', 'काफ़िला मार्ग व नालंदा-प्रकार विहार'),
  kicker: b('c. 5th–12th c. CE · overland learning & cultural exchange', 'ल. 5वीं–12वीं सदी ई. · स्थल मार्ग व सांस्कृतिक आदान-प्रदान'),
  blurb: b('Follow a travelling scholar from a mountain pass camp past a stupa and brick monastery library to an astronomy courtyard.', 'पर्वत पड़ाव से स्तूप, ईंट विहार पुस्तकालय और खगोल प्रेक्षण चबूतरे तक एक यात्री विद्वान के साथ चलें।'),
  note: b('Schematic composite inspired by Nalanda and Silk Road stops. People and layout are illustrative.', 'नालंदा व रेशम मार्ग पड़ावों से प्रेरित रेखाचित्र। लोग और रचना उदाहरण मात्र हैं।'),
  provenance: 'reconstruction', syllabus: ['T13.O1', 'T13.O2', 'T13.O3'],
  world: { w: 280, h: 66 },
  layers: [
    { id: 'structures', on: true },
    { id: 'recon', on: true, toggle: true, label: b('Reconstructed roofs & spire', 'पुनर्निर्मित छत व शिखर') },
    { id: 'ideaflow', on: false },
  ],
  svg: monasterySvg, pins: monoPins, people: monoPeople, actions: monoActions,
  tour: monoPins.map((p) => p.id),
};

export const T13_SCENES = [T13_PORT_SCENE, T13_MONO_SCENE];

i18n.register({ 'T13.tab.cutaway': b('Living cutaway (L1)', 'जीवंत अनुप्रस्थ-काट (L1)') });

export function createT13Cutaway(S, persist) {
  S.cut ??= { scene: 'monsoonport', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T13_SCENES, state: S.cut, onChange: persist, loId: 'T13.L1' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Explore a living monsoon port and an overland monastery slice. Flip the seasonal winds, follow traders and pilgrims, and compare imports beside local workshops.', 'जीवंत मानसूनी बंदरगाह और स्थल मार्ग के विहार को काटकर देखें। हवाएँ पलटें, यात्रियों के साथ चलें, और आयात-निर्यात का संवाद समझें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T13.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
