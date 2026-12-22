// T06 Living Cutaway: Democracy — Gram Sabha, Panchayati Raj tiers, Parliament & independent Courts.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, G, HID,
  CLOUD, FLAG, FLOW, TREE, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  consti: { url: 'https://www.legislative.gov.in/static/uploads/2025/07/ca7ce5c746fa7480804bbdeb6cb704f0.pdf', label: b('Constitution of India (Part IX & Union)', 'भारत का संविधान (भाग IX व संघ)') },
};

function democracySvg() {
  const gy = 44;
  let s = DEFS + BG(280, 62, '#b4d5e8', '#7c5d3a') + R(0, 0, 280, 62, 'url(#cutSky)');
  s += C(246, 10, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(52, 10, 1.2, 0) + CLOUD(174, 9, 1.35, -6);
  s += R(0, gy, 280, 18, 'url(#cutSoil)') + L(`M0 ${gy}H280`, INK);

  // 1. Village Gram Sabha beneath tree
  s += BR(18, gy - 2, 42, 2, 'url(#cutStone)') + TREE(39, gy - 2, 15, '#487a3d', -2);
  // 2. Elected Panchayat office (village -> block -> district)
  s += BR(76, gy - 11, 44, 11, 'url(#cutMud)') + R(78.5, gy - 9.2, 39, 9.2, '#f5e7cb');
  s += FLAG(98, gy - 11, 6.5, '#15803d', 1);
  // 3. Parliament / Legislature hall
  s += BR(138, gy - 16, 62, 16, 'url(#cutStone)') + R(141, gy - 13.8, 56, 13.8, '#fef3c7');
  for (let i = 0; i < 4; i++) s += R(146 + i * 13.5, gy - 12.2, 3.4, 12.2, '#cbd5e1', SK);
  s += P([[136, gy - 16], [169, gy - 25], [202, gy - 16]], '#b45309', SK);
  // 4. Independent Court checking laws against Constitution
  s += BR(216, gy - 13, 46, 13, 'url(#cutStone)') + R(218.5, gy - 11, 41, 11, '#e0f2fe');
  s += L(`M239 ${gy - 9.5}V${gy - 4}M234.5 ${gy - 8}H243.5`, '#b45309', 'stroke-width="1.5"');
  s += C(234.5, gy - 6.2, 1.2, '#e6b422') + C(243.5, gy - 6.2, 1.2, '#e6b422');

  const voice = FLOW('M39 38Q68 22 98 30T169 24T239 30', '#126a5a', 2.8);
  const check = FLOW('M239 28Q204 12 169 20', '#7e22ce', 2.4);
  s += G('voice', voice, HID) + G('checks', check, HID);
  return s;
}

const t06Pins = [
  { id: 'sabha', n: 1, x: 39, y: 38, zoom: 65, tag: 'evidence', lo: 'T06.O2',
    title: b('Gram Sabha (registered voters)', 'ग्राम सभा (पंजीकृत मतदाता)'),
    body: b('All registered adult electors of a village form the Gram Sabha — distinct from the smaller elected Gram Panchayat committee.', 'गाँव के सभी पंजीकृत वयस्क मतदाता मिलकर ग्राम सभा बनाते हैं — जो चुनी हुई ग्राम पंचायत समिति से अलग है।'),
    fact: b('Gram Sabha ≠ Gram Panchayat', 'ग्राम सभा ≠ ग्राम पंचायत'), src: [SRC.consti] },
  { id: 'panchayat', n: 2, x: 98, y: 37, zoom: 65, tag: 'evidence', lo: 'T06.O2',
    title: b('Elected Panchayati Raj tiers', 'निर्वाचित पंचायती राज स्तर'),
    body: b('Part IX establishes village, intermediate/block and district Panchayats (with exceptions in qualifying small states and scheduled areas). Powers and funds depend on state laws.', 'भाग IX ग्राम, प्रखंड व जिला पंचायतें बनाता है (कुछ राज्यों व क्षेत्रों में अपवाद)। शक्तियाँ व निधि राज्य कानूनों पर निर्भर करती हैं।'),
    fact: b('Powers vary by state law', 'शक्तियाँ राज्य कानून के अनुसार'), src: [SRC.consti] },
  { id: 'parl', n: 3, x: 169, y: 30, zoom: 72, tag: 'evidence', lo: 'T06.O3',
    title: b('Elected Parliament & executive', 'निर्वाचित संसद व कार्यपालिका'),
    body: b('In a parliamentary democracy, the executive depends on the confidence of the elected legislature and answers questions inside the house.', 'संसदीय लोकतंत्र में कार्यपालिका निर्वाचित विधायिका के विश्वास पर टिकी होती है और सदन में उत्तरदायी रहती है।'),
    fact: b('Confidence keeps ministers accountable', 'विश्वास मत मंत्रियों को जवाबदेह रखे'), src: [SRC.consti] },
  { id: 'court', n: 4, x: 239, y: 35, zoom: 65, tag: 'evidence', lo: 'T06.O1',
    title: b('Independent courts & rights', 'स्वतंत्र न्यायालय व अधिकार'),
    body: b('No elected majority may violate constitutional rights — independent courts review laws and actions.', 'कोई भी निर्वाचित बहुमत संवैधानिक अधिकारों का उल्लंघन नहीं कर सकता — स्वतंत्र न्यायालय कानूनों की समीक्षा करते हैं।'),
    fact: b('Democracy = votes + rights + courts', 'लोकतंत्र = मत + अधिकार + न्यायालय'), src: [SRC.consti] },
  { id: 'practice', n: 5, x: 136, y: 20, zoom: 120, tag: 'unknown', lo: 'T06.O4',
    title: b('Quality varies in daily life', 'दैनिक जीवन में गुणवत्ता भिन्न'),
    body: b('Constitutional rules alone cannot guarantee equal voice everywhere; participation, transparency and free information determine how deeply democracy works.', 'केवल संवैधानिक नियम हर जगह समान भागीदारी की गारंटी नहीं देते; सक्रिय भागीदारी और पारदर्शिता इसे गहरा बनाते हैं।'),
    fact: b('Institutions need active citizens', 'संस्थाओं को सक्रिय नागरिकों की ज़रूरत'), src: [SRC.consti] },
];
spreadPins(t06Pins, 280, [6, 14]);

const t06People = [
  { id: 'voter', name: b('Village resident (imagined)', 'ग्रामीण नागरिक (काल्पनिक)'), role: b('Attends Gram Sabha & tracks decisions', 'ग्राम सभा में भाग लेती व निर्णय जाँचती है'), color: '#126a5a', speed: 8,
    stops: [
      stop(39, 44, 'Gram Sabha', 'ग्राम सभा', 'Raises a question about village drainage during the open meeting.', 'खुली बैठक में गाँव की जल-निकासी का प्रश्न उठाती है।', 'T06.O2'),
      stop(98, 44, 'Panchayat', 'पंचायत', 'Checks whether the elected committee logged the work and budget.', 'जाँचती है कि समिति ने कार्य और बजट दर्ज किया या नहीं।', 'T06.O2'),
      stop(239, 44, 'Courts', 'न्यायालय', 'Knows constitutional rights protect every resident equally.', 'जानती है कि संवैधानिक अधिकार हर नागरिक की समान रक्षा करते हैं।', 'T06.O1'),
    ] },
];

const t06Actions = [
  { id: 'flow', label: b('Trace voice & checks', 'जन-आवाज़ व संतुलन देखें'), desc: b('See citizen consent flow upward while courts check constitutional limits.', 'देखें कि जन-सहमति कैसे आगे बढ़ती है और न्यायालय सीमाओं की रक्षा कैसे करते हैं।'),
    steps: [
      { show: ['voice', 'checks'], caption: b('Green: citizen voice connects Gram Sabha → Panchayat → Parliament. Purple: courts review laws against constitutional rights.', 'हरा: जन-आवाज़ ग्राम सभा से संसद तक जाती है। बैंगनी: न्यायालय अधिकारों के आधार पर समीक्षा करते हैं।'), cam: { cx: 140, cy: 32, w: 260 } },
    ] },
];

export const T06_SCENES = [{
  id: 'pillars', no: '01',
  title: b('From Gram Sabha to Parliament', 'ग्राम सभा से संसद तक'),
  kicker: b('Schematic slice · consent, tiers & checks', 'रेखाचित्र · सहमति, स्तर व संतुलन'),
  blurb: b('Walk from a village Gram Sabha through elected Panchayats and Parliament to independent courts guarding rights.', 'गाँव की ग्राम सभा से निर्वाचित पंचायत, संसद और अधिकारों की रक्षा करते न्यायालय तक चलें।'),
  note: b('Simplified schematic of constitutional relationships; actual powers vary by state law.', 'संवैधानिक संबंधों का सरल रेखाचित्र; वास्तविक शक्तियाँ राज्य कानूनों अनुसार भिन्न होती हैं।'),
  provenance: 'schematic', syllabus: ['T06.O1', 'T06.O2', 'T06.O3', 'T06.O4'],
  world: { w: 280, h: 62 },
  layers: [{ id: 'voice', on: false }, { id: 'checks', on: false }],
  svg: democracySvg, pins: t06Pins, people: t06People, actions: t06Actions,
  tour: t06Pins.map((p) => p.id),
}];

i18n.register({ 'T06.tab.cutaway': b('Living cutaway (L2)', 'जीवंत अनुप्रस्थ-काट (L2)') });

export function createT06Cutaway(S, persist) {
  S.cut ??= { scene: 'pillars', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T06_SCENES, state: S.cut, onChange: persist, loId: 'T06.L2' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('See Gram Sabha, Panchayats, Parliament and independent courts lined up side by side in one living slice.', 'ग्राम सभा, पंचायत, संसद और स्वतंत्र न्यायालय को एक ही जीवंत काट-चित्र में देखें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T06.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
