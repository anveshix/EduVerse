// T16 Living Cutaway: A Household Financial House sliced open.
// Shows income splitting into Needs (50%), Wants (30%) and Savings (20%),
// an underground idle-cash box dripping with inflation, a compounding bank tree, and an insurance storm shield.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, E, G, HID,
  CLOUD, FLOW, TREE, RAIN, POT, COINS, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  rbi: { url: 'https://www.rbi.org.in/commonman/images/FAME202426022024.pdf', label: b('RBI: Financial Awareness Messages', 'RBI: वित्तीय जागरूकता संदेश') },
};

function financeHouseSvg() {
  const gy = 44;
  let s = DEFS + BG(260, 62, '#b4d5e8', '#7c5d3a') + R(0, 0, 260, 62, 'url(#cutSky)');
  s += C(228, 10, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(46, 11, 1.2, 0) + CLOUD(168, 9, 1.3, -6);
  s += R(0, gy, 260, 18, 'url(#cutSoil)') + L(`M0 ${gy}H260`, INK);

  // Underground idle cash box with dripping inflation leak
  s += BR(42, 47, 36, 9.5, '#3b3733') + R(44, 48.5, 32, 6.8, '#fef3c7');
  s += COINS(54, 54.5, 4, '#d97706', 1.1) + COINS(62, 54.5, 3, '#d97706', 1.1);
  s += FLOW('M76 52.5L88 58', '#dc2626', 2.4);

  const house = [];
  // Income pipe entering roof tank
  house.push(
    R(18, 20, 46, 2.2, '#0369a1', SK),
    FLOW('M20 21.1H62', '#dbeafe', 1.6),
    // Cutaway family house: 3 rooms (Needs | Wants | Savings)
    BR(32, gy - 20, 128, 20, 'url(#cutBrick)'),
    // Roof triangle
    P([[28, gy - 20], [96, gy - 29], [164, gy - 20]], 'url(#cutRoof)'),
    // Room 1: Needs (food, books, light)
    R(35, gy - 18, 52, 18, '#e0f2fe', SK),
    R(40, gy - 6, 12, 6, '#8b5a2b', SK), POT(46, gy - 6, 1.3, '#b9552f'),
    R(60, gy - 9, 14, 9, '#0369a1', SK),
    // Room 2: Wants (treats, leisure)
    R(89, gy - 18, 34, 18, '#fef3c7', SK),
    R(95, gy - 5, 12, 5, '#d97706', SK), C(111, gy - 8, 2.6, '#ea580c'),
    // Room 3: Savings (gullak + bank transfer pipe)
    R(125, gy - 18, 32, 18, '#dcfce7', SK),
    E(141, gy - 4.2, 4.4, 3.6, '#b9552f'), R(139.5, gy - 8.1, 3, 0.9, '#3b2b1d'),
    COINS(141, gy - 8.8, 3, '#e6b422', 0.9),
    // Animated flow splitting from income header into 3 rooms
    FLOW('M64 22V28H58', '#0369a1', 2.2),
    FLOW('M64 24H106V28', '#d97706', 2.2),
    FLOW('M106 24H141V28', '#15803d', 2.2),
    // Pipe connecting Savings gullak outward to Bank & Compounding Tree
    FLOW('M156 36H198', '#15803d', 2.6),
  );

  // Bank building & Compounding Tree
  house.push(
    BR(192, gy - 14, 38, 14, 'url(#cutStone)'),
    R(194.5, gy - 12, 33, 12, '#eef6f2'),
    ...[0, 1, 2].map((i) => R(199 + i * 9.5, gy - 10.5, 2.8, 10.5, '#94a3b8', SK)),
    P([[190, gy - 14], [211, gy - 21], [232, gy - 14]], '#126a5a', SK),
    // Small base sapling tree
    TREE(241, gy, 10, '#4f8241', -1),
  );

  // Overlays for actions
  const growthTree = TREE(241, gy, 21, '#15803d', -2) + COINS(236, 28, 3, '#e6b422', 1) + COINS(246, 26, 4, '#e6b422', 1.1);
  const storm = CLOUD(96, 8, 2.5, 0, '#64748b') + CLOUD(158, 9, 2.0, -4, '#475569') + RAIN(32, 12, 130, 32, 32);
  const shield = `<path d="M26 24Q96 2 166 24" fill="none" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>` + `<path d="M26 24Q96 2 166 24Z" fill="#22c55e" fill-opacity=".14"/>`;

  s += G('structures', house.join(''));
  s += G('compound', growthTree, HID);
  s += G('storm', storm, HID);
  s += G('shield', shield, HID);
  return s;
}

const t16Pins = [
  { id: 'income', n: 1, x: 42, y: 20, zoom: 75, tag: 'evidence', lo: 'T16.O1',
    title: b('Income entering the budget', 'बजट में आती आय'),
    body: b('Before spending anything, income splits into Needs, Wants and Savings. A common rule of thumb is 50 / 30 / 20 — though real families adjust shares to fit prices and emergencies.', 'खर्च करने से पहले आय आवश्यकता, इच्छा और बचत में बँटती है। 50 / 30 / 20 एक सामान्य अनुमान-नियम है, कानून नहीं — परिवार परिस्थितियों अनुसार इसे बदलते हैं।'),
    fact: b('Plan BEFORE spending, not after', 'खर्च से पहले योजना बनाएँ'), src: [SRC.rbi] },
  { id: 'needs', n: 2, x: 60, y: 34, zoom: 65, tag: 'evidence', lo: 'T16.O1',
    title: b('Needs room (~50%)', 'आवश्यकता कक्ष (~50%)'),
    body: b('Food, rent, electricity, basic clothes, transport and school fees come first because you cannot skip them to live and learn safely.', 'भोजन, किराया, बिजली, शिक्षा और यातायात सबसे पहले आते हैं क्योंकि इनके बिना जीवन व पढ़ाई कठिन होती है।'),
    fact: b('Essentials come first', 'ज़रूरी खर्च सबसे पहले'), src: [SRC.rbi] },
  { id: 'wants', n: 3, x: 106, y: 34, zoom: 60, tag: 'inference', lo: 'T16.O1',
    title: b('Wants room (~30%)', 'इच्छा कक्ष (~30%)'),
    body: b('Outings, treats or upgrades make life joyful, yet they are flexible. When income drops unexpectedly, wants are trimmed before needs or savings.', 'सैर-सपाटा, मिठाई या नए गैजेट जीवन सुखद बनाते हैं, पर लचीले हैं। आय घटने पर पहले इच्छाएँ घटाई जाती हैं।'),
    fact: b('Trim wants first during a shock', 'झटके के समय पहले इच्छाएँ कम करें'), src: [SRC.rbi] },
  { id: 'inflation', n: 4, x: 60, y: 51, zoom: 60, tag: 'evidence', lo: 'T16.O2',
    title: b('The inflation leak on idle cash', 'नकद पैसे पर महँगाई का रिसाव'),
    body: b('Cash kept sitting in a tin box keeps the same rupee count, yet rising prices quietly shrink what it can buy each year. Saving products need to compete with inflation.', 'डिब्बे में रखे नकद नोटों की संख्या वही रहती है, पर बढ़ती कीमतें हर साल उनकी क्रय-शक्ति चुपचाप घटाती जाती हैं।'),
    fact: b('Same rupees buy less over time', 'समय के साथ वही रुपये कम खरीदते हैं'), src: [SRC.rbi] },
  { id: 'compound', n: 5, x: 218, y: 32, zoom: 72, tag: 'inference', lo: 'T16.O3',
    title: b('Bank & compounding tree', 'बैंक व चक्रवृद्धि वृक्ष'),
    body: b('When savings earn interest on interest already earned, growth curves upward slowly at first and dramatically over decades. Starting early multiplies time!', 'जब बचत पर मिले ब्याज पर भी ब्याज जुड़ता है, तो वृद्धि धीरे-धीरे शुरू होकर दशकों में तेज़ी से बढ़ती है। जल्दी शुरू करने से समय की शक्ति मिलती है।'),
    fact: b('Time fuels compounding', 'समय चक्रवृद्धि की असली शक्ति है'), src: [SRC.rbi] },
  { id: 'shield', n: 6, x: 141, y: 18, zoom: 110, tag: 'unknown', lo: 'T16.O4',
    title: b('Emergency fund & insurance shield', 'आपातकालीन कोष व बीमा कवच'),
    body: b('No one knows when an illness, accident or storm will strike. Combining an emergency fund with appropriate insurance cushions the blow — though policies have terms and exclusions to read carefully.', 'बीमारी, दुर्घटना या आपदा कब आए, यह कोई नहीं जानता। आपातकालीन कोष व उचित बीमा आर्थिक झटका कम करते हैं — शर्तें हमेशा ध्यान से पढ़ें।'),
    fact: b('Prepare for shocks before they arrive', 'संकट आने से पहले सुरक्षा बनाएँ'), src: [SRC.rbi] },
];
spreadPins(t16Pins, 260, [6, 14]);

const t16People = [
  { id: 'earner', name: b('Householder (imagined)', 'गृहस्वामिनी (काल्पनिक)'), role: b('Splits monthly income & guards emergency savings', 'मासिक आय बाँटती व आपात कोष सँभालती है'), color: '#126a5a', speed: 7,
    stops: [
      stop(56, 44, 'Payday', 'वेतन दिन', 'Sets aside needs money first, caps wants, and sends savings to the bank.', 'पहले आवश्यक खर्च अलग रखकर इच्छाएँ सीमित करती और बचत बैंक भेजती है।', 'T16.O1'),
      stop(141, 44, 'Savings', 'बचत', 'Moves steady monthly savings out of idle cash so inflation hurts less.', 'महँगाई के असर को कम करने के लिए बचत को खाते में रखती है।', 'T16.O2'),
    ] },
  { id: 'student', name: b('Student (imagined)', 'विद्यार्थी (काल्पनिक)'), role: b('Learns to save early and spot scams', 'जल्दी बचत व ठगी से बचाव सीखता है'), color: '#0369a1', speed: 7,
    stops: [
      stop(138, 44, 'Pocket money', 'जेब खर्च', 'Drops a small share into the gullak every week — building a habit early.', 'हर सप्ताह थोड़ा धन गुल्लक में डालकर जल्दी बचत की आदत बनाता है।', 'T16.O3'),
      stop(211, 44, 'At the bank', 'बैंक में', 'Remembers never to share OTP or PIN with anyone — even callers claiming to be from a bank!', 'याद रखता है कि OTP या PIN कभी किसी को न बताएँ।', 'T16.O4'),
    ] },
];

const t16Actions = [
  { id: 'compound', label: b('Inflation leak vs compounding', 'महँगाई रिसाव बनाम चक्रवृद्धि'), desc: b('Compare idle cash losing value underground with savings growing beside the bank.', 'नीचे पड़े नकद और बैंक के पास बढ़ती चक्रवृद्धि बचत की तुलना करें।'),
    steps: [
      { caption: b('Cash in a box shrinks in buying power as prices rise year after year.', 'बढ़ती कीमतों के साथ डिब्बे में रखे नकद की क्रय-शक्ति घटती है।'), cam: { cx: 65, cy: 48, w: 92 } },
      { show: ['compound'], caption: b('In the bank, interest earns interest — over decades the small sapling becomes a flourishing tree!', 'बैंक में ब्याज पर ब्याज मिलता है — दशकों में छोटा पौधा बड़ा वृक्ष बन जाता है!'), cam: { cx: 215, cy: 32, w: 120 } },
    ] },
  { id: 'shock', label: b('Surprise storm shock', 'आकस्मिक आपदा का झटका'), desc: b('See how an insurance shield protects household rooms when a storm strikes.', 'देखें कि आकस्मिक संकट आने पर बीमा कवच परिवार की रक्षा कैसे करता है।'),
    steps: [
      { show: ['storm'], caption: b('Without protection, a sudden illness or storm forces families to drain savings or borrow at high interest.', 'बिना सुरक्षा अचानक बीमारी या आपदा में बचत समाप्त होती है या महँगा कर्ज़ लेना पड़ता है।'), cam: { cx: 105, cy: 30, w: 190 } },
      { show: ['storm', 'shield'], caption: b('With an emergency fund and insurance, the family absorbs the shock without derailing long-term goals.', 'आपात कोष व बीमा होने पर परिवार बड़ा आर्थिक झटका सुरक्षित ढंग से सह सकता है।'), cam: { cx: 112, cy: 28, w: 210 } },
    ] },
];

export const T16_SCENES = [{
  id: 'finhouse', no: '01',
  title: b('Household financial house', 'गृहस्थी का वित्तीय घर'),
  kicker: b('Fictional teaching cutaway · budget, inflation, compounding & safety', 'काल्पनिक शिक्षण काट-चित्र · बजट, महँगाई, चक्रवृद्धि व सुरक्षा'),
  blurb: b('Follow income flowing through Needs, Wants and Savings, spot the inflation leak on idle cash, and test the insurance shield during a surprise storm.', 'आय को आवश्यकता, इच्छा और बचत में बहते देखें, नकद पर महँगाई का रिसाव पहचानें, और आपदा में बीमा कवच परखें।'),
  note: b('Schematic classroom model. Interest rates, inflation and insurance terms vary in real life; never share real banking PIN/OTP.', 'कक्षा हेतु सरल मॉडल। वास्तविक ब्याज दरें, महँगाई व बीमा शर्तें बदलती हैं; कभी किसी से PIN/OTP साझा न करें।'),
  provenance: 'fictional', syllabus: ['T16.O1', 'T16.O2', 'T16.O3', 'T16.O4'],
  world: { w: 260, h: 62 },
  layers: [
    { id: 'structures', on: true },
    { id: 'compound', on: false }, { id: 'storm', on: false }, { id: 'shield', on: false },
  ],
  svg: financeHouseSvg, pins: t16Pins, people: t16People, actions: t16Actions,
  tour: t16Pins.map((p) => p.id),
}];

i18n.register({ 'T16.tab.cutaway': b('Living cutaway (L1)', 'जीवंत अनुप्रस्थ-काट (L1)') });

export function createT16Cutaway(S, persist) {
  S.cut ??= { scene: 'finhouse', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T16_SCENES, state: S.cut, onChange: persist, loId: 'T16.L1' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('A living cutaway of family money: watch income flow into Needs, Wants and Savings, see inflation drip from idle cash, and test compounding and the insurance shield.', 'परिवार के धन का जीवंत काट-चित्र: आय को आवश्यकता, इच्छा व बचत में बहते देखें, महँगाई का रिसाव पहचानें और बीमा कवच परखें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T16.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
