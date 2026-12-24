// T15 Living Cutaway: Inside a fictional school-fair juice stall (fixed cost, variable cost, revenue & break-even).
// Pure SVG cutaway with zero <text> so bilingual EN/HI switching works instantaneously.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, E, G, HID, RECON,
  CLOUD, FLAG, FLOW, TREE, POT, COINS, CART, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  ncert: { url: 'https://ncert.nic.in/textbook/pdf/iest108.pdf', label: b('NCERT: Building Blocks in Economics', 'NCERT: अर्थशास्त्र के मूल आधार') },
};

function stallSvg() {
  const gy = 38;
  let s = DEFS + BG(240, 56, '#e7c6a5', '#7c5d3a') + R(0, 0, 240, 56, 'url(#cutSkyWarm)');
  s += C(210, 9, 3.4, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(48, 10, 1.15, 0) + CLOUD(142, 8, 1.25, -5);
  s += R(0, gy, 240, 18, 'url(#cutSoil)') + L(`M0 ${gy}H240`, INK);
  s += TREE(14, gy, 10, '#4f8241', -1) + TREE(226, gy, 10, '#4f8241', -3);

  // Underground cutaway pipes & cost-vs-profit chambers!
  s += BR(52, 42, 54, 11, '#2f3d44') + R(54, 43.4, 50, 8.2, '#e2e8f0'); // Cost tank (fixed + variable)
  s += BR(132, 42, 54, 11, '#2f3d44') + R(134, 43.4, 50, 8.2, '#e2e8f0'); // Profit tank
  s += FLOW('M124 38V44H106', '#c2410c', 2.4) + FLOW('M124 38V44H132', '#15803d', 2.4);

  const main = [];
  // Supply cart with fruit crates (variable cost)
  main.push(
    CART(36, gy, 1, R(-1.3, -3.5, 2.8, 2.15, '#ea580c', SK) + C(-0.8, -4.1, 0.55, '#f97316') + C(0.2, -4.2, 0.55, '#eab308') + C(1.0, -4.1, 0.55, '#22c55e')),
    // Crate stack beside back door
    R(54, gy - 4.5, 10, 4.5, '#d97706', SK), R(54, gy - 9, 10, 4.5, '#ea580c', SK),
  );

  // Stall cutaway building: back prep room + front serving counter
  main.push(
    BR(72, gy - 16, 86, 16, 'url(#cutBrick)'),
    R(74.2, gy - 14.2, 81.6, 14.2, '#fef9e7'),
    // Striped market awning above front counter (recon/festive canopy)
    P([[69, gy - 16], [161, gy - 16], [164, gy - 12.6], [66, gy - 12.6]], '#c2410c', SK),
    // Fixed cost equipment: heavy juicer machine + work bench + stall rent meter
    R(84, gy - 5.2, 22, 5.2, '#8b5a2b', SK),
    R(90, gy - 10, 10, 4.8, '#64748b', SK), C(95, gy - 11.4, 1.8, '#94a3b8'),
    // Serving counter & cash box + juice pitchers
    BR(122, gy - 5.6, 26, 5.6, '#9c6e3b'),
    POT(127, gy - 5.6, 1.4, '#ea580c'), POT(130.5, gy - 5.6, 1.3, '#eab308'),
    R(138, gy - 8, 7.5, 2.4, '#15803d', SK),
    COINS(141.7, gy - 8.1, 4, '#e6b422', 0.9),
    FLAG(115, gy - 16, 7.5, '#15803d', 1),
  );

  // Queue / street display board
  main.push(
    R(178, gy - 11, 18, 8.5, '#1e293b', SK),
    L(`M187 ${gy - 2.5}V${gy}`, '#475569', 'stroke-width="2"'),
    R(180.5, gy - 9.2, 13, 1.6, '#facc15'), R(180.5, gy - 6.2, 8.5, 1.3, '#f8fafc'),
  );

  // Animated stage overlays for break-even story
  const fixedFill = R(54, 47.6, 50, 4, '#b91c1c', 'opacity=".82"');
  const varFill = R(54, 43.4, 50, 4.2, '#ea580c', 'opacity=".82"');
  const revFlow = FLOW('M162 34Q148 24 141 29', '#15803d', 2.8) + FLOW('M56 32Q72 22 92 27', '#ea580c', 2.6);
  const profitFill = R(134, 45.2, 50, 6.4, '#15803d', 'opacity=".88"') + COINS(159, 45, 5, '#e6b422', 1.2);

  s += G('structures', main.join(''));
  s += G('fixedbar', fixedFill);
  s += G('varbar', varFill, HID);
  s += G('revflow', revFlow, HID);
  s += G('profitbar', profitFill, HID);
  return s;
}

const t15Pins = [
  { id: 'varcost', n: 1, x: 52, y: 31, zoom: 75, tag: 'evidence', lo: 'T15.O2',
    title: b('Fruit crates = variable cost', 'फल की पेटियाँ = परिवर्ती लागत'),
    body: b('Every extra glass needs more oranges, sugar and ice. Variable costs climb steadily with every unit you sell — zero glasses means zero fruit used.', 'हर अतिरिक्त गिलास के लिए अधिक फल, चीनी और बर्फ़ चाहिए। बिक्री बढ़ने के साथ परिवर्ती लागत बढ़ती जाती है।'),
    fact: b('More glasses → higher variable cost', 'अधिक गिलास → अधिक परिवर्ती लागत'), src: [SRC.ncert] },
  { id: 'fixedcost', n: 2, x: 95, y: 30, zoom: 70, tag: 'evidence', lo: 'T15.O2',
    title: b('Juicer & rent = fixed cost', 'जूसर व किराया = स्थिर लागत'),
    body: b('Whether you sell 0 glasses or 200, stall rent and equipment cost must still be paid. That is why the red cost tank starts partly full before the first customer arrives!', 'चाहे आप 0 गिलास बेचें या 200, स्टॉल का किराया व मशीन की लागत फिर भी चुकानी होती है। इसीलिए पहली बिक्री से पहले ही लागत टैंक आंशिक भरा दिखता है।'),
    fact: b('Paid even at zero sales', 'शून्य बिक्री पर भी देय'), src: [SRC.ncert] },
  { id: 'revenue', n: 3, x: 141, y: 30, zoom: 68, tag: 'evidence', lo: 'T15.O2',
    title: b('Counter cash box = revenue', 'गल्ला (रोकड़) = कुल आय'),
    body: b('Revenue is ALL the money coming in (price × glasses sold) — NOT profit! Profit only appears after both fixed and variable costs are covered.', 'आय (राजस्व) वह कुल राशि है जो बिक्री से आती है — यह लाभ नहीं है! लाभ तभी बचता है जब स्थिर और परिवर्ती दोनों लागतें निकल जाएँ।'),
    fact: b('Revenue ≠ Profit', 'कुल आय ≠ शुद्ध लाभ'), src: [SRC.ncert] },
  { id: 'breakeven', n: 4, x: 108, y: 45, zoom: 85, tag: 'inference', lo: 'T15.O2',
    title: b('Break-even point underground', 'नीचे सम-विच्छेद बिंदु'),
    body: b('Until cumulative contribution (price − variable cost per cup) fills the fixed-cost tank, the business is recovering its rent. The exact glass where total income meets total cost is break-even.', 'जब तक प्रति गिलास योगदान से स्थिर लागत पूरी न भर जाए, व्यवसाय अपनी लागत निकाल रहा होता है। जहाँ आय और लागत बराबर हों, वही सम-विच्छेद है।'),
    fact: b('Fixed cost ÷ (Price − Variable cost)', 'स्थिर लागत ÷ (मूल्य − परिवर्ती लागत)'), src: [SRC.ncert] },
  { id: 'profit', n: 5, x: 159, y: 46, zoom: 72, tag: 'inference', lo: 'T15.O5',
    title: b('Green profit tank (after costs)', 'लाभ टैंक (लागत के बाद)'),
    body: b('Only past break-even does extra revenue spill over into real profit. Real shops must also remember owner labour, spoilage and taxes.', 'सम-विच्छेद पार करने के बाद ही अतिरिक्त आय वास्तविक लाभ में जाती है। वास्तविक दुकानों में मालिक का श्रम, खराबी और कर भी घटाए जाते हैं।'),
    fact: b('Profit = Revenue − Total Costs', 'लाभ = कुल आय − कुल लागत'), src: [SRC.ncert] },
  { id: 'demand', n: 6, x: 187, y: 31, zoom: 65, tag: 'unknown', lo: 'T15.O1',
    title: b('Will customers actually buy?', 'क्या ग्राहक वास्तव में खरीदेंगे?'),
    body: b('Price boards and neat stalls do not guarantee sales. Entrepreneurs test prototypes and talk to real buyers before committing large fixed costs.', 'सिर्फ़ सुंदर स्टॉल बिक्री की गारंटी नहीं देता। उद्यमी बड़ी स्थिर लागत लगाने से पहले ग्राहकों से जाँच व छोटा परीक्षण करते हैं।'),
    fact: b('Test demand before scaling costs', 'लागत बढ़ाने से पहले माँग परखें'), src: [SRC.ncert] },
];
spreadPins(t15Pins, 240, [6, 14]);

const t15People = [
  { id: 'supplier', name: b('Fruit supplier (imagined)', 'फल विक्रेता (काल्पनिक)'), role: b('Brings crates from the morning mandi', 'सुबह मंडी से फल की पेटियाँ लाता है'), color: '#ea580c', speed: 6,
    stops: [
      stop(36, 38, 'Morning', 'सुबह', 'Unloads fresh oranges — variable cost rises with expected demand.', 'ताज़े संतरे उतारता है — अपेक्षित बिक्री के साथ परिवर्ती लागत बढ़ती है।', 'T15.O2'),
      stop(66, 38, 'Back door', 'पिछला द्वार', 'Checks quality so spoiled fruit does not quietly shrink margins.', 'गुणवत्ता जाँचता है ताकि खराब माल लाभ न घटाए।', 'T15.O5'),
    ] },
  { id: 'founder', name: b('Student founder (imagined)', 'युवा उद्यमी (काल्पनिक)'), role: b('Tracks unit price, costs & customer feedback', 'मूल्य, लागत व ग्राहक प्रतिक्रिया देखती है'), color: '#15803d', speed: 7,
    stops: [
      stop(95, 38, 'Prep', 'तैयारी', 'Sets up the rented juicer (fixed cost paid even if nobody buys).', 'किराए का जूसर लगाती है (स्थिर लागत हर हाल में देय)।', 'T15.O2'),
      stop(141, 38, 'Counter', 'काउंटर', 'Records every ₹40 glass sold and checks whether break-even is reached.', 'हर ₹40 के गिलास की बिक्री दर्ज कर सम-विच्छेद की जाँच करती है।', 'T15.O2'),
    ] },
  { id: 'buyer', name: b('Fair visitor (imagined)', 'मेला ग्राहक (काल्पनिक)'), role: b('Compares price and taste before buying', 'खरीदने से पहले मूल्य व स्वाद परखता है'), color: '#0369a1', speed: 7,
    stops: [
      stop(187, 38, 'Menu board', 'मूल्य पट्ट', 'Checks whether ₹40 feels fair compared to other stalls.', 'देखता है कि अन्य स्टॉल की तुलना में ₹40 उचित है या नहीं।', 'T15.O1'),
      stop(152, 38, 'Order', 'खरीद', 'Buys a glass — adding ₹40 revenue, of which ₹15 helps cover rent!', 'गिलास खरीदता है — ₹40 आय में से ₹15 किराया निकालने में मदद करते हैं।', 'T15.O2'),
    ] },
];

const t15Actions = [
  { id: 'breakeven', label: b('Watch break-even happen', 'सम-विच्छेद होते देखें'), desc: b('Follow glasses sold from 0 to past break-even as cost and profit tanks fill.', '0 बिक्री से सम-विच्छेद पार करने तक लागत व लाभ टैंक भरते देखें।'),
    steps: [
      { caption: b('0 glasses sold: fixed stall rent & juicer are already owed (red tank partly full).', '0 गिलास बिके: स्थिर किराया व जूसर लागत पहले से देय है (लाल टैंक आंशिक भरा)।'), cam: { cx: 90, cy: 40, w: 120 } },
      { show: ['varbar', 'revflow'], caption: b('First 100 glasses: fruit cost adds up (orange), while incoming cash fills the cost tank back up.', 'पहले 100 गिलास: फल लागत जुड़ती है (नारंगी), और बिक्री की आय लागत टैंक भरती जाती है।'), cam: { cx: 112, cy: 38, w: 170 } },
      { show: ['varbar', 'revflow', 'profitbar'], caption: b('Past break-even (120+ glasses): fixed costs are paid — now extra sales flow into green profit!', 'सम-विच्छेद के बाद (120+ गिलास): स्थिर लागत पूरी हो चुकी — अब अतिरिक्त बिक्री से हरा लाभ बढ़ता है!'), cam: { cx: 138, cy: 42, w: 160 } },
    ] },
];

export const T15_SCENES = [{
  id: 'juicestall', no: '01',
  title: b('Inside a school-fair juice stall', 'विद्यालय मेले का जूस स्टॉल'),
  kicker: b('Fictional micro-enterprise · fixed cost, variable cost & profit', 'काल्पनिक लघु उद्यम · स्थिर लागत, परिवर्ती लागत व लाभ'),
  blurb: b('Look above and below the counter of a fictional juice stall: fruit crates (variable cost), rented juicer (fixed cost), cash box (revenue) and the tanks separating costs from real profit.', 'काल्पनिक जूस स्टॉल के ऊपर और नीचे देखें: फल पेटियाँ (परिवर्ती लागत), जूसर किराया (स्थिर लागत), रोकड़ बक्सा (आय) और लाभ अलग करने वाले टैंक।'),
  note: b('Fictional classroom example inspired by T15.L2. Amounts are invented for teaching.', 'T15.L2 पर आधारित काल्पनिक कक्षा उदाहरण। सभी राशियाँ शिक्षण हेतु गढ़ी गई हैं।'),
  provenance: 'fictional', syllabus: ['T15.O1', 'T15.O2', 'T15.O5'],
  world: { w: 240, h: 56 },
  layers: [
    { id: 'structures', on: true },
    { id: 'fixedbar', on: true, toggle: true, label: b('Fixed cost obligation', 'स्थिर लागत') },
    { id: 'varbar', on: false }, { id: 'revflow', on: false }, { id: 'profitbar', on: false },
  ],
  svg: stallSvg, pins: t15Pins, people: t15People, actions: t15Actions,
  tour: t15Pins.map((p) => p.id),
}];

i18n.register({ 'T15.tab.cutaway': b('Living cutaway (L2)', 'जीवंत अनुप्रस्थ-काट (L2)') });

export function createT15Cutaway(S, persist) {
  S.cut ??= { scene: 'juicestall', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T15_SCENES, state: S.cut, onChange: persist, loId: 'T15.L2' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Peek inside a school-fair juice stall sliced open to see how revenue flows first into fixed and variable costs — and only then into profit.', 'विद्यालय मेले के जूस स्टॉल को काटकर देखें कि कुल आय पहले स्थिर और परिवर्ती लागत में जाती है, और उसके बाद ही लाभ बनता है।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T15.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
