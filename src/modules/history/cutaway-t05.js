// T05 Living Cutaway: State & Society up to 1000 CE (Saptanga palace/treasury/fort/fields + Uttaramerur pot-draw assembly).
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, E, G, HID, RECON,
  CLOUD, BIRD, FLAG, FLOW, TREE, POT, COINS, OX, CART, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  ncert: { url: 'https://ncert.nic.in/textbook/pdf/iest105.pdf', label: b('NCERT: State & Society up to 1000 CE', 'NCERT: 1000 ई. तक राज्य और समाज') },
};

function stateSvg() {
  const gy = 44;
  let s = DEFS + BG(280, 62, '#e7c6a5', '#7c5d3a') + R(0, 0, 280, 62, 'url(#cutSkyWarm)');
  s += C(248, 10, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(46, 11, 1.2, 0) + CLOUD(158, 9, 1.35, -6) + BIRD(112, 17, 1, -2);
  s += R(0, gy, 280, 18, 'url(#cutDeep)') + L(`M0 ${gy}H280`, INK);

  const surv = [], rec = [];
  // Fields & caravan (janapada + tax/trade)
  surv.push(R(8, gy, 54, 1.6, 'url(#cutField)') + R(12, gy - 2.3, 46, 2.3, 'url(#cutWheat)'));
  surv.push(OX(69, gy, 1) + CART(65, gy, 1, POT(-0.6, -1.35, 1.15)));

  // Fort wall (durga)
  surv.push(BR(84, gy - 12, 6, 12, 'url(#cutStone)'));
  rec.push(BR(83.2, gy - 14.2, 7.6, 2.2, 'url(#cutStone)', RECON));

  // Royal council & treasury (svamin, amatya, kosha)
  surv.push(
    BR(100, gy - 10, 62, 10, 'url(#cutBrick)'),
    R(102.5, gy - 8.2, 57, 8.2, '#f5e7cb'),
    // Treasury jars & gold coins in underground vault!
    BR(110, gy + 0.5, 24, 8.5, 'url(#cutBrick)'), R(112, gy + 2, 20, 5.8, '#362a21'),
    COINS(117, gy + 7.5, 5, '#e6b422', 1.1), COINS(125, gy + 7.5, 4, '#e6b422', 1.1),
    FLAG(131, gy - 12.2, 7.5, '#b45309', 1),
  );
  rec.push(BR(99, gy - 12, 64, 2, '#8b5a2b', RECON));

  // Uttaramerur-type village assembly hall & kudavolai pot draw
  surv.push(
    BR(180, gy - 8, 48, 8, 'url(#cutStone)'),
    R(182.5, gy - 6.4, 43, 6.4, '#fef3c7'),
    POT(204, gy, 1.9, '#c2410c'),
    TREE(244, gy, 12, '#487a3d', -2),
  );
  rec.push(P([[178, gy - 8], [204, gy - 15], [230, gy - 8]], '#b5603a', RECON));

  const links = FLOW('M34 38Q82 22 122 30T204 34', '#7e22ce', 2.6);
  s += G('structures', surv.join('')) + G('recon', rec.join('')) + G('flows', links, HID);
  return s;
}

const t05Pins = [
  { id: 'janapada', n: 1, x: 35, y: 42, zoom: 72, tag: 'evidence', lo: 'T05.O3',
    title: b('Janapada: people, fields & taxes', 'जनपद: जनता, खेत और कर'),
    body: b('Farming villages supplied food and revenue that supported towns, roads and armies. The Saptanga theory names territory and people together as one vital limb.', 'खेतीहर गाँव अन्न व राजस्व देते थे जो नगरों, सड़कों व सेनाओं का आधार थे। सप्तांग सिद्धांत जनता व क्षेत्र को एक साथ प्रमुख अंग मानता है।'),
    fact: b('Textual theory, not one fixed empire', 'यह ग्रंथ-सिद्धांत है, सभी राज्यों का एक साँचा नहीं'), src: [SRC.ncert] },
  { id: 'durga', n: 2, x: 87, y: 36, zoom: 55, tag: 'recon', lo: 'T05.O3',
    title: b('Durga: fortified centre', 'दुर्ग: सुरक्षित केंद्र'),
    body: b('Fortifications guarded royal stores and urban settlements. Upper timber battlements are dashed reconstructions.', 'दुर्ग राजकोष और बस्ती की रक्षा करते थे। ऊपरी लकड़ी के कँगूरे पुनर्निर्मित हैं।'),
    fact: b('Solid = stone base · Dashed = recon', 'ठोस = नींव · धराशायी = पुनर्निर्माण'), src: [SRC.ncert] },
  { id: 'kosha', n: 3, x: 122, y: 48, zoom: 55, tag: 'inference', lo: 'T05.O3',
    title: b('Kosha: treasury & records', 'कोष: राजकोष व अभिलेख'),
    body: b('Taxes in grain, goods and coins filled state treasuries to pay officials, maintain roads and build irrigation works.', 'अनाज, वस्तुओं व सिक्कों के रूप में कर राजकोष भरते थे जिससे प्रशासन, सड़कें व सिंचाई चलती थीं।'),
    fact: b('Balanced revenue supports public works', 'संतुलित कर लोक-कार्यों को सहारा देते हैं'), src: [SRC.ncert] },
  { id: 'svamin', n: 4, x: 136, y: 38, zoom: 72, tag: 'inference', lo: 'T05.O3',
    title: b('Ruler, ministers & council', 'शासक, मंत्री व परिषद'),
    body: b('Early texts describe rulers (svamin) working with ministers (amatya), forces (danda) and allies (mitra). Actual practice varied widely across dynasties.', 'प्राचीन ग्रंथ शासक (स्वामी), मंत्री (अमात्य), बल (दंड) और मित्र की बात करते हैं। वास्तविक व्यवहार अलग-अलग राजवंशों में भिन्न था।'),
    fact: b('Compare text theory vs inscriptions', 'ग्रंथ-सिद्धांत बनाम अभिलेख जाँचें'), src: [SRC.ncert] },
  { id: 'uttaramerur', n: 5, x: 204, y: 40, zoom: 60, tag: 'evidence', lo: 'T05.O1',
    title: b('Uttaramerur kudavolai pot', 'उत्तरमेरुर कुडवोलई घड़ा'),
    body: b('A 10th-century Chola inscription records selecting local committee members by drawing palm-leaf tickets from a pot — note that strict property/education rules excluded many residents, so it was NOT universal adult suffrage.', '10वीं सदी का चोल अभिलेख घड़े से ताड़पत्र पर्चियाँ निकालकर समिति चुनने का उल्लेख करता है — किंतु कड़ी संपत्ति/शिक्षा शर्तों के कारण कई लोग बाहर थे, अतः यह आधुनिक सार्वभौमिक मताधिकार नहीं था।'),
    fact: b('Historical assembly ≠ modern franchise', 'प्राचीन सभा ≠ आधुनिक सार्वभौमिक मताधिकार'), src: [SRC.ncert] },
  { id: 'limits', n: 6, x: 244, y: 33, zoom: 90, tag: 'unknown', lo: 'T05.O2',
    title: b('What inscriptions leave out', 'अभिलेख क्या छोड़ देते हैं'),
    body: b('Inscriptions record ideal rules, yet rarely tell us how strictly rules were followed or what excluded villagers thought.', 'अभिलेख आदर्श नियम दर्ज करते हैं, पर वे कम ही बताते हैं कि व्यवहार कैसा था या बाहर रखे गए ग्रामीण क्या सोचते थे।'),
    fact: b('Always ask who is missing from a source', 'हमेशा पूछें स्रोत में कौन अनुपस्थित है'), src: [SRC.ncert] },
];
spreadPins(t05Pins, 280, [6, 14]);

const t05People = [
  { id: 'envoy', name: b('Merchant envoy (imagined)', 'व्यापारी दूत (काल्पनिक)'), role: b('Links fields, guild trade and council', 'खेतों, व्यापार व सभा को जोड़ता है'), color: '#b45309', speed: 8,
    stops: [
      stop(65, 44, 'Tax cart', 'कर गाड़ी', 'Carries grain tribute past the fort gate toward the treasury store.', 'दुर्ग द्वार से होते हुए अनाज कर राजकोष भंडार ले जाता है।', 'T05.O3'),
      stop(204, 44, 'Assembly', 'सभा', 'Watches village committee rules read aloud beneath the pavilion.', 'मंडप में ग्राम समिति के नियम पढ़े जाते देखता है।', 'T05.O1'),
    ] },
];

const t05Actions = [
  { id: 'saptanga', label: b('Connect state limbs', 'राज्य के अंग जोड़ें'), desc: b('Trace revenue, fort security and local assembly working side by side.', 'राजस्व, दुर्ग सुरक्षा व स्थानीय सभा के आपसी संबंध देखें।'),
    steps: [
      { show: ['flows'], caption: b('Grain and taxes move from fields past the fort to the treasury — linking local communities with royal governance.', 'खेतों से अनाज व कर दुर्ग होकर कोष तक जाते हैं — स्थानीय समाज और शासन को जोड़ते हुए।'), cam: { cx: 140, cy: 36, w: 260 } },
    ] },
];

export const T05_SCENES = [{
  id: 'saptanga', no: '01',
  title: b('Janapada, treasury & village assembly', 'जनपद, राजकोष व ग्राम सभा'),
  kicker: b('Up to 1000 CE · composite schematic of early state limbs', '1000 ई. तक · राज्य के अंगों का रेखाचित्र'),
  blurb: b('Slice open a classical state model from irrigated fields and fortified treasury to an Uttaramerur-type village committee hall.', 'खेतों और सुरक्षित राजकोष से लेकर उत्तरमेरुर-प्रकार ग्राम सभा मंडप तक प्राचीन राज्य व्यवस्था देखें।'),
  note: b('Composite illustration uniting texts (Saptanga) and a 10th-c. Chola inscription — not one single historical site.', 'सप्तांग ग्रंथ व चोल अभिलेख को जोड़ता रेखाचित्र — किसी एक स्थान का नक्शा नहीं।'),
  provenance: 'reconstruction', syllabus: ['T05.O1', 'T05.O2', 'T05.O3'],
  world: { w: 280, h: 62 },
  layers: [
    { id: 'structures', on: true },
    { id: 'recon', on: true, toggle: true, label: b('Reconstructed roofs', 'पुनर्निर्मित छतें') },
    { id: 'flows', on: false },
  ],
  svg: stateSvg, pins: t05Pins, people: t05People, actions: t05Actions,
  tour: t05Pins.map((p) => p.id),
}];

i18n.register({ 'T05.tab.cutaway': b('Living cutaway (L3)', 'जीवंत अनुप्रस्थ-काट (L3)') });

export function createT05Cutaway(S, persist) {
  S.cut ??= { scene: 'saptanga', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T05_SCENES, state: S.cut, onChange: persist, loId: 'T05.L3' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Explore how early Indian texts pictured the limbs of a state alongside the Uttaramerur village pot-draw assembly.', 'देखें कि प्राचीन भारतीय ग्रंथों ने राज्य के अंगों और उत्तरमेरुर ग्राम सभा की कल्पना कैसे की।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T05.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
