// T11 Living Cutaway: Indian Habitat Transect (Thar grassland -> Bihar Kabartal wetland -> Western Ghats forest -> Sundarbans mangroves).
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, R, P, C, G, HID,
  CLOUD, BIRD, TREE, FLOW, FLAME, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  ramsar: { url: 'https://rsis.ramsar.org/ris/2436', label: b('Ramsar: Kabartal Wetland (Bihar)', 'रामसर: काबरताल आर्द्रभूमि (बिहार)') },
  unesco: { url: 'https://whc.unesco.org/en/list/452/', label: b('UNESCO: Sundarbans National Park', 'यूनेस्को: सुंदरबन राष्ट्रीय उद्यान') },
};

function habitatsSvg() {
  const gy = 44;
  let s = DEFS + BG(300, 62, '#b4d5e8', '#7c5d3a') + R(0, 0, 300, 62, 'url(#cutSky)');
  s += C(26, 10, 3.8, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(168, 10, 1.3, 0) + BIRD(106, 18, 1.1, -1) + BIRD(120, 22, 0.9, -6);

  // 1. Thar dry grassland & sand ridge
  s += P([[0, gy], [30, 39], [72, gy], [72, 62], [0, 62]], '#dfc085');
  s += R(8, gy - 1.5, 42, 1.5, '#b6a953', 'opacity=".6"');

  // 2. Kabartal (Kanwar Jheel) freshwater wetland in Bihar
  s += R(72, gy, 76, 18, 'url(#cutSoil)');
  s += P([[76, gy], [86, 51], [134, 51], [144, gy]], 'url(#cutWater)');
  s += FLOW('M86 46H134', '#e8f6ff', 1.5, 'opacity=".7"');
  s += TREE(80, gy, 8, '#4f8241', -2);

  // 3. Western Ghats layered tropical canopy + fire-break gap
  s += R(148, gy - 3, 78, 21, '#6f5a44');
  s += TREE(160, gy - 3, 14, '#27592c', -1) + TREE(174, gy - 3, 18, '#2d6a33', -3) + TREE(190, gy - 3, 15, '#27592c', -5);
  s += R(202, gy - 3, 8, 3, '#a8895a'); // narrow fire break
  s += TREE(217, gy - 3, 13, '#3b7a38', -2);

  // 4. Sundarbans tidal mangroves & tangled prop roots
  s += R(226, gy, 74, 18, 'url(#cutSea)');
  s += R(226, gy, 74, 2, 'url(#cutWater)', 'opacity=".8"');
  for (const mx of [240, 260, 280]) {
    s += TREE(mx, gy - 1, 11, '#2f6d36', -mx % 5);
    s += `<path d="M${mx} ${gy - 2}L${mx - 4} ${gy + 6}M${mx} ${gy - 2}L${mx + 4} ${gy + 6}M${mx} ${gy - 2}V${gy + 7}" stroke="#5d4029" stroke-width="1.2"/>`;
  }

  const fire = FLAME(168, gy - 3.5, 1.3) + FLAME(176, gy - 3.5, 1.6);
  const breakLine = R(201, gy - 16, 10, 14, '#15803d', 'fill-opacity=".18" stroke="#15803d" stroke-dasharray="4 3"');

  s += G('fire', fire, HID) + G('firebreak', breakLine, HID);
  return s;
}

const t11Pins = [
  { id: 'thar', n: 1, x: 38, y: 40, zoom: 72, tag: 'evidence', lo: 'T11.O1',
    title: b('Thar desert grasslands', 'थार के शुष्क घास के मैदान'),
    body: b('Far from being “empty land”, dry grasslands support specialised birds, hardy shrubs and pastoral livelihoods shaped around scarce rain.', 'शुष्क घासभूमियाँ “खाली जमीन” नहीं हैं — वे विशेष पक्षियों, झाड़ियों और पशुपालकों की आजीविका का घर हैं।'),
    fact: b('Grasslands = living ecosystems', 'घासभूमि = जीवंत पारिस्थितिकी तंत्र'), src: [SRC.ramsar] },
  { id: 'kabartal', n: 2, x: 110, y: 46, zoom: 72, tag: 'evidence', lo: 'T11.O1',
    title: b('Kabartal / Kanwar Jheel (Bihar)', 'काबरताल / कांवर झील (बिहार)'),
    body: b('Designated a Ramsar wetland of international importance in 2020 (Begusarai, Bihar). Note: Ramsar status is distinct from a biosphere reserve designation.', 'बेगूसराय (बिहार) की काबरताल को 2020 में रामसर आर्द्रभूमि घोषित किया गया। ध्यान दें: रामसर दर्जा जैवमंडल आरक्षित क्षेत्र से अलग है।'),
    fact: b('2020 Ramsar site in Bihar', 'बिहार में 2020 रामसर स्थल'), src: [SRC.ramsar] },
  { id: 'ghats', n: 3, x: 174, y: 31, zoom: 68, tag: 'evidence', lo: 'T11.O1',
    title: b('Western Ghats layered canopy', 'पश्चिमी घाट की सघन वन-परतें'),
    body: b('Heavy monsoon rainfall sustains multi-layered evergreen forests with exceptional biodiversity and headwaters of peninsular rivers.', 'भारी मानसूनी वर्षा बहु-स्तरीय सदाबहार वनों और नदियों के उद्गम को जीवित रखती है।'),
    fact: b('High rainfall → rich habitat layers', 'अधिक वर्षा → समृद्ध वन-स्तर'), src: [SRC.unesco] },
  { id: 'break', n: 4, x: 206, y: 36, zoom: 55, tag: 'inference', lo: 'T11.O4',
    title: b('Fuel break & fire safety', 'अग्नि-रेखा व सुरक्षा'),
    body: b('Clearing dry brush in narrow gaps helps slow surface fire spread in planning models — never approach or fight a real forest fire yourself; alert adults and authorities.', 'अग्नि-रेखाएँ योजना मॉडल में आग का फैलाव धीमा करने में मदद करती हैं — वास्तविक वनाग्नि के पास कभी न जाएँ; बड़ों व अधिकारियों को सूचित करें।'),
    fact: b('Report real fires; never fight them', 'वास्तविक आग की सूचना दें, पास न जाएँ'), src: [SRC.unesco] },
  { id: 'mangrove', n: 5, x: 260, y: 39, zoom: 72, tag: 'evidence', lo: 'T11.O1',
    title: b('Sundarbans mangrove roots', 'सुंदरबन की मैंग्रोव जड़ें'),
    body: b('Tangled stilt roots anchor trees in salty tidal mud, sheltering fish nurseries and buffering coastal shores from storm waves.', 'उलझी हुई जड़ें खारे ज्वारीय कीचड़ में पेड़ों को थामती हैं, मछलियों को आश्रय देती हैं और तटीय लहरों को धीमा करती हैं।'),
    fact: b('Tidal roots protect coast & nurseries', 'ज्वारीय जड़ें तट व मछलियों की रक्षा करें'), src: [SRC.unesco] },
  { id: 'rights', n: 6, x: 230, y: 26, zoom: 90, tag: 'unknown', lo: 'T11.O5',
    title: b('Communities & shared decisions', 'समुदाय व साझा निर्णय'),
    body: b('Sustainable conservation depends on listening to local livelihoods, legal rights and ecological data together — no single slider can decide fair balance.', 'टिकाऊ संरक्षण स्थानीय आजीविका, कानूनी अधिकारों और पारिस्थितिक आँकड़ों के संतुलन पर निर्भर करता है।'),
    fact: b('Ecology + rights + livelihoods', 'पारिस्थितिकी + अधिकार + आजीविका'), src: [SRC.ramsar] },
];
spreadPins(t11Pins, 300, [6, 14]);

const t11People = [
  { id: 'ranger', name: b('Wetland steward (imagined)', 'आर्द्रभूमि संरक्षक (काल्पनिक)'), role: b('Observes birds, water levels & dry brush', 'पक्षियों, जल स्तर व सूखे कचरे की निगरानी'), color: '#15803d', speed: 8,
    stops: [
      stop(110, 44, 'Wetland', 'आर्द्रभूमि', 'Counts migratory birds visiting Kabartal’s shallow freshwater basin.', 'काबरताल के उथले जल में आने वाले प्रवासी पक्षियों को देखती है।', 'T11.O1'),
      stop(206, 41, 'Forest gap', 'वन अंतराल', 'Checks the clear fuel break before the hot dry season.', 'गर्म सूखे मौसम से पहले साफ़ अग्नि-रेखा की जाँच करती है।', 'T11.O4'),
    ] },
];

const t11Actions = [
  { id: 'firecheck', label: b('How a fuel break helps', 'अग्नि-रेखा कैसे रोकती है'), desc: b('Conceptual view showing fire stopping at a cleared gap (not an operational alert).', 'रेखाचित्र में देखें कि साफ़ अंतराल आग को कैसे धीमा करता है।'),
    steps: [
      { show: ['fire', 'firebreak'], caption: b('A conceptual gap interrupts continuous dry fuel. Always follow official forest-department guidance during real fires.', 'साफ़ अंतराल सूखे ईंधन की कड़ी तोड़ता है। वास्तविक आग में वन विभाग के निर्देश मानें।'), cam: { cx: 192, cy: 36, w: 120 } },
    ] },
];

export const T11_SCENES = [{
  id: 'habitats', no: '01',
  title: b('Four Indian habitats in one slice', 'चार भारतीय आवास एक ही काट-चित्र में'),
  kicker: b('Schematic transect · Thar · Kabartal · Western Ghats · Sundarbans', 'रेखाचित्र · थार · काबरताल · पश्चिमी घाट · सुंदरबन'),
  blurb: b('Walk across four distinct Indian ecosystems side by side — dry grassland, Bihar freshwater wetland, layered forest canopy and tidal mangroves.', 'चार भिन्न भारतीय आवासों को साथ-साथ देखें — शुष्क घासभूमि, बिहार की आर्द्रभूमि, सघन वन और ज्वारीय मैंग्रोव।'),
  note: b('Conceptual transect placing distant habitats together for comparison; not a geographic map.', 'तुलना हेतु दूर स्थित आवासों को साथ दिखाता रेखाचित्र; भौगोलिक मानचित्र नहीं।'),
  provenance: 'schematic', syllabus: ['T11.O1', 'T11.O4', 'T11.O5'],
  world: { w: 300, h: 62 },
  layers: [{ id: 'fire', on: false }, { id: 'firebreak', on: true, toggle: true, label: b('Fuel break zone', 'अग्नि-रेखा') }],
  svg: habitatsSvg, pins: t11Pins, people: t11People, actions: t11Actions,
  tour: t11Pins.map((p) => p.id),
}];

i18n.register({ 'T11.tab.cutaway': b('Living cutaway (L1)', 'जीवंत अनुप्रस्थ-काट (L1)') });

export function createT11Cutaway(S, persist) {
  S.cut ??= { scene: 'habitats', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T11_SCENES, state: S.cut, onChange: persist, loId: 'T11.L1' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Compare Thar grasslands, Bihar’s Kabartal wetland, Western Ghats canopy and Sundarbans mangrove roots in one living transect.', 'थार घासभूमि, बिहार की काबरताल आर्द्रभूमि, पश्चिमी घाट वन और सुंदरबन मैंग्रोव जड़ों को एक जीवंत काट-चित्र में तुलना करें।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T11.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
