// T07 Living Cutaway: Polling Booth & Counting Day (electoral roll -> ID check -> curtained booth -> EVM + sealed VVPAT -> counting).
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, G, HID,
  CLOUD, FLAG, FLOW, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  eci: { url: 'https://old.eci.gov.in/faqs/evm/general-qa/electronic-voting-machine-r17/', label: b('ECI: EVM & VVPAT FAQ', 'ECI: EVM व VVPAT जानकारी') },
};

function boothSvg() {
  const gy = 44;
  let s = DEFS + BG(280, 62, '#b4d5e8', '#7c5d3a') + R(0, 0, 280, 62, 'url(#cutSky)');
  s += C(248, 10, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(52, 10, 1.2, 0) + CLOUD(174, 9, 1.35, -6);
  s += R(0, gy, 280, 18, 'url(#cutSoil)') + L(`M0 ${gy}H280`, INK);

  // School hall cutaway holding polling stations
  s += BR(22, gy - 20, 174, 20, 'url(#cutStone)') + R(25, gy - 18, 168, 18, '#f8fafc');
  s += P([[18, gy - 20], [109, gy - 28], [200, gy - 20]], '#126a5a', SK);
  s += FLAG(109, gy - 28, 6.5, '#f59e0b', 1);

  // Station 1: Electoral Roll Desk
  s += BR(38, gy - 5, 22, 5, '#8b5a2b') + R(42, gy - 6.2, 8, 1.2, '#ffffff', SK);
  // Station 2: Presiding officer & ink desk
  s += BR(76, gy - 5, 22, 5, '#8b5a2b') + C(84, gy - 6.4, 1.1, '#1e3a8a');
  // Station 3: Secret curtained voting compartment (EVM + VVPAT sealed box)
  s += R(116, gy - 14, 34, 14, '#cbd5e1', SK) + R(118, gy - 13, 18, 13, '#1e3a8a', 'opacity=".82"'); // privacy screen!
  s += R(139, gy - 6.5, 8, 2.2, '#475569', SK); // Ballot unit
  s += R(138, gy - 12, 9, 5, '#e2e8f0', SK) + R(140.5, gy - 10.6, 4, 2, '#22c55e'); // VVPAT preview window

  // Separate Counting Hall on right (plurality bars: 8, 7, 5)
  s += BR(212, gy - 18, 52, 18, 'url(#cutBrick)') + R(214.5, gy - 16, 47, 16, '#f1f5f9');
  s += R(224, gy - 10, 7, 10, '#0284c7') + R(234, gy - 8.5, 7, 8.5, '#d97706') + R(244, gy - 6.2, 7, 6.2, '#64748b');

  const path = FLOW('M49 38Q86 24 134 32T238 30', '#15803d', 2.8);
  const slip = R(141, gy - 8.5, 3, 2, '#fef08a', SK) + FLOW('M142.5 35.5V40', '#15803d', 2);
  s += G('journey', path, HID) + G('vvpat', slip, HID);
  return s;
}

const t07Pins = [
  { id: 'roll', n: 1, x: 49, y: 38, zoom: 62, tag: 'evidence', lo: 'T07.O1',
    title: b('Electoral roll check', 'मतदाता सूची जाँच'),
    body: b('Before polling day, eligible citizens must apply to join or verify their name on the electoral roll — registration is not always automatic at 18.', 'मतदान से पहले योग्य नागरिकों को मतदाता सूची में अपना नाम दर्ज/सत्यापित कराना होता है — 18 वर्ष पर पंजीकरण स्वतः नहीं हो जाता।'),
    fact: b('Verify your name before voting day', 'मतदान से पहले सूची में नाम जाँचें'), src: [SRC.eci] },
  { id: 'ink', n: 2, x: 87, y: 38, zoom: 55, tag: 'evidence', lo: 'T07.O1',
    title: b('ID check & indelible ink', 'पहचान व अमिट स्याही'),
    body: b('Polling staff verify identity and mark a finger with indelible ink to guard against repeat voting.', 'मतदान कर्मी पहचान जाँचकर उँगली पर अमिट स्याही लगाते हैं ताकि दोहरा मतदान रुके।'),
    fact: b('One person, one vote', 'एक व्यक्ति, एक मत'), src: [SRC.eci] },
  { id: 'secret', n: 3, x: 127, y: 35, zoom: 55, tag: 'evidence', lo: 'T07.O1',
    title: b('Secret voting compartment', 'गोपनीय मतदान कक्ष'),
    body: b('A screen preserves ballot secrecy so voters can choose freely without pressure or intimidation.', 'पर्दा मत की गोपनीयता बचाता है ताकि मतदाता बिना किसी दबाव के स्वतंत्र निर्णय ले सके।'),
    fact: b('Secrecy protects free choice', 'गोपनीयता स्वतंत्र पसंद की रक्षा करे'), src: [SRC.eci] },
  { id: 'vvpat', n: 4, x: 143, y: 34, zoom: 48, tag: 'evidence', lo: 'T07.O1',
    title: b('VVPAT slip stays sealed', 'VVPAT पर्ची सीलबंद बॉक्स में'),
    body: b('After pressing the button, the voter briefly sees a printed slip through glass — it drops automatically into a sealed box and is NOT taken home.', 'बटन दबाने पर मतदाता काँच से पर्ची कुछ क्षण देखता है — वह स्वतः सीलबंद बॉक्स में गिरती है, घर नहीं ले जाई जाती।'),
    fact: b('Verify visually; slip stays inside', 'देखकर जाँचें; पर्ची अंदर रहती है'), src: [SRC.eci] },
  { id: 'count', n: 5, x: 238, y: 34, zoom: 65, tag: 'inference', lo: 'T07.O2',
    title: b('Plurality ≠ majority example', 'अधिकतम मत ≠ पूर्ण बहुमत'),
    body: b('On the counting chart (8–7–5 out of 20 votes), the top bar wins a plurality (8 is highest) even though it is less than half of 20!', 'गिनती चार्ट (20 में से 8–7–5 मत) में शीर्ष उम्मीदवार बहुलता (plurality) जीतता है, जबकि उसके पास आधे (10) से कम मत हैं!'),
    fact: b('8/20 wins FPTP without a majority', '8/20 बिना आधे मत के जीत सकता है'), src: [SRC.eci] },
];
spreadPins(t07Pins, 280, [6, 14]);

const t07People = [
  { id: 'voter', name: b('First-time voter (imagined)', 'प्रथम-बार मतदाता (काल्पनिक)'), role: b('Walks from roll desk to secret booth', 'सूची डेस्क से गोपनीय कक्ष तक जाती है'), color: '#15803d', speed: 7,
    stops: [
      stop(49, 44, 'Roll desk', 'सूची डेस्क', 'Confirms her name on the electoral roll.', 'मतदाता सूची में अपना नाम सत्यापित करती है।', 'T07.O1'),
      stop(87, 44, 'Ink desk', 'स्याही डेस्क', 'Gets indelible ink before stepping behind the screen.', 'पर्दे के पीछे जाने से पहले उँगली पर अमिट स्याही लगवाती है।', 'T07.O1'),
      stop(134, 44, 'Booth', 'कक्ष', 'Checks the VVPAT slip behind glass as it drops into the sealed box.', 'काँच के पीछे VVPAT पर्ची देखकर निश्चिंत होती है।', 'T07.O1'),
    ] },
];

const t07Actions = [
  { id: 'vote', label: b('Step through voting day', 'मतदान दिवस के चरण देखें'), desc: b('Trace the journey from roll check to the sealed VVPAT slip and counting day.', 'सूची जाँच से सीलबंद VVPAT और गिनती तक सफ़र देखें।'),
    steps: [
      { show: ['journey'], caption: b('Electoral roll → ID check & ink → secret booth → sealed counting.', 'मतदाता सूची → पहचान व स्याही → गोपनीय कक्ष → सुरक्षित गिनती।'), cam: { cx: 140, cy: 36, w: 260 } },
      { show: ['journey', 'vvpat'], caption: b('The VVPAT paper slip appears briefly for verification, then drops into the sealed box inside.', 'VVPAT पर्ची थोड़ी देर दिखने के बाद भीतर सीलबंद बॉक्स में गिर जाती है।'), cam: { cx: 142, cy: 36, w: 58 } },
    ] },
];

export const T07_SCENES = [{
  id: 'booth', no: '01',
  title: b('Polling booth & counting hall', 'मतदान कक्ष व मतगणना केंद्र'),
  kicker: b('Illustrative walkthrough · NOT a real ballot', 'शिक्षण रेखाचित्र · वास्तविक मतपत्र नहीं'),
  blurb: b('Slice open a polling station and counting hall to see electoral roll checks, booth secrecy, the sealed VVPAT box, and plurality counting.', 'मतदाता सूची जाँच, गोपनीय कक्ष, सीलबंद VVPAT और मतगणना प्रक्रिया को काटकर देखें।'),
  note: b('Simplified educational illustration; consult ECI for current official rules.', 'सरल शिक्षण चित्र; नवीनतम आधिकारिक नियमों हेतु ECI देखें।'),
  provenance: 'schematic', syllabus: ['T07.O1', 'T07.O2'],
  world: { w: 280, h: 62 },
  layers: [{ id: 'journey', on: false }, { id: 'vvpat', on: false }],
  svg: boothSvg, pins: t07Pins, people: t07People, actions: t07Actions,
  tour: t07Pins.map((p) => p.id),
}];

i18n.register({ 'T07.tab.cutaway': b('Living cutaway (L1)', 'जीवंत अनुप्रस्थ-काट (L1)') });

export function createT07Cutaway(S, persist) {
  S.cut ??= { scene: 'booth', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T07_SCENES, state: S.cut, onChange: persist, loId: 'T07.L1' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Follow a first-time voter from the roll desk past the privacy screen to the sealed VVPAT slip and counting hall.', 'प्रथम-बार मतदाता के साथ सूची डेस्क, गोपनीय कक्ष, VVPAT बॉक्स और मतगणना केंद्र देखें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T07.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
