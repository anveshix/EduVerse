// T03 Living Cutaway: Atmosphere Layers & Monsoon Watershed (ocean evaporation -> Western Ghats orographic rain -> rain shadow).
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, R, P, C, G, HID,
  CLOUD, FLOW, TREE, RAIN, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  imd: { url: 'https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/view/33', label: b('IMD: Normal Monsoon Onset & Progress', 'IMD: मानसून आगमन व प्रगति') },
  wmo: { url: 'https://wmo.int/media/news/wmo-publishes-global-update-of-climate-datasets', label: b('WMO: 30-Year Climate Normals', 'WMO: 30-वर्षीय जलवायु सामान्य') },
};

function monsoonSliceSvg() {
  let s = DEFS + BG(300, 68, '#b4d5e8', '#574e47');
  // Subtle sky stratification hints (troposphere -> stratosphere ozone tint -> upper sky)
  s += R(0, 0, 300, 12, '#c8d6f0') + R(0, 12, 300, 56, 'url(#cutSky)');
  s += R(0, 8, 300, 3.2, '#06b6d4', 'opacity=".22"'); // ozone belt hint
  s += C(262, 20, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');

  // Arabian Sea on west -> Western Ghats slope -> leeward rain-shadow plateau -> fertile eastern plain
  s += R(0, 48, 86, 20, 'url(#cutSea)') + R(0, 48, 86, 2.2, 'url(#cutWater)', 'opacity=".82"');
  s += P([[82, 68], [86, 48], [134, 29], [156, 36], [234, 41], [300, 45], [300, 68]], 'url(#cutRock)');
  s += P([[86, 48], [134, 29], [140, 31], [94, 48]], '#3f7c3c', 'opacity=".78"'); // lush windward forest
  s += P([[156, 36], [234, 41], [234, 43.2], [156, 38.2]], '#c9a66b', 'opacity=".85"'); // drier rain-shadow soil
  s += TREE(106, 40, 6.5, '#2e6f31', -1) + TREE(118, 35, 7, '#2e6f31', -3) + TREE(266, 43, 6.5, '#4f8241', -2);

  // Evaporation curls & humid monsoon clouds over sea
  s += FLOW('M24 47Q28 38 34 32', '#ffffff', 1.8, 'opacity=".72"');
  s += FLOW('M52 47Q56 38 62 32', '#ffffff', 1.8, 'opacity=".72"');
  s += CLOUD(46, 26, 1.5, 0) + CLOUD(114, 21, 1.9, -4, '#7d92a3');
  s += FLOW('M20 35Q72 32 108 24T154 27T242 36', '#0284c7', 2.8);

  const windwardRain = RAIN(88, 24, 52, 22, 28) + CLOUD(128, 20, 2.1, -1, '#687e91');
  const dryArrow = FLOW('M152 29Q194 34 238 38', '#d97706', 2.6);

  s += G('monsoonrain', windwardRain, HID) + G('rainshadow', dryArrow, HID);
  return s;
}

const t03Pins = [
  { id: 'ozone', n: 1, x: 205, y: 9, zoom: 120, tag: 'evidence', lo: 'T03.O1',
    title: b('Stratosphere & ozone belt', 'समतापमंडल व ओज़ोन परत'),
    body: b('Above the weather layer lies the stratosphere, where ozone absorbs harmful ultraviolet rays. Most clouds, wind and rain stay lower in the troposphere.', 'मौसम परत के ऊपर समतापमंडल है जहाँ ओज़ोन हानिकारक पराबैंगनी किरणें सोखती है। अधिकांश बादल और वर्षा नीचे क्षोभमंडल में रहते हैं।'),
    fact: b('Weather happens inside the troposphere', 'मौसम क्षोभमंडल में घटित होता है'), src: [SRC.wmo] },
  { id: 'evap', n: 2, x: 42, y: 40, zoom: 85, tag: 'evidence', lo: 'T03.O3',
    title: b('Warm sea supplies moisture', 'गर्म समुद्र से नमी'),
    body: b('Seasonal heating pulls moist air off the Indian Ocean and Arabian Sea toward warmer land. That humid flow fuels the summer monsoon.', 'मौसमी गर्मी से हिंद महासागर व अरब सागर की नम हवा भूमि की ओर बढ़ती है और ग्रीष्म मानसून बनाती है।'),
    fact: b('Land–sea temperature contrast drives flow', 'भूमि–समुद्र ताप अंतर से हवा चलती है'), src: [SRC.imd] },
  { id: 'orographic', n: 3, x: 118, y: 26, zoom: 72, tag: 'evidence', lo: 'T03.O3',
    title: b('Rising air drops heavy rain', 'ऊपर उठती हवा से भारी वर्षा'),
    body: b('When moist winds hit the Western Ghats, air rises, cools and condenses into thick rain clouds — soaking the windward side.', 'जब नम हवाएँ पश्चिमी घाट से टकराकर ऊपर उठती हैं, तो ठंडी होकर घने बादल बनाती हैं और पवनमुखी ढलान पर भारी वर्षा करती हैं।'),
    fact: b('Rise → cool → condense → rain', 'उठाव → ठंडक → संघनन → वर्षा'), src: [SRC.imd] },
  { id: 'shadow', n: 4, x: 192, y: 37, zoom: 76, tag: 'inference', lo: 'T03.O3',
    title: b('Leeward rain-shadow zone', 'पवनविमुख वृष्टिछाया क्षेत्र'),
    body: b('After dropping much of its moisture, drier air descends over the leeward plateau, bringing sharply lower rainfall than the wet coastal slope.', 'अपनी अधिकांश नमी गिराने के बाद सूखी हवा दूसरी ओर उतरती है, जिससे पठार पर तट की तुलना में बहुत कम वर्षा होती है।'),
    fact: b('Same monsoon, very different rainfall', 'एक ही मानसून, अलग-अलग वर्षा'), src: [SRC.imd] },
  { id: 'climate', n: 5, x: 266, y: 40, zoom: 90, tag: 'unknown', lo: 'T03.O2',
    title: b('Weather day vs climate normal', 'आज का मौसम बनाम जलवायु सामान्य'),
    body: b('One rainy week tells you local weather; climate normals average 30 years of records. Exact daily onset and monsoon breaks vary every year.', 'एक सप्ताह की वर्षा मौसम है; जलवायु सामान्य 30 वर्षों के औसत से बनता है। मानसून आगमन की सटीक तिथि हर वर्ष बदलती है।'),
    fact: b('Onset & breaks vary each year', 'आगमन व विराम हर साल बदलते हैं'), src: [SRC.wmo] },
];
spreadPins(t03Pins, 300, [6, 14]);

const t03People = [
  { id: 'observer', name: b('Student observer (imagined)', 'मौसम प्रेक्षक विद्यार्थी (काल्पनिक)'), role: b('Keeps a 7-day weather diary', '7-दिन की मौसम डायरी रखता है'), color: '#0369a1', speed: 7,
    stops: [
      stop(104, 41, 'Coast slope', 'तटीय ढलान', 'Records heavy windward showers and cool wet air.', 'पवनमुखी ढलान पर भारी वर्षा व नम हवा दर्ज करता है।', 'T03.O2'),
      stop(192, 38.5, 'Plateau', 'पठार', 'Notes drier skies only a short distance across the crest!', 'चोटी पार करते ही काफ़ी सूखा मौसम दर्ज करता है!', 'T03.O3'),
    ] },
];

const t03Actions = [
  { id: 'rain', label: b('Trigger monsoon rain shadow', 'वृष्टिछाया वर्षा देखें'), desc: b('Compare heavy rain on the windward slope with drier descending air on the plateau.', 'पवनमुखी भारी वर्षा और दूसरी ओर की सूखी हवा की तुलना करें।'),
    steps: [
      { show: ['monsoonrain'], caption: b('Moist sea air climbs the mountain, cools and releases heavy rain on the windward slope.', 'समुद्री नम हवा पर्वत पर चढ़कर ठंडी होती और पवनमुखी ढलान पर भारी वर्षा करती है।'), cam: { cx: 118, cy: 30, w: 170 } },
      { show: ['monsoonrain', 'rainshadow'], caption: b('Drier air crosses the crest and sinks over the plateau — creating the rain shadow!', 'सूखी हवा चोटी पार कर उतरती है — जिससे दूसरी ओर वृष्टिछाया बनती है!'), cam: { cx: 168, cy: 32, w: 220 } },
    ] },
];

export const T03_SCENES = [{
  id: 'monsoonslice', no: '01',
  title: b('Atmosphere & monsoon watershed', 'वायुमंडल व मानसूनी वर्षा-छाया'),
  kicker: b('Schematic section · evaporation to orographic rain shadow', 'रेखाचित्र · वाष्पीकरण से पर्वतीय वृष्टिछाया तक'),
  blurb: b('Watch moist ocean air climb a mountain range, condense into monsoon clouds and heavy rain, then descend drier across the leeward plateau.', 'समुद्री नम हवा को पर्वत चढ़कर बादल और वर्षा बनते, फिर दूसरी ओर सूखी हवा बनकर उतरते देखें।'),
  note: b('Simplified educational diagram, not a weather forecast or warning.', 'शिक्षण हेतु सरल आरेख, वास्तविक मौसम पूर्वानुमान या चेतावनी नहीं।'),
  provenance: 'schematic', syllabus: ['T03.O1', 'T03.O2', 'T03.O3'],
  world: { w: 300, h: 68 },
  layers: [{ id: 'monsoonrain', on: false }, { id: 'rainshadow', on: false }],
  svg: monsoonSliceSvg, pins: t03Pins, people: t03People, actions: t03Actions,
  tour: t03Pins.map((p) => p.id),
}];

i18n.register({ 'T03.tab.cutaway': b('Living cutaway (L3)', 'जीवंत अनुप्रस्थ-काट (L3)') });

export function createT03Cutaway(S, persist) {
  S.cut ??= { scene: 'monsoonslice', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T03_SCENES, state: S.cut, onChange: persist, loId: 'T03.L3' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('See the atmosphere, sea moisture, mountain rain and dry rain shadow together in one living slice.', 'वायुमंडल, समुद्री नमी, पर्वतीय वर्षा और शुष्क वृष्टिछाया को एक ही जीवंत काट-चित्र में देखें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T03.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
