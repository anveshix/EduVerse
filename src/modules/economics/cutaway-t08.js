// T08 Living Cutaway: Scarcity, Opportunity Cost, Production Frontier & Social Safety Net.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, E, G, HID,
  CLOUD, FLOW, TREE, POT, COINS, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  ncert: { url: 'https://ncert.nic.in/textbook/pdf/iest108.pdf', label: b('NCERT: Building Blocks in Economics', 'NCERT: अर्थशास्त्र के मूल आधार') },
};

function econSliceSvg() {
  const gy = 44;
  let s = DEFS + BG(280, 62, '#e7c6a5', '#7c5d3a') + R(0, 0, 280, 62, 'url(#cutSkyWarm)');
  s += C(248, 10, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(48, 10, 1.2, 0) + CLOUD(168, 9, 1.35, -6);
  s += R(0, gy, 280, 18, 'url(#cutSoil)') + L(`M0 ${gy}H280`, INK);

  // Shared limited groundwater tank feeding TWO competing uses (grain vs cloth workshop)
  s += BR(72, 47, 56, 10, '#2c414f') + R(74, 49, 52, 6.2, 'url(#cutWater)');
  s += FLOW('M74 51H46V43', '#0284c7', 2.4) + FLOW('M126 51H158V43', '#0284c7', 2.4);

  // Choice A: Wheat field
  s += R(14, gy, 54, 1.8, 'url(#cutField)') + R(18, gy - 2.6, 46, 2.6, 'url(#cutWheat)');
  // Choice B: Weaving & tool workshop
  s += BR(138, gy - 12, 48, 12, 'url(#cutBrick)') + R(140.5, gy - 10.2, 43, 10.2, '#f5e7cb');
  s += L(`M152 ${gy}V${gy - 5}H162V${gy}`, '#6b4423', 'stroke-width="2"');
  s += POT(172, gy, 1.4, '#7e22ce');

  // Public safety-net depot (ration + clinic reserve)
  s += BR(206, gy - 13, 56, 13, 'url(#cutStone)') + R(208.5, gy - 11, 51, 11, '#dcfce7');
  s += R(218, gy - 6.5, 12, 6.5, '#d97706', SK) + COINS(244, gy - 0.1, 4, '#e6b422', 0.9);
  s += TREE(270, gy, 9, '#4f8241', -2);

  const trade = FLOW('M42 36Q100 18 162 30', '#d97706', 2.6);
  const net = FLOW('M234 30Q180 14 114 34', '#15803d', 2.8);
  s += G('tradeoff', trade, HID) + G('safetynet', net, HID);
  return s;
}

const t08Pins = [
  { id: 'tank', n: 1, x: 100, y: 51, zoom: 78, tag: 'evidence', lo: 'T08.O1',
    title: b('Scarce shared resources', 'सीमित साझा संसाधन'),
    body: b('Water, land, hours and rupees are limited while needs and wants keep growing. Every choice to use more on one side leaves less for the other.', 'जल, भूमि, समय और रुपये सीमित हैं जबकि आवश्यकताएँ व इच्छाएँ अधिक हैं। एक ओर अधिक लगाने पर दूसरी ओर कम बचता है।'),
    fact: b('Scarcity forces trade-offs', 'सीमित संसाधन चुनाव माँगते हैं'), src: [SRC.ncert] },
  { id: 'wheat', n: 2, x: 42, y: 40, zoom: 65, tag: 'inference', lo: 'T08.O2',
    title: b('Option A: wheat harvest', 'विकल्प A: गेहूँ उत्पादन'),
    body: b('Using more water and hours on food production increases grain output — the opportunity cost is the workshop cloth forgone.', 'अनाज पर अधिक जल व समय लगाने से गेहूँ बढ़ता है — इसकी अवसर लागत छोड़ा गया कपड़ा उत्पादन है।'),
    fact: b('Opportunity cost = next best forgone', 'अवसर लागत = छोड़ा गया सर्वोत्तम विकल्प'), src: [SRC.ncert] },
  { id: 'loom', n: 3, x: 162, y: 37, zoom: 65, tag: 'inference', lo: 'T08.O2',
    title: b('Option B: cloth workshop', 'विकल्प B: वस्त्र कार्यशाला'),
    body: b('Moving along the production possibility frontier shifts workers and resources from farming into making tools or cloth.', 'उत्पादन संभावना सीमा पर बढ़ने का अर्थ संसाधनों को खेती से वस्त्र/औज़ार की ओर मोड़ना है।'),
    fact: b('What, how, and for whom?', 'क्या, कैसे और किसके लिए?'), src: [SRC.ncert] },
  { id: 'safety', n: 4, x: 234, y: 36, zoom: 72, tag: 'evidence', lo: 'T08.O5',
    title: b('Public safety net & cushion', 'सामाजिक सुरक्षा-जाल'),
    body: b('When a sudden shock hits a household, rations, health support and savings help reduce the gap — though real coverage varies by scheme and eligibility.', 'अचानक संकट आने पर राशन, स्वास्थ्य सेवा व बचत घाटा कम करने में सहारा देते हैं — वास्तविक कवरेज योजना व पात्रता अनुसार अलग होता है।'),
    fact: b('Cushion ≠ guaranteed full recovery', 'सहारा ≠ पूर्ण क्षतिपूर्ति की गारंटी'), src: [SRC.ncert] },
  { id: 'systems', n: 5, x: 184, y: 24, zoom: 110, tag: 'unknown', lo: 'T08.O4',
    title: b('Who decides? Markets vs state', 'कौन तय करे? बाज़ार बनाम राज्य'),
    body: b('Real economies mix private choices and public rules. No single formula assigns one fixed score to which balance works best everywhere.', 'वास्तविक अर्थव्यवस्थाएँ निजी चयन और सार्वजनिक नियमों का मिश्रण होती हैं। कोई एक सूत्र हर जगह सर्वोत्तम संतुलन नहीं बताता।'),
    fact: b('Compare trade-offs, not fixed scores', 'संतुलन की तुलना करें, निश्चित अंकों की नहीं'), src: [SRC.ncert] },
];
spreadPins(t08Pins, 280, [6, 14]);

const t08People = [
  { id: 'planner', name: b('Household planner (imagined)', 'परिवार नियोजक (काल्पनिक)'), role: b('Balances budget, time & shocks', 'बजट, समय व आपात स्थितियों में संतुलन'), color: '#126a5a', speed: 8,
    stops: [
      stop(42, 44, 'Fields', 'खेत', 'Checks how much scarce water goes to food crops.', 'देखती है कि कितना सीमित जल अनाज की खेती में जा रहा है।', 'T08.O1'),
      stop(162, 44, 'Workshop', 'कार्यशाला', 'Measures hours shifted toward extra cloth income.', 'अतिरिक्त आय हेतु कार्यशाला में लगाए समय को तौलती है।', 'T08.O2'),
      stop(234, 44, 'Safety net', 'सुरक्षा-जाल', 'Knows community support helps when unexpected costs strike.', 'जानती है कि अचानक खर्च में सामाजिक सुरक्षा-जाल सहारा देता है।', 'T08.O5'),
    ] },
];

const t08Actions = [
  { id: 'tradeoff', label: b('See opportunity cost', 'अवसर लागत देखें'), desc: b('Highlight resources moving between grain and cloth and the safety-net cushion.', 'अनाज व वस्त्र के बीच संसाधन स्थानांतरण और सुरक्षा-जाल देखें।'),
    steps: [
      { show: ['tradeoff'], caption: b('Every extra hour or litre moved to the workshop leaves less for the field — that forgone output is opportunity cost!', 'कार्यशाला में लगाया हर अतिरिक्त घंटा या लीटर खेत के लिए कम छोड़ता है — यही अवसर लागत है!'), cam: { cx: 112, cy: 36, w: 190 } },
      { show: ['tradeoff', 'safetynet'], caption: b('When a shock hits, savings and public safety-net depots cushion the household.', 'संकट आने पर बचत और सुरक्षा-जाल परिवार को सहारा देते हैं।'), cam: { cx: 162, cy: 34, w: 230 } },
    ] },
];

export const T08_SCENES = [{
  id: 'scarcity', no: '01',
  title: b('Scarcity, choice & safety net', 'दुर्लभता, चयन व सुरक्षा-जाल'),
  kicker: b('Fictional village slice · shared water, trade-off & shock cushion', 'काल्पनिक गाँव का काट-चित्र · सीमित संसाधन व अवसर लागत'),
  blurb: b('See one limited underground water tank feeding both food crops and a cloth workshop — beside a public safety-net reserve.', 'एक सीमित भूमिगत जल टैंक को खेत और कार्यशाला दोनों को पानी देते देखें — साथ में सार्वजनिक सुरक्षा-जाल।'),
  note: b('Fictional teaching illustration; not a real household budget or scheme benefit promise.', 'शिक्षण हेतु काल्पनिक चित्र; वास्तविक पारिवारिक बजट या योजना लाभ का दावा नहीं।'),
  provenance: 'fictional', syllabus: ['T08.O1', 'T08.O2', 'T08.O4', 'T08.O5'],
  world: { w: 280, h: 62 },
  layers: [{ id: 'tradeoff', on: false }, { id: 'safetynet', on: false }],
  svg: econSliceSvg, pins: t08Pins, people: t08People, actions: t08Actions,
  tour: t08Pins.map((p) => p.id),
}];

i18n.register({ 'T08.tab.cutaway': b('Living cutaway (L1)', 'जीवंत अनुप्रस्थ-काट (L1)') });

export function createT08Cutaway(S, persist) {
  S.cut ??= { scene: 'scarcity', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T08_SCENES, state: S.cut, onChange: persist, loId: 'T08.L1' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Peek beneath the surface to see why scarce resources force trade-offs — and how a safety net cushions sudden shocks.', 'सतह के नीचे झाँकें कि सीमित संसाधन कैसे चुनाव माँगते हैं और सुरक्षा-जाल झटकों से कैसे बचाता है।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T08.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
