// T14 Living Cutaway: Authority in everyday civic life.
// A living cross-section of a neighbourhood street: broken underground pipe, traffic junction (functional authority),
// school counsellor room (sensitive authority), public clinic (welfare authority), ward RTI desk and ombudsperson hall.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, E, G, HID, RECON,
  CLOUD, BIRD, FLAG, FLOW, TREE, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  consti: { url: 'https://www.legislative.gov.in/static/uploads/2025/07/ca7ce5c746fa7480804bbdeb6cb704f0.pdf', label: b('Constitution of India (Legislative Dept.)', 'भारत का संविधान (विधायी विभाग)') },
  rti: { url: 'https://rtionline.gov.in/', label: b('Right to Information Portal (India)', 'सूचना का अधिकार पोर्टल') },
};

function civicSvg() {
  const gy = 44;
  let s = DEFS + BG(280, 62, '#b4d5e8', '#7c5d3a') + R(0, 0, 280, 62, 'url(#cutSky)');
  s += C(246, 10, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(52, 11, 1.2, 0) + CLOUD(168, 9, 1.35, -6) + BIRD(120, 17, 1, -3);

  // Soil & underground municipal water pipe
  s += R(0, gy, 280, 18, 'url(#cutSoil)') + L(`M0 ${gy}H280`, INK);
  s += R(10, 50, 155, 2.4, '#567890', SK);
  s += FLOW('M12 51.2H162', '#cfefff', 1.4);

  const bld = [], leak = [], repaired = [], escalation = [];
  // 1. Traffic junction (Functional Authority)
  bld.push(
    R(18, gy - 1.2, 34, 1.2, '#475569'),
    R(22, gy - 1.2, 4, 0.5, '#f8fafc'), R(30, gy - 1.2, 4, 0.5, '#f8fafc'), R(38, gy - 1.2, 4, 0.5, '#f8fafc'),
    // Traffic post
    L(`M46 ${gy}V${gy - 11}`, '#334155', 'stroke-width="2"'),
    R(44.2, gy - 11.4, 3.6, 6.2, '#1e293b', SK),
    C(46, gy - 9.8, 0.9, '#ef4444'), C(46, gy - 8.2, 0.9, '#f59e0b'), C(46, gy - 6.6, 0.9, '#22c55e'),
    TREE(11, gy, 10, '#4f8241', -1),
  );

  // 2. School counsellor's room (Sensitive Authority)
  bld.push(
    BR(62, gy - 12, 38, 12, 'url(#cutMud)'),
    R(64, gy - 10.2, 34, 10.2, '#fef3c7'),
    // Desk + two chairs facing each other (dialogue)
    R(74, gy - 3.6, 10, 0.8, '#8b5a2b', SK), L(`M75 ${gy - 2.8}V${gy}M83 ${gy - 2.8}V${gy}`, '#6b4423', 'stroke-width="1.4"'),
    R(70, gy - 2.8, 2.2, 2.8, '#0284c7', SK), R(86, gy - 2.8, 2.2, 2.8, '#0284c7', SK),
    R(62, gy - 13.4, 38, 1.4, '#a94a2e', SK),
  );

  // 3. Public health & relief clinic (Welfare Authority)
  bld.push(
    BR(110, gy - 12, 42, 12, 'url(#cutStone)'),
    R(112, gy - 10.2, 38, 10.2, '#e0f2fe'),
    // Medical cross emblem (no text!)
    R(129.2, gy - 9.2, 3.6, 1.4, '#15803d') + R(130.3, gy - 10.3, 1.4, 3.6, '#15803d'),
    // Clinic bench & supply shelves
    R(116, gy - 2.2, 10, 2.2, '#0369a1', SK), R(136, gy - 6.2, 10, 0.7, '#64748b'), R(136, gy - 4.2, 10, 0.7, '#64748b'),
    R(110, gy - 13.4, 42, 1.4, '#1e5c82', SK),
  );

  // 4. Ward grievance & RTI office
  bld.push(
    BR(164, gy - 13, 44, 13, 'url(#cutBrick)'),
    R(166, gy - 11.2, 40, 11.2, '#f7ecd3'),
    // Receipt counter & notice board
    BR(172, gy - 3.2, 18, 3.2, '#9c6e3b'),
    R(174, gy - 4.2, 4.2, 1.0, '#ffffff', SK),
    R(194, gy - 8.2, 9, 5.2, '#fef9c3', SK),
    R(164, gy - 14.4, 44, 1.4, '#7c3b20', SK),
    FLAG(186, gy - 14.4, 6, '#15803d', 1),
  );

  // 5. Court & Ombudsperson hall (Rule of Law)
  bld.push(
    BR(218, gy - 16, 48, 16, 'url(#cutStone)'),
    R(221, gy - 13.8, 42, 13.8, '#eef2f6'),
    // Classical pillars + dome roof (dashed upper recon/symbolic)
    ...[0, 1, 2].map((i) => R(226 + i * 13.5, gy - 12.2, 3.4, 12.2, '#cbd5e1', SK)),
    P([[217, gy - 16], [242, gy - 23.5], [267, gy - 16]], '#94a3b8', SK),
    // Scales of justice icon
    L(`M242 ${gy - 11.5}V${gy - 5.5}M237.5 ${gy - 9.8}H246.5`, '#b45309', 'stroke-width="1.6"'),
    C(237.5, gy - 8.0, 1.3, '#e6b422') + C(246.5, gy - 8.0, 1.3, '#e6b422'),
    TREE(271, gy, 9, '#4f8241', -3),
  );

  // Leak & escalation overlays
  leak.push(
    FLOW('M64 50.2Q61 45 58 43', '#2563eb', 2.4) + FLOW('M66 50.2Q70 46 72 44', '#2563eb', 2.4),
    E(65, 44.5, 9, 1.2, '#60a5fa', 'opacity=".78"'),
  );
  repaired.push(R(61, 49.4, 8.5, 3.6, '#15803d', SK));
  escalation.push(FLOW('M65 44Q122 21 182 32T242 26', '#7e22ce', 2.8));

  s += G('structures', bld.join(''));
  s += G('leak', leak.join(''));
  s += G('repaired', repaired.join(''), HID);
  s += G('escalation', escalation.join(''), HID);
  return s;
}

const t14Pins = [
  { id: 'func', n: 1, x: 46, y: 36, zoom: 65, tag: 'inference', lo: 'T14.O4',
    title: b('Functional authority at the junction', 'चौराहे पर कार्यात्मक प्राधिकार'),
    body: b('Traffic signals and officers coordinate shared roads through clear, neutral rules so everyone crosses safely without relying on personal favours.', 'यातायात बत्ती और अधिकारी स्पष्ट व निष्पक्ष नियमों से सड़क सुरक्षा सँभालते हैं ताकि सबको समान सुरक्षा मिले।'),
    fact: b('Clear rules → predictable safety', 'स्पष्ट नियम → सुरक्षित व्यवस्था'), src: [SRC.consti] },
  { id: 'sens', n: 2, x: 80, y: 36, zoom: 60, tag: 'inference', lo: 'T14.O4',
    title: b('Sensitive authority in school care', 'विद्यालय में संवेदनशील प्राधिकार'),
    body: b('A counsellor or mediator listens carefully to a student’s situation and protects dignity while still upholding fair norms.', 'परामर्शदाता या मध्यस्थ विद्यार्थी की परिस्थिति सुनकर नियमों के साथ उसकी गरिमा की रक्षा करता है।'),
    fact: b('Empathy + fairness build trust', 'सहानुभूति + निष्पक्षता से विश्वास'), src: [SRC.consti] },
  { id: 'welf', n: 3, x: 131, y: 35, zoom: 65, tag: 'evidence', lo: 'T14.O4',
    title: b('Welfare-oriented authority (Yoga-kshema)', 'कल्याणकारी प्राधिकार (योगक्षेम)'),
    body: b('Public clinics and relief boards use shared taxes to support health and emergencies — reflecting the ideal that authority serves public welfare.', 'जन-स्वास्थ्य केंद्र व राहत बोर्ड कर-राशि का उपयोग स्वास्थ्य व आपदा सहायता के लिए करते हैं — लोक-कल्याण की भावना के साथ।'),
    fact: b('Resources directed toward public need', 'सार्वजनिक संसाधन लोक-हित में'), src: [SRC.consti] },
  { id: 'ward', n: 4, x: 184, y: 36, zoom: 65, tag: 'evidence', lo: 'T14.O5',
    title: b('Ward office & written receipt', 'वार्ड कार्यालय व लिखित रसीद'),
    body: b('When a street pipe breaks, the first peaceful step is logging a written complaint and keeping the dated receipt number. No receipt means no clear trail.', 'पाइप टूटने पर पहला वैध कदम लिखित शिकायत दर्ज कर दिनांकित रसीद लेना है। बिना रसीद प्रमाण कमज़ोर पड़ता है।'),
    fact: b('Always keep a dated complaint receipt', 'हमेशा दिनांकित शिकायत रसीद रखें'), src: [SRC.rti] },
  { id: 'rti', n: 5, x: 198, y: 38, zoom: 55, tag: 'evidence', lo: 'T14.O5',
    title: b('RTI notice board & transparency', 'RTI सूचना पट्ट व पारदर्शिता'),
    body: b('Formal Right to Information requests let citizens ask why work is delayed. Transparency helps turn authority into accountable public service.', 'सूचना का अधिकार (RTI) नागरिकों को विलंब का कारण पूछने देता है। पारदर्शिता प्राधिकार को जवाबदेह बनाती है।'),
    fact: b('Transparency strengthens legitimacy', 'पारदर्शिता वैधता बढ़ाती है'), src: [SRC.rti] },
  { id: 'court', n: 6, x: 242, y: 31, zoom: 72, tag: 'recon', lo: 'T14.O3',
    title: b('Ombudsperson & judicial review', 'लोकपाल व न्यायिक समीक्षा'),
    body: b('Independent courts and ombudspersons review appeals when local desks fail to act. Actual processes and timelines vary by state and case.', 'स्थानीय कार्यालय निष्क्रिय रहने पर न्यायालय व लोकपाल अपील सुनते हैं। वास्तविक प्रक्रिया और समय राज्य व मामले पर निर्भर करते हैं।'),
    fact: b('Peaceful appeal ≠ helplessness', 'शांतिपूर्ण अपील ≠ लाचारी'), src: [SRC.consti] },
];
spreadPins(t14Pins, 280, [6, 14]);

const t14People = [
  { id: 'citizen', name: b('Resident (imagined)', 'नागरिक (काल्पनिक)'), role: b('Reports a broken pipe peacefully step by step', 'टूटी पाइपलाइन की शांतिपूर्ण शिकायत करती है'), color: '#15803d', speed: 8,
    stops: [
      stop(65, 44, 'Day 1', 'दिन 1', 'Spots clean drinking water pooling above a cracked street pipe.', 'टूटी पाइप से पीने का पानी सड़क पर बहते देखती है।', 'T14.O5'),
      stop(178, 44, 'Day 2', 'दिन 2', 'Submits a polite written complaint at the ward desk and keeps the receipt.', 'वार्ड कार्यालय में विनम्र लिखित शिकायत देकर रसीद लेती है।', 'T14.O5'),
      stop(242, 44, 'Day 30', 'दिन 30', 'If ignored, appeals with the receipt and RTI to the appellate authority.', 'अनसुनी होने पर रसीद व RTI से वरिष्ठ अधिकारी/लोकपाल के पास जाती है।', 'T14.O5'),
    ] },
  { id: 'officer', name: b('Traffic officer (imagined)', 'यातायात अधिकारी (काल्पनिक)'), role: b('Keeps the crossing safe and fair', 'चौराहे पर सुरक्षित व निष्पक्ष यातायात'), color: '#0369a1', speed: 6,
    stops: [
      stop(32, 44, 'Morning', 'सुबह', 'Guides school children safely across the zebra crossing.', 'स्कूली बच्चों को सुरक्षित सड़क पार कराता है।', 'T14.O4'),
      stop(46, 44, 'Rush hour', 'व्यस्त समय', 'Enforces the same signal rules for bicycles, buses and cars.', 'साइकिल, बस व कार सभी के लिए समान नियम लागू करता है।', 'T14.O4'),
    ] },
];

const t14Actions = [
  { id: 'grievance', label: b('Follow the broken-pipe complaint', 'पाइप शिकायत का सफ़र देखें'), desc: b('Trace a peaceful citizen complaint from leak to ward receipt, appeal and repair.', 'रिसाव से रसीद, अपील और मरम्मत तक वैध प्रक्रिया देखें।'),
    steps: [
      { show: ['leak'], caption: b('Day 1: The underground municipal pipe leaks water onto the street.', 'दिन 1: भूमिगत नगर पाइपलाइन से पानी सड़क पर बह रहा है।'), cam: { cx: 68, cy: 46, w: 72 } },
      { show: ['leak', 'escalation'], caption: b('Days 2–30: A written receipt logs the issue; polite follow-up and RTI escalate it lawfully to higher oversight.', 'दिन 2–30: लिखित रसीद से शिकायत दर्ज होती है; विनम्र अनुवर्ती जाँच व RTI इसे वरिष्ठ स्तर तक पहुँचाती है।'), cam: { cx: 155, cy: 36, w: 220 } },
      { hide: ['leak'], show: ['repaired'], caption: b('Resolved: The pipe is sealed without vandalism — disciplined citizenship strengthened public accountability.', 'समाधान: बिना तोड़फोड़ के पाइप ठीक हो गया — अनुशासित नागरिकता ने जवाबदेही बढ़ाई।'), cam: { cx: 80, cy: 46, w: 90 } },
    ] },
];

export const T14_SCENES = [{
  id: 'civicstreet', no: '01',
  title: b('Authority in a living street', 'जीवंत मोहल्ले में प्राधिकार'),
  kicker: b('Illustrative civic cutaway · functional, sensitive & welfare roles', 'उदाहरण नागरिक काट-चित्र · कार्यात्मक, संवेदनशील व कल्याणकारी भूमिकाएँ'),
  blurb: b('Slice open a street from its underground water pipe up through a traffic crossing, school counsellor’s room, public clinic, ward RTI desk and court hall.', 'भूमिगत पाइपलाइन से चौराहे, विद्यालय परामर्श कक्ष, जन-चिकित्सालय, वार्ड RTI डेस्क और न्यायालय तक मोहल्ले को काटकर देखें।'),
  note: b('Schematic teaching scene, not a real street or legal guarantee. Procedures vary across states and municipalities.', 'शिक्षण हेतु सरल रेखाचित्र, किसी वास्तविक गली या कानूनी गारंटी का दावा नहीं। प्रक्रियाएँ राज्य व नगर अनुसार भिन्न होती हैं।'),
  provenance: 'schematic', syllabus: ['T14.O3', 'T14.O4', 'T14.O5'],
  world: { w: 280, h: 62 },
  layers: [
    { id: 'structures', on: true },
    { id: 'leak', on: true, toggle: true, label: b('Active pipe leak', 'पाइप रिसाव') },
    { id: 'repaired', on: false }, { id: 'escalation', on: false },
  ],
  svg: civicSvg, pins: t14Pins, people: t14People, actions: t14Actions,
  tour: t14Pins.map((p) => p.id),
}];

i18n.register({ 'T14.tab.cutaway': b('Living cutaway (L5)', 'जीवंत अनुप्रस्थ-काट (L5)') });

export function createT14Cutaway(S, persist) {
  S.cut ??= { scene: 'civicstreet', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T14_SCENES, state: S.cut, onChange: persist, loId: 'T14.L5' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('See functional, sensitive and welfare-oriented authority side by side on one street — and trace a peaceful broken-pipe complaint from receipt to repair.', 'एक ही मोहल्ले में कार्यात्मक, संवेदनशील और कल्याणकारी प्राधिकार साथ-साथ देखें — और टूटी पाइपलाइन की शांतिपूर्ण शिकायत का सफ़र परखें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T14.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
