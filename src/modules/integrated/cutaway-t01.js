// T01 Living Cutaway: One Ganga-plain street (Patna-type) seen through all four Social Science lenses.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, E, G, HID, RECON,
  CLOUD, BIRD, FLAG, FLOW, BOB, DHOW, TREE, POT, COINS, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SRC = {
  ncert: { url: 'https://ncert.nic.in/textbook/pdf/fees106.pdf', label: b('NCERT: Exploring Social Science', 'NCERT: सामाजिक विज्ञान का परिचय') },
};

function patnaLensSvg() {
  const gy = 44;
  let s = DEFS + BG(280, 62, '#b4d5e8', '#7c5d3a') + R(0, 0, 280, 62, 'url(#cutSky)');
  s += C(248, 10, 3.6, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(52, 11, 1.2, 0) + CLOUD(168, 9, 1.35, -6) + BIRD(122, 17, 1, -2);
  s += R(0, gy, 280, 18, 'url(#cutSoil)') + L(`M0 ${gy}H280`, INK);

  // GEOGRAPHY lens: Ganga river + alluvial embankment + monsoon flow
  s += P([[0, gy], [6, 52], [44, 52], [52, gy]], 'url(#cutWater)') + FLOW('M8 46.5H44', '#e8f6ff', 1.6);
  s += BOB(DHOW(26, gy + 0.4, 1, '#f4e7c8', '#7c4d25'), 0);
  s += BR(52, gy - 3, 12, 3, 'url(#cutStone)'); // flood embankment

  // HISTORY lens: buried brick layer of ancient Patliputra below the modern street!
  s += BR(76, 48.5, 58, 4.5, 'url(#cutBrick)') + BR(84, 53, 42, 4, 'url(#cutMud)');
  s += BR(82, gy - 11, 44, 11, 'url(#cutBrick)') + R(84.5, gy - 9.2, 39, 9.2, '#f4e7ca');
  s += P([[82, gy - 11], [104, gy - 17.5], [126, gy - 11]], '#b5603a', RECON);

  // CIVICS lens: Municipal ward office + tree assembly + streetlight
  s += BR(144, gy - 13, 48, 13, 'url(#cutStone)') + R(146.5, gy - 11, 43, 11, '#e0f2fe');
  s += FLAG(168, gy - 13, 7, '#126a5a', 1);
  s += TREE(202, gy, 10, '#4f8241', -2);

  // ECONOMICS lens: Local bazaar stall + balance scale + coins
  s += BR(216, gy - 10, 48, 10, 'url(#cutMud)') + R(218, gy - 8.4, 44, 8.4, '#fef3c7');
  s += P([[214, gy - 10], [266, gy - 10], [269, gy - 7.5], [211, gy - 7.5]], '#c2410c', SK);
  s += POT(226, gy, 1.4, '#b9552f') + POT(230, gy, 1.3, '#a24d2b') + COINS(248, gy - 0.1, 4, '#e6b422', 0.9);

  const linkArc = FLOW('M32 39Q104 18 168 30T242 32', '#126a5a', 2.6);
  const flood = R(0, gy - 3.6, 56, 3.6, 'url(#cutWater)', 'opacity=".68"');
  s += G('links', linkArc, HID) + G('flood', flood, HID);
  return s;
}

const t01Pins = [
  { id: 'geo', n: 1, x: 30, y: 45, zoom: 72, tag: 'evidence', lo: 'T01.O1',
    title: b('Geography lens: Ganga & floods', 'भूगोल लेंस: गंगा व बाढ़'),
    body: b('Fertile silt, monsoon rain and river transport shape where people live, farm and build embankments.', 'उपजाऊ गाद, मानसूनी वर्षा और नदी परिवहन तय करते हैं कि लोग कहाँ बसें, खेती करें और तटबंध बनाएँ।'),
    fact: b('Place shapes opportunities & hazards', 'स्थान अवसर और जोखिम तय करता है'), src: [SRC.ncert] },
  { id: 'hist', n: 2, x: 104, y: 50, zoom: 72, tag: 'evidence', lo: 'T01.O1',
    title: b('History lens: layers beneath our feet', 'इतिहास लेंस: पैरों के नीचे परतें'),
    body: b('Beneath a present-day city like Patna lie older layers from ancient Patliputra. Past roads, trade and capitals still influence the present.', 'पटना जैसे आधुनिक नगर के नीचे प्राचीन पाटलिपुत्र की परतें दबी हैं। अतीत के मार्ग और निर्णय आज को प्रभावित करते हैं।'),
    fact: b('Every place carries layered memory', 'हर स्थान अतीत की परतें सँजोता है'), src: [SRC.ncert] },
  { id: 'pol', n: 3, x: 168, y: 36, zoom: 70, tag: 'inference', lo: 'T01.O1',
    title: b('Civics lens: rules & decisions', 'नागरिक शास्त्र लेंस: नियम व निर्णय'),
    body: b('Who maintains the flood embankment, runs streetlights or settles disputes? Municipal bodies, courts and citizens share decisions and accountability.', 'तटबंध कौन सँभालता है, बत्ती कौन जलाता है, विवाद कैसे सुलझते हैं? नगर निकाय, न्यायालय और नागरिक मिलकर निर्णय करते हैं।'),
    fact: b('Shared life needs fair rules', 'साझा जीवन हेतु निष्पक्ष नियम चाहिए'), src: [SRC.ncert] },
  { id: 'econ', n: 4, x: 240, y: 38, zoom: 70, tag: 'evidence', lo: 'T01.O1',
    title: b('Economics lens: livelihoods & trade', 'अर्थशास्त्र लेंस: आजीविका व बाज़ार'),
    body: b('Families buy and sell grain, vegetables and crafts using scarce income. River routes, weather and civic rules all affect bazaar prices.', 'परिवार सीमित आय से अनाज, सब्ज़ी और शिल्प खरीदते-बेचते हैं। नदी मार्ग, मौसम और नियम सभी बाज़ार कीमत को प्रभावित करते हैं।'),
    fact: b('Prices react to geography & rules', 'कीमतें भूगोल व नियमों से जुड़ती हैं'), src: [SRC.ncert] },
  { id: 'inquiry', n: 5, x: 140, y: 24, zoom: 120, tag: 'inference', lo: 'T01.O2',
    title: b('One street, four lenses together', 'एक ही गली, चारों लेंस साथ-साथ'),
    body: b('No single discipline explains a real flood or price rise alone. Question → Source → Evidence → Conclusion → New Question brings all four together.', 'कोई एक विषय अकेले बाढ़ या महँगाई को पूरा नहीं समझा सकता। प्रश्न → स्रोत → साक्ष्य → निष्कर्ष → नया प्रश्न चारों को जोड़ता है।'),
    fact: b('Inquiry connects every subject', 'जाँच-चक्र सभी विषयों को जोड़ता है'), src: [SRC.ncert] },
];
spreadPins(t01Pins, 280, [6, 14]);

const t01People = [
  { id: 'student', name: b('Curious student (imagined)', 'जिज्ञासु विद्यार्थी (काल्पनिक)'), role: b('Walks one street with four questions', 'एक ही गली में चार प्रश्न पूछती है'), color: '#126a5a', speed: 8,
    stops: [
      stop(48, 44, 'Embankment', 'तटबंध', 'Geography: why does the river rise here every monsoon?', 'भूगोल: हर मानसून में नदी यहाँ क्यों चढ़ती है?', 'T01.O1'),
      stop(104, 44, 'Old quarter', 'पुराना नगर', 'History: what stood beneath this road centuries ago?', 'इतिहास: सदियों पहले इस सड़क के नीचे क्या था?', 'T01.O1'),
      stop(168, 44, 'Ward office', 'वार्ड कार्यालय', 'Civics: who repairs embankments and listens to complaints?', 'राजनीति: तटबंध की मरम्मत व शिकायत कौन सुनता है?', 'T01.O1'),
      stop(240, 44, 'Bazaar', 'बाज़ार', 'Economics: why do vegetable prices jump after floods?', 'अर्थशास्त्र: बाढ़ के बाद सब्ज़ियाँ महँगी क्यों होती हैं?', 'T01.O1'),
    ] },
];

const t01Actions = [
  { id: 'connect', label: b('Connect all four lenses', 'चारों लेंस जोड़ें'), desc: b('See a monsoon flood ripple across Geography, History, Civics and Economics.', 'देखें कि मानसूनी बाढ़ चारों विषयों को एक साथ कैसे जोड़ती है।'),
    steps: [
      { show: ['flood', 'links'], caption: b('One rising river touches place (Geography), old drainage (History), ward relief (Civics) and food prices (Economics)!', 'एक बढ़ती नदी स्थान (भूगोल), पुरानी निकासी (इतिहास), राहत (राजनीति) और कीमतों (अर्थशास्त्र) सबको छूती है!'), cam: { cx: 140, cy: 34, w: 260 } },
    ] },
];

export const T01_SCENES = [{
  id: 'fourlenses', no: '01',
  title: b('One street through four lenses', 'एक गली, चार दृष्टिकोण'),
  kicker: b('Integrated Ganga-plain town · Patna-type schematic', 'गंगा मैदान का नगर · पटना-प्रकार रेखाचित्र'),
  blurb: b('Slice open one riverside street to see how Geography, History, Civics and Economics all live on top of each other.', 'एक ही नदी-तटीय गली को काटकर देखें कि भूगोल, इतिहास, राजनीति और अर्थशास्त्र कैसे एक साथ जुड़े हैं।'),
  note: b('Schematic teaching composite illustrating interconnected Social Science lenses.', 'सामाजिक विज्ञान के चारों दृष्टिकोणों को जोड़ने वाला सरल रेखाचित्र।'),
  provenance: 'schematic', syllabus: ['T01.O1', 'T01.O2'],
  world: { w: 280, h: 62 },
  layers: [{ id: 'links', on: false }, { id: 'flood', on: false }],
  svg: patnaLensSvg, pins: t01Pins, people: t01People, actions: t01Actions,
  tour: t01Pins.map((p) => p.id),
}];

i18n.register({ 'T01.tab.cutaway': b('Living cutaway', 'जीवंत अनुप्रस्थ-काट') });

export function createT01Cutaway(S, persist) {
  S.cut ??= { scene: 'fourlenses', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T01_SCENES, state: S.cut, onChange: persist, loId: 'T01.L1' });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Walk one riverfront street and discover how Geography, History, Civics and Economics overlap in everyday life.', 'एक ही नदी-तट की गली में चलें और देखें कि भूगोल, इतिहास, राजनीति व अर्थशास्त्र रोज़मर्रा के जीवन में कैसे मिलते हैं।'), { tag: 'p', cls: 'lead' }),
    kit.el);
  return {
    id: 'cutaway', key: 'T01.tab.cutaway', el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
