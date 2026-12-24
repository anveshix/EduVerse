// T02 Living Cutaway: Shaping the Earth's Surface — Himalaya collision, marine fossil limestone & Ganga alluvial plain.
// Schematic cross-section (not to scale vertically). Zero <text> inside SVG art for instant EN/HI switching.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, P, L, C, E, G, HID,
  CLOUD, BIRD, FLOW, TREE, RAIN, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  usgs: { url: 'https://pubs.usgs.gov/gip/dynamic/himalaya.html', label: b('USGS: India–Eurasia Collision & Himalaya', 'USGS: भारत–यूरेशिया टकराव व हिमालय') },
  geolsoc: { url: 'https://www.geolsoc.org.uk/ks3/gsl/education/resources/rockcycle/page3468.html', label: b('Geological Society: Everest Marine Limestone', 'जियोलॉजिकल सोसायटी: एवरेस्ट समुद्री चूना-पत्थर') },
  ncert: { url: 'https://ncert.nic.in/textbook/pdf/kegy102.pdf', label: b('NCERT: Physical Features of India', 'NCERT: भारत का भौतिक स्वरूप') },
};

function earthSliceSvg() {
  let s = DEFS + BG(300, 74, '#b4d5e8', '#5c2c16') + R(0, 0, 300, 74, 'url(#cutSky)');
  s += C(262, 10, 3.8, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(48, 12, 1.3, 0) + CLOUD(152, 9, 1.4, -5) + BIRD(198, 19, 1, -2);

  // Hot asthenosphere / mantle beneath crust with gentle animated convection arrows
  s += R(0, 56, 300, 18, '#a6421e');
  s += R(0, 62, 300, 12, '#7d2f14');
  s += FLOW('M24 64Q56 58 88 64', '#ffd166', 2.2) + FLOW('M170 64Q205 58 236 64', '#ffd166', 2.2);

  // Indian continental crust pushing north/right under Eurasian plate
  s += P([[0, 44], [116, 44], [148, 56], [0, 56]], '#8f7d6a');
  // Eurasian plate crust
  s += P([[126, 40], [300, 40], [300, 56], [148, 56]], '#7a6856');
  // Folded Himalaya peak (uplifted crust + marine limestone cap + snow)
  s += P([[104, 44], [134, 21], [156, 13], [176, 22], [198, 40]], '#736559');
  s += P([[144, 22], [156, 13], [166, 20], [156, 24]], '#d6d2c4'); // marine fossil limestone band!
  s += P([[151, 17], [156, 13], [161, 17], [156, 18.2]], '#f8fafc', 'stroke="none"'); // snow cap

  // Ganga alluvial plain (west/south of folded range) with Bhangar (older terrace) & Khadar (active flood plain)
  s += P([[0, 41], [62, 41], [86, 44], [110, 44], [110, 47], [0, 47]], '#c9a56b');
  s += R(0, 41, 44, 3, '#b58d52') + R(44, 42.5, 42, 2.5, '#d8bc82'); // Bhangar vs Khadar
  // River flowing from Himalaya glacier across plain
  s += FLOW('M146 21Q126 35 104 42H4', '#3b9cd9', 2.4);
  s += TREE(18, 41, 7, '#4f8241', -1) + TREE(32, 41, 6.5, '#4f8241', -3);

  // Deccan-style ancient basalt/shield hint on far south edge
  s += P([[0, 39], [16, 39], [24, 41], [0, 41]], '#5c5550');

  // Action overlays: plate push vectors + monsoon erosion rain
  const push = FLOW('M24 50H108', '#facc15', 3.4) + FLOW('M260 48H166', '#facc15', 3.4);
  const erosion = CLOUD(146, 10, 1.9, -2, '#7d92a3') + RAIN(116, 14, 62, 22, 24) + FLOW('M136 27Q108 38 66 43', '#38bdf8', 2.8);

  s += G('push', push, HID) + G('erosion', erosion, HID);
  return s;
}

const t02Pins = [
  { id: 'deccan', n: 1, x: 14, y: 40, zoom: 70, tag: 'evidence', lo: 'T02.O5',
    title: b('Ancient basalt & shield rock', 'प्राचीन बेसाल्ट व पठार चट्टान'),
    body: b('Far south of the young Himalaya lies the much older Peninsular Plateau — including layered Deccan basalt formed by ancient volcanic flows, not plate folding.', 'युवा हिमालय के दक्षिण में बहुत पुराना प्रायद्वीपीय पठार है — जहाँ प्राचीन ज्वालामुखी लावा से बनी बेसाल्ट चट्टानें मिलती हैं, न कि वलित पर्वत।'),
    fact: b('Older shield ≠ young fold mountains', 'प्राचीन पठार ≠ युवा वलित पर्वत'), src: [SRC.ncert] },
  { id: 'bhangar', n: 2, x: 52, y: 42, zoom: 70, tag: 'evidence', lo: 'T02.O4',
    title: b('Ganga plain: Bhangar & Khadar', 'गंगा का मैदान: भांगर व खादर'),
    body: b('Rivers carry eroded rock and silt down from the mountains, building fertile alluvial plains. Bhangar marks older, slightly higher terraces; Khadar is newer alluvium renewed by floods.', 'नदियाँ पर्वतों से गाद लाकर उपजाऊ जलोढ़ मैदान बनाती हैं। भांगर पुरानी, थोड़ी ऊँची मिट्टी है; खादर बाढ़ से नवीनीकृत नई जलोढ़ मिट्टी है।'),
    fact: b('Mountains feed the fertile plains', 'पर्वत ही उपजाऊ मैदान रचते हैं'), src: [SRC.ncert] },
  { id: 'collision', n: 3, x: 118, y: 50, zoom: 110, tag: 'evidence', lo: 'T02.O2',
    title: b('Indian plate meets Eurasian plate', 'भारतीय व यूरेशियाई प्लेट का टकराव'),
    body: b('Over tens of millions of years the Indian plate moved northward and collided with Eurasia, crumpling sea-floor sediments and thickening the crust into high fold mountains.', 'करोड़ों वर्षों में भारतीय प्लेट उत्तर की ओर बढ़कर यूरेशिया से टकराई, जिससे समुद्री अवसाद मुड़कर ऊँचे वलित पर्वतों में बदल गए।'),
    fact: b('Slow tectonic motion lifts peaks', 'धीमी प्लेट गति ऊँचे शिखर बनाती है'), src: [SRC.usgs] },
  { id: 'fossil', n: 4, x: 156, y: 18, zoom: 55, tag: 'evidence', lo: 'T02.O2',
    title: b('Marine limestone near Everest’s top', 'एवरेस्ट के पास समुद्री चूना-पत्थर'),
    body: b('Rocks near Mount Everest contain fossilised marine creatures that once lived on an ancient sea bed (Tethys). Tectonic uplift raised that sea floor kilometres into the sky!', 'माउंट एवरेस्ट के पास की चट्टानों में प्राचीन टेथिस समुद्र के जीवों के जीवाश्म मिलते हैं। विवर्तनिक उत्थान ने उस समुद्री तल को आकाश तक ऊपर उठा दिया!'),
    fact: b('Sea bed fossils on the highest peaks', 'सबसे ऊँचे शिखर पर समुद्री जीवाश्म'), src: [SRC.geolsoc] },
  { id: 'mantle', n: 5, x: 196, y: 62, zoom: 120, tag: 'inference', lo: 'T02.O3',
    title: b('Earth’s interior heat & motion', 'पृथ्वी के भीतर ऊष्मा व संवहन'),
    body: b('We cannot see directly into the deep mantle; scientists infer slow convective movement and plate forces from earthquakes, rock ages and GPS tracking.', 'हम गहरे मेंटल को सीधे नहीं देख सकते; वैज्ञानिक भूकंप, चट्टानों और GPS से प्लेट गति का निष्कर्ष निकालते हैं।'),
    fact: b('Interior inferred from seismic clues', 'आंतरिक संरचना भूकंप सुरागों से जानी जाती है'), src: [SRC.usgs] },
  { id: 'quake', n: 6, x: 248, y: 45, zoom: 90, tag: 'unknown', lo: 'T02.O6',
    title: b('When will the next earthquake hit?', 'अगला भूकंप कब आएगा?'),
    body: b('Seismic belts show WHERE earthquakes are more likely, NOT the exact day or hour they will strike. Preparedness and safer buildings save lives.', 'भूकंप क्षेत्र बताते हैं कि भूकंप कहाँ अधिक संभावित है, पर ठीक दिन या समय अभी ज्ञात नहीं। तैयारी और सुरक्षित निर्माण जीवन बचाते हैं।'),
    fact: b('Hazards are mapped; dates are unknown', 'क्षेत्र ज्ञात हैं; सटीक तिथि अज्ञात है'), src: [SRC.usgs] },
];
spreadPins(t02Pins, 300, [6, 14]);

const t02People = [
  { id: 'geologist', name: b('Geologist (imagined)', 'भूविज्ञानी (काल्पनिक)'), role: b('Inspects fossils & alluvial layers', 'जीवाश्म व जलोढ़ परतों की जाँच करती है'), color: '#7c2d12', speed: 8,
    stops: [
      stop(52, 41, 'Plain', 'मैदान', 'Compares older Bhangar terrace soil with fresh Khadar silt beside the river.', 'नदी के पास पुरानी भांगर व नई खादर मिट्टी की तुलना करती है।', 'T02.O4'),
      stop(156, 20, 'High ridge', 'ऊँची चोटी', 'Records marine limestone fossils lifted high above modern sea level.', 'समुद्र तल से बहुत ऊपर उठे समुद्री चूना-पत्थर जीवाश्म दर्ज करती है।', 'T02.O2'),
    ] },
  { id: 'farmer', name: b('Ganga-plain farmer (imagined)', 'मैदानी किसान (काल्पनिक)'), role: b('Farms river-fed alluvial soil', 'नदी से पोषित जलोढ़ मिट्टी में खेती करता है'), color: '#15803d', speed: 6,
    stops: [
      stop(36, 41, 'Fields', 'खेत', 'Crops thrive on sediment carried down from the mountains over millennia.', 'सदियों में पर्वतों से आई गाद पर फसलें लहलहाती हैं।', 'T02.O4'),
      stop(78, 42.5, 'Riverbank', 'नदी-तट', 'Watches seasonal floods replenish Khadar silt — while planning safe high ground.', 'मौसमी बाढ़ में नई खादर गाद देखता है और ऊँचे सुरक्षित स्थान का ध्यान रखता है।', 'T02.O6'),
    ] },
];

const t02Actions = [
  { id: 'uplift', label: b('Show plate collision & uplift', 'प्लेट टकराव व उत्थान देखें'), desc: b('Light up the converging plate arrows driving crustal folding.', 'पृथ्वी की परत मोड़ने वाली प्लेट टकराव दिशाएँ देखें।'),
    steps: [
      { show: ['push'], caption: b('Slowly, over millions of years, India and Eurasia press together — raising the Himalaya and folding former sea-bed limestone upward.', 'लाखों वर्षों में भारत और यूरेशिया के दबाव ने समुद्री चूना-पत्थर को ऊपर उठाकर हिमालय बनाया।'), cam: { cx: 145, cy: 38, w: 260 } },
    ] },
  { id: 'erosion', label: b('Rain & rivers build the plain', 'वर्षा व नदियों से मैदान निर्माण'), desc: b('Watch mountain rain feed rivers carrying silt down to the Ganga plain.', 'पर्वतीय वर्षा को नदियों के माध्यम से गाद लाकर मैदान बनाते देखें।'),
    steps: [
      { show: ['erosion'], caption: b('Uplift builds peaks up while rain, ice and rivers wear them down — depositing fertile silt across the plain below.', 'उत्थान पर्वत उठाता है और वर्षा-नदियाँ उन्हें घिसकर नीचे उपजाऊ मैदान में गाद जमा करती हैं।'), cam: { cx: 112, cy: 30, w: 200 } },
    ] },
];

export const T02_SCENES = [{
  id: 'himalaya', no: '01',
  title: b('Plates, Himalaya & Ganga plain', 'प्लेटें, हिमालय व गंगा का मैदान'),
  kicker: b('Schematic section · not vertically to scale', 'रेखाचित्र अनुप्रस्थ-काट · ऊर्ध्वाधर पैमाने पर नहीं'),
  blurb: b('Slice open India’s crust from the older Deccan edge across the Ganga plain, the folded Himalaya carrying sea-bed fossils, and the hot mantle driving motion below.', 'प्रायद्वीपीय चट्टानों से गंगा के मैदान, समुद्री जीवाश्म वाले हिमालय और नीचे के गर्म मेंटल तक पृथ्वी को काटकर देखें।'),
  note: b('Teaching schematic exaggerating depth and height so features stay visible together.', 'सीखने हेतु गहराई व ऊँचाई को स्पष्ट दिखाता रेखाचित्र।'),
  provenance: 'schematic', syllabus: ['T02.O2', 'T02.O3', 'T02.O4', 'T02.O6'],
  world: { w: 300, h: 74 },
  layers: [
    { id: 'push', on: false }, { id: 'erosion', on: false },
  ],
  svg: earthSliceSvg, pins: t02Pins, people: t02People, actions: t02Actions,
  tour: t02Pins.map((p) => p.id),
}];

i18n.register({ 'T02.tab.cutaway': b('Living cutaway (L2)', 'जीवंत अनुप्रस्थ-काट (L2)') });

export function createT02Cutaway(S, persist) {
  S.cut ??= { scene: 'himalaya', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T02_SCENES, state: S.cut, onChange: persist, loId: 'T02.L2' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Follow how slow plate collision lifts ancient sea-bed fossils skyward — and how rain and rivers carry that rock back down to feed India’s plains.', 'देखें कि धीमा प्लेट टकराव समुद्री जीवाश्मों को कैसे ऊपर उठाता है और नदियाँ फिर उस चट्टान से मैदान कैसे रचती हैं।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T02.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
