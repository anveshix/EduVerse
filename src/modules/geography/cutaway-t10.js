// T10 Living Cutaway: Ocean Floor Relief & Coastal Safety (shelf -> slope -> abyssal plain -> trench -> ridge + tsunami warning).
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, R, P, C, G, HID,
  CLOUD, FLOW, BOB, DHOW, TREE, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  incois: { url: 'https://tsunami.incois.gov.in/tsunamiready/Guidelines_IOTR.pdf', label: b('INCOIS: Indian Ocean Tsunami Ready', 'INCOIS: सुनामी तैयारी दिशानिर्देश') },
  noaa: { url: 'https://oceanservice.noaa.gov/education/tutorial_currents/03coastal4.html', label: b('NOAA: Currents & Upwelling', 'NOAA: समुद्री धाराएँ व अपवेलिंग') },
};

function oceanSliceSvg() {
  const wl = 28;
  let s = DEFS + BG(300, 74, '#b4d5e8', '#1e293b') + R(0, 0, 300, 74, 'url(#cutSky)');
  s += C(262, 9, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(64, 11, 1.3, 0) + CLOUD(206, 9, 1.4, -5);

  // Ocean water column
  s += R(48, wl, 252, 46, 'url(#cutSea)') + R(48, wl, 252, 2.5, 'url(#cutWater)', 'opacity=".8"');
  // Coastline -> continental shelf -> slope -> abyssal plain -> trench -> mid-ocean ridge
  s += P([
    [0, 18], [26, 22], [52, wl], [100, 33], [126, 52], [176, 54],
    [194, 69], [208, 69], [224, 54], [254, 41], [270, 41], [300, 54], [300, 74], [0, 74],
  ], '#6e6258');
  // Coastal safety tree & fishing boat bobbing on shelf
  s += TREE(18, 21, 7.5, '#4f8241', -1);
  s += BOB(DHOW(78, wl + 0.3, 1, '#efe4c8', '#7c4d25'), 0);

  // Animated upwelling current arrow rising along continental slope
  s += FLOW('M170 50Q138 46 112 34T72 31', '#a5f3fc', 2.4);

  // Action overlays: tsunami crest + evacuation path inland to high ground
  const tsunamiWave = P([[196, wl], [202, 20], [208, wl]], '#e0f2fe', 'opacity=".8"') + FLOW('M196 24L84 26', '#ffffff', 3.4);
  const evac = FLOW('M48 27L24 21L8 18', '#15803d', 3.2);

  s += G('tsunami', tsunamiWave, HID) + G('evac', evac, HID);
  return s;
}

const t10Pins = [
  { id: 'highground', n: 1, x: 16, y: 20, zoom: 72, tag: 'evidence', lo: 'T10.O4',
    title: b('Move inland to high ground', 'अंदर ऊँचे स्थान पर जाएँ'),
    body: b('During a strong coastal earthquake: drop, cover and hold while shaking lasts, then move immediately inland to higher ground. Never wait for a siren or a retreating sea.', 'तट पर तेज़ भूकंप में: झटकों के दौरान झुकें, ढकें और पकड़ें; फिर तुरंत अंदर ऊँचे स्थान पर जाएँ। सायरन या समुद्र पीछे हटने का इंतज़ार कभी न करें।'),
    fact: b('Natural warning = move immediately!', 'प्राकृतिक चेतावनी = तुरंत ऊँचे स्थान पर!'), src: [SRC.incois] },
  { id: 'shelf', n: 2, x: 78, y: 31, zoom: 72, tag: 'evidence', lo: 'T10.O3',
    title: b('Continental shelf & fisheries', 'महाद्वीपीय मग्नतट व मत्स्य क्षेत्र'),
    body: b('Sunlight reaches shallow shelf waters where upwelling nutrients support rich fish habitats and coastal livelihoods. Seasonal closures can help stocks recover though they affect earnings.', 'उथले मग्नतट पर सूर्य प्रकाश व पोषक तत्त्व पहुँचते हैं जो मछलियों और तटीय आजीविका का आधार हैं।'),
    fact: b('Shallow sunlit waters teem with life', 'उथला प्रकाशित जल जीवन से समृद्ध'), src: [SRC.noaa] },
  { id: 'upwelling', n: 3, x: 124, y: 42, zoom: 85, tag: 'inference', lo: 'T10.O2',
    title: b('Slope & nutrient upwelling', 'ढलान व पोषक जल का ऊपर आना'),
    body: b('Deep cold water rising along the slope can bring nutrients toward the surface, supporting marine food webs alongside currents and monsoon shifts.', 'गहरा ठंडा जल ढलान के सहारे ऊपर आकर सतह पर पोषक तत्त्व लाता है, जिससे समुद्री खाद्य-जाल पुष्ट होता है।'),
    fact: b('Currents move heat & nutrients', 'धाराएँ ऊष्मा व पोषण ले जाती हैं'), src: [SRC.noaa] },
  { id: 'trench', n: 4, x: 201, y: 65, zoom: 78, tag: 'evidence', lo: 'T10.O1',
    title: b('Deep ocean trench', 'गहरा महासागरीय गर्त'),
    body: b('Subduction bends Earth’s crust into deep trenches kilometres below the abyssal plain. Sudden vertical displacement on a seafloor fault can trigger a tsunami.', 'प्लेट धँसने से गहरे गर्त बनते हैं। समुद्र-तल पर अचानक ऊर्ध्वाधर खिसकाव सुनामी उत्पन्न कर सकता है।'),
    fact: b('Sudden seafloor shift → tsunami', 'समुद्र-तल खिसकाव → सुनामी'), src: [SRC.incois] },
  { id: 'ridge', n: 5, x: 262, y: 41, zoom: 80, tag: 'evidence', lo: 'T10.O1',
    title: b('Mid-ocean ridge', 'मध्य-महासागरीय कटक'),
    body: b('Where plates pull apart, magma rises to form long underwater mountain ridges that slowly create new ocean floor.', 'जहाँ प्लेटें अलग होती हैं, वहाँ मैग्मा ऊपर उठकर पानी के नीचे लंबी पर्वत शृंखला बनाता है।'),
    fact: b('New ocean crust forms here', 'यहाँ नई समुद्री पर्पटी बनती है'), src: [SRC.noaa] },
  { id: 'exact', n: 6, x: 162, y: 24, zoom: 110, tag: 'unknown', lo: 'T10.O4',
    title: b('Waves in real emergencies', 'वास्तविक आपात स्थिति में चेतावनी'),
    body: b('Real tsunami arrival times and wave heights depend on complex seafloor shape — this diagram cannot calculate an evacuation clock. Always follow official INCOIS and local instructions.', 'सुनामी की वास्तविक ऊँचाई व समय जटिल समुद्र-तल पर निर्भर करते हैं। सदैव आधिकारिक INCOIS और स्थानीय निर्देशों का पालन करें।'),
    fact: b('Never rely on a model as an alert', 'मॉडल को कभी चेतावनी न मानें'), src: [SRC.incois] },
];
spreadPins(t10Pins, 300, [6, 14]);

const t10People = [
  { id: 'fisher', name: b('Coastal fisher (imagined)', 'तटीय मछुआरा (काल्पनिक)'), role: b('Works on shelf waters & follows alerts', 'मग्नतट पर मछली पकड़ता व चेतावनियाँ मानता है'), color: '#0369a1', speed: 7,
    stops: [
      stop(78, 28, 'Morning', 'सुबह', 'Fishes in shallow sunlit shelf waters nourished by upwelling currents.', 'पोषक धाराओं वाले उथले मग्नतट क्षेत्र में काम करता है।', 'T10.O3'),
      stop(16, 20, 'Safety drill', 'सुरक्षा अभ्यास', 'Practises the route inland to higher ground after strong shaking.', 'तेज़ भूकंप के बाद तुरंत अंदर ऊँचे स्थान जाने का अभ्यास करता है।', 'T10.O4'),
    ] },
];

const t10Actions = [
  { id: 'safety', label: b('Tsunami safety response', 'सुनामी सुरक्षा प्रक्रिया'), desc: b('See seafloor origin above the trench and the immediate inland route to high ground.', 'गर्त के ऊपर तरंग की उत्पत्ति और ऊँचे सुरक्षित स्थान का मार्ग देखें।'),
    steps: [
      { show: ['tsunami'], caption: b('A sudden vertical shift near a trench sends fast waves across deep water (diagram not to scale).', 'गर्त के पास अचानक खिसकाव गहरे समुद्र में तेज़ तरंगें भेजता है (रेखाचित्र पैमाने पर नहीं)।'), cam: { cx: 145, cy: 36, w: 260 } },
      { show: ['tsunami', 'evac'], caption: b('As soon as shaking stops, move inland to higher ground (green path) and stay until official all-clear.', 'झटके रुकते ही तुरंत ऊँचे स्थान (हरा मार्ग) की ओर जाएँ और आधिकारिक सूचना तक वहीं रुकें।'), cam: { cx: 64, cy: 26, w: 120 } },
    ] },
];

export const T10_SCENES = [{
  id: 'oceanfloor', no: '01',
  title: b('Ocean floor & coastal safety', 'समुद्र-तल व तटीय सुरक्षा'),
  kicker: b('Schematic section · shelf to trench & ridge (not to scale)', 'रेखाचित्र · मग्नतट से गर्त व कटक तक'),
  blurb: b('Explore the hidden landforms beneath the sea — continental shelf, slope, trench and mid-ocean ridge — plus upwelling currents and tsunami safety.', 'समुद्र के नीचे छिपी स्थलाकृतियाँ — मग्नतट, ढलान, गर्त और कटक — तथा धाराएँ व सुनामी सुरक्षा देखें।'),
  note: b('Teaching schematic, not a navigational chart or live hazard warning.', 'शिक्षण रेखाचित्र, नेविगेशन चार्ट या तात्कालिक चेतावनी नहीं।'),
  provenance: 'schematic', syllabus: ['T10.O1', 'T10.O2', 'T10.O3', 'T10.O4'],
  world: { w: 300, h: 74 },
  layers: [{ id: 'tsunami', on: false }, { id: 'evac', on: false }],
  svg: oceanSliceSvg, pins: t10Pins, people: t10People, actions: t10Actions,
  tour: t10Pins.map((p) => p.id),
}];

i18n.register({ 'T10.tab.cutaway': b('Living cutaway (L1)', 'जीवंत अनुप्रस्थ-काट (L1)') });

export function createT10Cutaway(S, persist) {
  S.cut ??= { scene: 'oceanfloor', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T10_SCENES, state: S.cut, onChange: persist, loId: 'T10.L1' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Dive from the coastal high ground down across the continental shelf, upwelling slope, deep trench and ridge.', 'ऊँचे तटीय स्थान से मग्नतट, ढलान, गहरे गर्त और मध्य-महासागरीय कटक तक समुद्र के भीतर झाँकें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T10.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
