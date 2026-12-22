// T09 Living Cutaway: Farm -> Wholesale Mandi -> Retail Stall -> Public Streetlight (prices, supply shocks, buffer stock & free-rider problem).
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, G, HID,
  CLOUD, FLOW, TREE, POT, COINS, OX, CART, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  pib: { url: 'https://www.pib.gov.in/PressReleasePage.aspx?PRID=1939908', label: b('PIB: 2023 Tomato Market Intervention', 'PIB: 2023 टमाटर बाज़ार हस्तक्षेप') },
  agmark: { url: 'https://agmarknet.gov.in/OtherPages/FAQ.aspx', label: b('Agmarknet: Wholesale Market FAQ', 'Agmarknet: थोक मंडी जानकारी') },
};

function mandiSvg() {
  const gy = 44;
  let s = DEFS + BG(280, 62, '#e7c6a5', '#7c5d3a') + R(0, 0, 280, 62, 'url(#cutSkyWarm)');
  s += C(248, 10, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(46, 10, 1.2, 0) + CLOUD(168, 9, 1.35, -6);
  s += R(0, gy, 280, 18, 'url(#cutSoil)') + L(`M0 ${gy}H280`, INK);

  // 1. Perishable crop farm
  s += R(8, gy, 48, 1.6, 'url(#cutField)');
  for (let i = 0; i < 6; i++) s += C(14 + i * 7, gy - 1.2, 1.2, '#dc2626');
  s += OX(68, gy, 1) + CART(64, gy, 1, R(-1.2, -3.1, 2.5, 1.8, '#dc2626', SK));

  // 2. Wholesale Mandi shed + crates
  s += BR(84, gy - 13, 52, 13, 'url(#cutBrick)') + R(86.5, gy - 11, 47, 11, '#fef3c7');
  s += P([[80, gy - 13], [110, gy - 20], [140, gy - 13]], '#c2410c', SK);
  s += POT(98, gy, 1.4, '#b9552f') + POT(102, gy, 1.4, '#dc2626') + COINS(120, gy - 0.1, 3, '#e6b422', 0.9);

  // 3. Cold-storage / buffer stock vault
  s += BR(148, gy - 12, 34, 12, 'url(#cutStone)') + R(150.5, gy - 10.2, 29, 10.2, '#e0f2fe');
  s += R(156, gy - 5, 18, 5, '#38bdf8', SK);

  // 4. Retail market stall
  s += BR(196, gy - 11, 44, 11, 'url(#cutMud)') + R(198.5, gy - 9.2, 39, 9.2, '#fff7ed');
  s += P([[193, gy - 11], [243, gy - 11], [246, gy - 8.2], [190, gy - 8.2]], '#15803d', SK);
  s += COINS(226, gy - 0.1, 5, '#e6b422', 0.9);

  // 5. Public good streetlight (non-excludable, non-rival!)
  s += L(`M258 ${gy}V${gy - 18}`, '#334155', 'stroke-width="2"');
  s += C(258, gy - 19, 2.2, '#fde047');
  s += P([[258, gy - 18], [244, gy], [272, gy]], '#fef08a', 'stroke="none" opacity=".28"');
  s += TREE(272, gy, 8, '#4f8241', -2);

  const flow = FLOW('M32 39Q72 22 110 30T165 31T218 32', '#15803d', 2.6);
  const shock = FLOW('M110 26L110 14', '#dc2626', 3.2) + FLOW('M218 28L218 14', '#dc2626', 3.2);
  s += G('chain', flow, HID) + G('spike', shock, HID);
  return s;
}

const t09Pins = [
  { id: 'farm', n: 1, x: 32, y: 40, zoom: 65, tag: 'evidence', lo: 'T09.O1',
    title: b('Perishable farm supply', 'शीघ्र नष्ट होने वाली फ़सल'),
    body: b('Tomatoes and fresh vegetables spoil quickly, so farmers cannot easily hold stock back when prices dip — and bad weather cuts supply sharply.', 'टमाटर जैसी सब्ज़ियाँ जल्दी खराब होती हैं, इसलिए कीमत गिरने पर किसान उन्हें रोक नहीं पाते — और खराब मौसम पूर्ति को अचानक घटाता है।'),
    fact: b('Perishables swing more sharply', 'नश्वर वस्तुओं के दाम तेज़ी से बदलते हैं'), src: [SRC.agmark] },
  { id: 'mandi', n: 2, x: 110, y: 36, zoom: 68, tag: 'evidence', lo: 'T09.O1',
    title: b('Wholesale mandi quote', 'थोक मंडी भाव'),
    body: b('Wholesale arrivals vary day to day. Note: a gap between a wholesale quote and a retail quote does NOT by itself prove a seller’s profit — transport, spoilage and rent sit in between.', 'थोक मंडी में आवक रोज़ बदलती है। ध्यान दें: थोक और खुदरा भाव का अंतर अकेले मुनाफ़ा नहीं बताता — परिवहन, खराबी व किराया बीच में होते हैं।'),
    fact: b('Retail − wholesale ≠ pure profit', 'खुदरा − थोक ≠ शुद्ध लाभ'), src: [SRC.agmark] },
  { id: 'buffer', n: 3, x: 165, y: 37, zoom: 62, tag: 'inference', lo: 'T09.O3',
    title: b('Buffer stock & MSP policy', 'बफ़र स्टॉक व MSP नीति'),
    body: b('Public agencies sometimes release buffer stocks or offer concessional sales during spikes. Remember: announced MSP does not guarantee every farmer sells at that price everywhere.', 'कीमत उछाल के दौरान सरकारी एजेंसियाँ बफ़र स्टॉक जारी कर सकती हैं। याद रखें: घोषित MSP हर जगह हर किसान को पक्की बिक्री की गारंटी नहीं देता।'),
    fact: b('Intervention eases spikes, with limits', 'हस्तक्षेप कुछ राहत दे सकता है, सीमाओं सहित'), src: [SRC.pib] },
  { id: 'retail', n: 4, x: 218, y: 37, zoom: 65, tag: 'evidence', lo: 'T09.O2',
    title: b('Retail stall & price caps', 'खुदरा दुकान व मूल्य सीमा'),
    body: b('A price ceiling set below equilibrium can create a shortage and black-market pressure unless supply rises too.', 'संतुलन से नीचे अधिकतम कीमत तय करने पर पूर्ति न बढ़ने तक कमी और काला बाज़ार का दबाव बन सकता है।'),
    fact: b('Price signals coordinate buyers & sellers', 'कीमतें खरीदार-विक्रेता में संकेत देती हैं'), src: [SRC.pib] },
  { id: 'lamp', n: 5, x: 258, y: 29, zoom: 55, tag: 'evidence', lo: 'T09.O5',
    title: b('Streetlight = public good', 'स्ट्रीटलाइट = सार्वजनिक वस्तु'),
    body: b('Unlike tomatoes, a glowing streetlight is non-excludable and non-rival: everyone walking past benefits without reducing light for others — inviting free-riding if only voluntary.', 'टमाटर के विपरीत स्ट्रीटलाइट अपवर्जन-रहित और प्रतिद्वंद्विता-रहित है: सब बराबर लाभ पाते हैं — अतः स्वैच्छिक भुगतान में मुफ़्तखोरी की समस्या आती है।'),
    fact: b('Public good ≠ private stall good', 'सार्वजनिक वस्तु ≠ निजी वस्तु'), src: [SRC.pib] },
];
spreadPins(t09Pins, 280, [6, 14]);

const t09People = [
  { id: 'grower', name: b('Tomato grower (imagined)', 'टमाटर किसान (काल्पनिक)'), role: b('Brings fresh crates to the morning mandi', 'सुबह मंडी में ताज़े टमाटर लाता है'), color: '#15803d', speed: 7,
    stops: [
      stop(32, 44, 'Farm', 'खेत', 'Harvests ripe tomatoes early before heat spoils them.', 'धूप से पहले पके टमाटर तोड़ता है।', 'T09.O1'),
      stop(110, 44, 'Mandi', 'मंडी', 'Watches wholesale price respond to the day’s total arrival.', 'आज की कुल आवक के अनुसार थोक भाव बदलते देखता है।', 'T09.O1'),
    ] },
  { id: 'shopper', name: b('Buyer (imagined)', 'खरीदार (काल्पनिक)'), role: b('Compares retail price & public lighting', 'खुदरा भाव व सार्वजनिक सुविधा देखती है'), color: '#0369a1', speed: 7,
    stops: [
      stop(218, 44, 'Stall', 'दुकान', 'Buys fewer kilos when unseasonal rain spikes tomato prices.', 'बेमौसम बारिश से दाम बढ़ने पर कम मात्रा खरीदती है।', 'T09.O1'),
      stop(258, 44, 'Walk home', 'वापसी', 'Walks safely home beneath the shared streetlight.', 'साझा स्ट्रीटलाइट की रोशनी में सुरक्षित लौटती है।', 'T09.O5'),
    ] },
];

const t09Actions = [
  { id: 'supplyshock', label: b('Simulate supply shock spike', 'पूर्ति झटके से दाम उछाल'), desc: b('Trace goods moving from farm to stall — then see why a sudden harvest drop lifts prices.', 'खेत से दुकान तक माल देखें और जानें कि पूर्ति घटने से कीमत क्यों उछलती है।'),
    steps: [
      { show: ['chain'], caption: b('Normal supply flows steadily from farm → wholesale mandi → cold store → retail stall.', 'सामान्य पूर्ति खेत से थोक मंडी और भंडारण होकर दुकान तक आती है।'), cam: { cx: 140, cy: 36, w: 260 } },
      { show: ['chain', 'spike'], caption: b('Poor harvest / rain cuts perishable supply — wholesale and retail prices both jump sharply (red arrows).', 'खराब मौसम से आवक घटती है — थोक और खुदरा दोनों कीमतें तेज़ी से उछलती हैं (लाल तीर)।'), cam: { cx: 162, cy: 30, w: 200 } },
    ] },
];

export const T09_SCENES = [{
  id: 'mandi', no: '01',
  title: b('Farm to mandi to streetlight', 'खेत से मंडी और स्ट्रीटलाइट तक'),
  kicker: b('Illustrative market slice · perishable supply, buffer & public good', 'सरल बाज़ार रेखाचित्र · नश्वर पूर्ति, बफ़र व सार्वजनिक वस्तु'),
  blurb: b('Follow tomatoes from farm cart through wholesale mandi, buffer store and retail stall — then compare private goods with a shared streetlight.', 'टमाटर को खेत से मंडी, भंडार और खुदरा दुकान तक देखें — फिर निजी वस्तु की तुलना साझा स्ट्रीटलाइट से करें।'),
  note: b('Schematic example; not a live mandi rate or profit calculation.', 'शिक्षण रेखाचित्र; तात्कालिक मंडी भाव या लाभ गणना नहीं।'),
  provenance: 'schematic', syllabus: ['T09.O1', 'T09.O2', 'T09.O3', 'T09.O5'],
  world: { w: 280, h: 62 },
  layers: [{ id: 'chain', on: false }, { id: 'spike', on: false }],
  svg: mandiSvg, pins: t09Pins, people: t09People, actions: t09Actions,
  tour: t09Pins.map((p) => p.id),
}];

i18n.register({ 'T09.tab.cutaway': b('Living cutaway (L1)', 'जीवंत अनुप्रस्थ-काट (L1)') });

export function createT09Cutaway(S, persist) {
  S.cut ??= { scene: 'mandi', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T09_SCENES, state: S.cut, onChange: persist, loId: 'T09.L1' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Trace perishable goods from farm to wholesale mandi to retail — and contrast them with a shared public streetlight.', 'नश्वर वस्तुओं को खेत से मंडी और दुकान तक देखें — और उनकी तुलना साझा स्ट्रीटलाइट से करें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T09.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
