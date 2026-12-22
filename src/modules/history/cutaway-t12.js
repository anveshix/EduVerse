// T12 Living Cutaways: animated true-scale section drawings for Resistance & Resilience (1000–1700 CE).
// Scene 01: An Indian hill fort in section (water catchment, bent gate, bastions, granary).
// Scene 02: An artisan village-town with a rotating Persian wheel (rahat), sarraf hundi desk & synthesis arch.
// Zero <text> inside SVG art so bilingual EN/HI switching never requires redraw.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import { bi, relabelBi, mcq } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import {
  DEFS, BG, INK, SK, R, BR, P, L, C, E, G, HID, RECON,
  FLAME, SMOKE, CLOUD, BIRD, FLAG, WHEEL, FLOW, TREE, RAIN, POT, COINS, OX, CART, spreadPins,
} from '../../components/cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const o = (id, en, hi, why) => ({ id, en, hi, ...(why ? { why } : {}) });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });

const SRC = {
  unescoForts: { url: 'https://whc.unesco.org/en/list/247/', label: b('UNESCO: Hill Forts of Rajasthan', 'यूनेस्को: राजस्थान के पहाड़ी दुर्ग') },
  ncertBhakti: { url: 'https://ncert.nic.in/textbook/pdf/gess106.pdf', label: b('NCERT: Devotional Paths to the Divine', 'NCERT: ईश्वर से अनुराग') },
  ncertRegion: { url: 'https://ncert.nic.in/textbook/pdf/gess103.pdf', label: b('NCERT: Regional Kingdoms & Sources', 'NCERT: क्षेत्रीय राज्य व स्रोत') },
};

// ============================================================ Scene 01 — Indian Hill Fort (340 m × 85 m)
function hillfortSvg() {
  const vy = 68; // valley floor
  const py = 36; // plateau floor
  let s = DEFS + BG(340, 85, '#b4d5e8', '#574e47') + R(0, 0, 340, 85, 'url(#cutSky)');
  s += C(302, 11, 4.2, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(58, 12, 1.3, 0) + CLOUD(188, 9, 1.5, -6) + BIRD(128, 16, 1.2, -2) + BIRD(142, 19, 0.9, -9);

  // Valley earth & river at base
  s += R(0, vy, 340, 17, 'url(#cutSoil)');
  s += P([[0, vy], [8, 75], [44, 75], [52, vy]], 'url(#cutWater)') + FLOW('M6 70.2H46', '#e8f6ff', 1.4, 'opacity=".75"');
  s += TREE(59, vy, 8, '#4f7d3f', -1) + TREE(292, vy, 9, '#4f7d3f', -3);

  // Steep hill plateau cutaway (solid basalt/granite rock strata)
  s += P([[56, vy], [88, py], [268, py], [302, vy]], 'url(#cutRock)');
  s += L(`M72 52L284 52`, '#5e5248', 'stroke-dasharray="6 4" opacity=".45"');
  s += L(`M64 60L294 60`, '#493f37', 'stroke-dasharray="8 5" opacity=".4"');
  // Winding stone approach ramp on west slope
  s += P([[58, vy], [84, 51], [86, 51], [62, vy]], '#b9a382');
  s += P([[86, 51], [102, py], [106, py], [89, 51]], '#b9a382');

  const surv = [], rec = [], water = [];
  // Outer curtain wall & round bastions (burj)
  surv.push(BR(92, py - 8, 5, 8, 'url(#cutStone)'), BR(258, py - 8, 5, 8, 'url(#cutStone)'));
  // Left & right bastions
  surv.push(BR(88, py - 10, 6.5, 10, 'url(#cutStone)'), BR(260, py - 10, 6.5, 10, 'url(#cutStone)'));
  // Bent gateway (hathipol) baffle walls
  surv.push(BR(101, py - 7, 1.8, 7, 'url(#cutStone)'), BR(106.5, py - 5.5, 1.8, 5.5, 'url(#cutStone)'));
  rec.push(BR(100.5, py - 8.5, 8.2, 1.5, '#8b5a2b', RECON));
  // Bastion crenellations / reconstructed battlements
  rec.push(
    BR(87.5, py - 12.2, 7.5, 2.2, 'url(#cutStone)', RECON),
    BR(259.5, py - 12.2, 7.5, 2.2, 'url(#cutStone)', RECON),
  );
  // Inner concentric rampart
  surv.push(BR(192, py - 7, 2.2, 7, 'url(#cutStone)'));
  rec.push(BR(191.5, py - 9, 3.2, 2, 'url(#cutStone)', RECON));

  // Flickering torches on gate and bastion
  surv.push(FLAME(91.2, py - 10.2, 0.7), FLAME(104.2, py - 7.1, 0.65), FLAME(263.2, py - 10.2, 0.7));

  // Rock-cut stepped rainwater cistern (baori / tanka) recessed into plateau
  surv.push(
    P([[122, py], [126, py + 9.5], [156, py + 9.5], [160, py]], '#9a8b7c'),
    BR(122, py, 38, 0.7, 'url(#cutStone)'),
  );
  // Carved steps down into cistern
  for (let i = 0; i < 4; i++) surv.push(R(124 + i * 1.4, py + i * 1.7, 2.2, 1.7, '#b5a38d', SK));
  water.push(
    R(126.5, py + 5.1, 29, 4.3, 'url(#cutWater)', 'opacity=".9"'),
    FLOW(`M128 ${py + 6}H153`, '#d8f0ff', 1.2, 'opacity=".7"'),
    FLOW(`M115 ${py - 0.3}L124 ${py + 1.2}`, '#3f95c9', 1.8),
    FLOW(`M175 ${py - 0.3}L158 ${py + 1.2}`, '#3f95c9', 1.8),
  );

  // Underground vaulted granary beside cistern (cut open to show clay grain jars)
  surv.push(
    BR(167, py + 0.5, 22, 8.8, 'url(#cutBrick)'),
    R(168.2, py + 1.8, 19.6, 6.4, '#362a21'),
    POT(171.2, py + 8.2, 1.5, '#c98842'),
    POT(174.4, py + 8.2, 1.7, '#b56e35'),
    POT(178.1, py + 8.2, 1.5, '#c98842'),
    POT(181.6, py + 8.2, 1.6, '#a85a2e'),
    POT(185, py + 8.2, 1.4, '#c98842'),
  );
  // Timber floor & hatch (recon)
  rec.push(R(167, py - 0.4, 22, 1.1, '#8b5a2b', `${SK} ${RECON}`));

  // Citadel palace courtyard, carved arches & watchtower
  surv.push(
    BR(206, py - 7, 42, 7, 'url(#cutStone)'),
    R(208.5, py - 5.2, 37, 5.2, '#f0e2c6'),
    // Scalloped arches inside hall
    P([[213, py], [213, py - 3.6], [216.5, py - 4.7], [220, py - 3.6], [220, py]], '#dfd0b3'),
    P([[224, py], [224, py - 3.6], [227.5, py - 4.7], [231, py - 3.6], [231, py]], '#dfd0b3'),
    P([[235, py], [235, py - 3.6], [238.5, py - 4.7], [242, py - 3.6], [242, py]], '#dfd0b3'),
    // Watchtower base
    BR(244, py - 14, 8, 14, 'url(#cutStone)'),
  );
  // Reconstructed palace chhatri dome & upper storey
  rec.push(
    BR(206, py - 13.5, 42, 6.5, 'url(#cutMud)', RECON),
    P([[219, py - 13.5], [223, py - 17.5], [229, py - 17.5], [233, py - 13.5]], '#e6d3ad', RECON),
    BR(243.4, py - 16.5, 9.2, 2.5, 'url(#cutStone)', RECON),
  );
  // Fluttering pennant flag atop watchtower
  surv.push(FLAG(248, py - 16.5, 8.5, '#c2410c', 1));
  surv.push(SMOKE(211, py - 14, 0.85, -1.5) + FLAME(210.5, py - 0.1, 0.6));

  // Action overlay layers
  const monsoonLayer = CLOUD(118, 9, 2.1, -1, '#7c8f9e') + CLOUD(182, 8, 2.3, -4, '#6b7e8d') + CLOUD(238, 11, 1.8, -7, '#7c8f9e') + RAIN(76, 13, 198, 26, 36);
  const fullWater = R(126.1, py + 1.4, 29.8, 3.8, 'url(#cutWater)', 'opacity=".92"') + FLOW(`M127 ${py + 2.6}H154`, '#e8f6ff', 1.6);
  const chargeArrow = FLOW(`M68 ${vy - 2}L86 50L103 ${py - 2}L111 ${py - 2}`, '#b91c1c', 2.8) + C(106.5, py - 2, 1.6, '#b91c1c');

  s += G('structures', surv.join('')) + G('water', water.join('')) + G('recon', rec.join(''));
  s += G('monsoon', monsoonLayer, HID);
  s += G('cisternfull', fullWater, HID);
  s += G('charge', chargeArrow, HID);
  return s;
}

const fortPins = [
  { id: 'plateau', n: 1, x: 185, y: 50, zoom: 280, tag: 'evidence', lo: 'T12.O1',
    title: b('Why build on a steep hill plateau?', 'ऊँचे पठार पर दुर्ग क्यों?'),
    body: b('Forts such as Chittorgarh, Kumbhalgarh and Raigad stand on steep rock plateaus rising high above surrounding plains. Height gave early warning of approaching armies and forced attackers to climb narrow, exposed paths.', 'चित्तौड़गढ़, कुंभलगढ़ व रायगढ़ जैसे दुर्ग आसपास के मैदानों से ऊँचे चट्टानी पठारों पर बने हैं। ऊँचाई से दूर तक नज़र रहती थी और हमलावरों को संकरे, खुले रास्तों से चढ़ना पड़ता था।'),
    fact: b('Height = visibility + steep approach', 'ऊँचाई = दूरदृष्टि + कठिन चढ़ाई'), src: [SRC.unescoForts] },
  { id: 'bastion', n: 2, x: 91, y: 27, zoom: 48, tag: 'evidence', lo: 'T12.O2',
    title: b('Curved flank bastions (burj)', 'गोलाकार बुर्ज'),
    body: b('Evidence: thick stone bastions jut out from curtain walls. Defenders standing on them could watch along the face of the wall itself, reducing blind spots below. Upper parapets in dashed ink are reconstructed where ruins are weathered.', 'प्रमाण: प्राचीर से बाहर निकले मोटे गोलाकार बुर्ज। इनसे रक्षक दीवार के साथ-साथ नीचे तक देख सकते थे। धराशायी रेखाओं वाले ऊपरी कँगूरे पुनर्निर्मित हैं।'),
    fact: b('Rounded shape reduces blind spots', 'गोलाकार बनावट छिपे कोण घटाती है'), src: [SRC.unescoForts] },
  { id: 'gate', n: 3, x: 105, y: 31, zoom: 38, tag: 'inference', lo: 'T12.O2',
    title: b('The bent gateway (Hathipol)', 'टेढ़ा द्वार (हाथीपोल)'),
    body: b('Instead of a straight tunnel, many Indian hill forts built sharp 90° turns between thick baffle walls. Historians infer this stopped charging horses or war elephants from hitting the iron-spiked teak door at full speed while exposing attackers from above.', 'सीधे प्रवेश के बजाय अनेक दुर्गों में 90° के मोड़ वाले द्वार थे। इतिहासकारों का निष्कर्ष है कि इससे हाथियों या घुड़सवारों का सीधा वेग टूटता था और हमलावर ऊपर से रक्षकों की निगरानी में आ जाते थे।'),
    fact: b('90° turn breaks ramming momentum', '90° मोड़ सीधे प्रहार का वेग तोड़ता है'), src: [SRC.unescoForts] },
  { id: 'cistern', n: 4, x: 141, y: 41, zoom: 52, tag: 'evidence', lo: 'T12.O2',
    title: b('Rock-cut rainwater cisterns (baori)', 'चट्टानी वर्षा-जल कुंड (बावड़ी)'),
    body: b('Far above valley rivers, forts survived dry seasons by cutting basins directly into rock and guiding monsoon runoff across stone slopes into them. These reservoirs are still visible today at Chittorgarh and Raigad.', 'घाटी की नदियों से बहुत ऊपर स्थित दुर्ग वर्षा-जल को चट्टानी ढलानों से काटकर बनाए गए कुंडों में सहेजते थे। चित्तौड़गढ़ और रायगढ़ में ये कुंड आज भी देखे जा सकते हैं।'),
    fact: b('Gravity catchment stores monsoon rain', 'ढलान नालियों से मानसूनी वर्षा संचय'), src: [SRC.unescoForts] },
  { id: 'granary', n: 5, x: 178, y: 41, zoom: 48, tag: 'evidence', lo: 'T12.O2',
    title: b('Vaulted grain storage', 'भूमिगत अन्नागार'),
    body: b('Cool, thick-walled store-chambers held grain, salt and oil inside the fort. Exact quantities stored during any specific siege are rarely recorded in surviving sources.', 'मोटी दीवारों वाले ठंडे कक्षों में अनाज, नमक और तेल रखा जाता था। किसी विशेष घेराबंदी में ठीक कितनी मात्रा थी, यह बचे स्रोतों में कम ही दर्ज है।'),
    fact: b('Storage helps; exact siege amounts vary', 'भंडार सहारा देता है; सटीक मात्रा अलग होती थी'), src: [SRC.unescoForts] },
  { id: 'innerwall', n: 6, x: 193, y: 31, zoom: 42, tag: 'inference', lo: 'T12.O2',
    title: b('Layered inner rampart', 'दोहरी भीतरी प्राचीर'),
    body: b('Even if outer defences were breached, a second rampart divided the town sector from the inner citadel. Not every fort used identical layouts — local rock shape dictated where walls ran.', 'बाहरी प्राचीर टूटने पर भी दूसरी दीवार नगर और मुख्य गढ़ को अलग करती थी। हर दुर्ग की योजना एक जैसी नहीं थी — पहाड़ी की बनावट से दीवारें तय होती थीं।'),
    fact: b('Defence in depth, adapted to rock', 'चट्टान के अनुरूप बहु-स्तरीय रक्षा'), src: [SRC.unescoForts] },
  { id: 'palace', n: 7, x: 227, y: 28, zoom: 65, tag: 'recon', lo: 'T12.O3',
    title: b('Citadel hall & arches (reconstructed)', 'मुख्य गढ़ व मेहराब (पुनर्निर्माण)'),
    body: b('Solid ink marks surviving stone arches and lower walls; dashed upper chhatri roofs are reconstructions showing how court pavilions blended regional carving with arches and domes. Who sat inside and who served depended on shifting dynasties.', 'ठोस रेखाएँ बची पत्थर की मेहराबें और निचली दीवारें दिखाती हैं; धराशायी छतरियाँ पुनर्निर्माण हैं। ये दरबारी भवन स्थानीय नक्काशी और मेहराब-गुंबद का संगम दिखाते हैं।'),
    fact: b('A fort was a mini-town, not just walls', 'दुर्ग केवल दीवार नहीं, एक लघु नगर था'), src: [SRC.unescoForts] },
  { id: 'siege', n: 8, x: 256, y: 18, zoom: 120, tag: 'unknown', lo: 'T12.O2',
    title: b('What actually decided a siege?', 'घेराबंदी वास्तव में कैसे तय होती थी?'),
    body: b('Unknown for any single rule: real sieges depended on water, grain, alliances, relief armies, cannon technology, disease and internal politics. This cutaway illustrates engineering features, not a guaranteed outcome.', 'किसी एक नियम से उत्तर नहीं मिलता: वास्तविक घेराबंदी जल, अन्न, गठबंधन, सहायक सेना, तोपखाना, बीमारी और भीतरी राजनीति पर निर्भर करती थी। यह चित्र निर्माण दिखाता है, निश्चित परिणाम नहीं।'),
    fact: b('Engineering + politics + alliances', 'अभियांत्रिकी + राजनीति + गठबंधन'), src: [SRC.unescoForts] },
];
spreadPins(fortPins, 340, [6, 14]);

const fortPeople = [
  { id: 'waterkeeper', name: b('Water-keeper (imagined)', 'जल-रक्षक (काल्पनिक)'), role: b('Checks catchment channels and cistern steps', 'जल नालियों व बावड़ी का निरीक्षण'), color: '#0369a1', speed: 7,
    stops: [
      stop(118, 36, 'Monsoon dawn', 'मानसूनी भोर', 'Clears leaves and silt from the stone gutter so rainwater flows cleanly into the baori.', 'पत्थर की नाली से पत्तियाँ व गाद हटाता है ताकि वर्षा-जल बावड़ी में साफ़ पहुँचे।', 'T12.O2'),
      stop(141, 40.5, 'Midday', 'दोपहर', 'Checks the rock-cut water level. In a dry month, rationing keeps supplies steady.', 'चट्टानी कुंड का जल स्तर नापता है। सूखे माह में सीमित वितरण से जल चलता है।', 'T12.O2'),
      stop(176, 36, 'Evening', 'शाम', 'Reports both water and grain levels together to the fort storekeeper.', 'जल और अन्न दोनों की स्थिति कोषाध्यक्ष/भंडारी को बताता है।', 'T12.O2'),
    ] },
  { id: 'sentry', name: b('Watch-sentry (imagined)', 'प्रहरी (काल्पनिक)'), role: b('Scans the valley from the west bastion and bent gate', 'पश्चिमी बुर्ज व टेढ़े द्वार से निगरानी'), color: '#b45309', speed: 8,
    stops: [
      stop(91, 26, 'Sunrise', 'सूर्योदय', 'From the curved bastion, dust clouds on the valley road are visible kilometres away.', 'गोलाकार बुर्ज से घाटी की सड़क पर उठती धूल किलोमीटरों दूर से दिख जाती है।', 'T12.O1'),
      stop(105, 36, 'Gate duty', 'द्वार पहरा', 'Checks carts and messengers turning the tight 90° bend inside the Hathipol.', 'हाथीपोल के संकरे 90° मोड़ पर आने वाली गाड़ियों और दूतों की जाँच करता है।', 'T12.O2'),
      stop(248, 22, 'Dusk', 'संध्या', 'At the watchtower, torches are lit beside the pennant flag.', 'बुर्ज पर झंडे के पास शाम की मशालें जलाई जाती हैं।', 'T12.O2'),
    ] },
  { id: 'grainclerk', name: b('Grain-clerk (imagined)', 'अन्न-लिपिक (काल्पनिक)'), role: b('Logs sacks inside the vaulted granary', 'भूमिगत अन्नागार में बोरियाँ दर्ज करता है'), color: '#7e22ce', speed: 6,
    stops: [
      stop(172, 36, 'Morning', 'सुबह', 'Opens the wooden hatch above the vaulted brick granary chamber.', 'अन्नागार के ऊपर का लकड़ी का ढक्कन खोलकर हवा-नमी की जाँच करता है।', 'T12.O2'),
      stop(224, 36, 'Afternoon', 'अपराह्न', 'Carries the written ledger to the citadel courtyard to review stores.', 'बही-खाता लेकर मुख्य गढ़ के आँगन में भंडार की समीक्षा के लिए जाता है।', 'T12.O3'),
    ] },
];

const fortActions = [
  { id: 'monsoon', label: b('Monsoon fills the cisterns', 'मानसून से जल-कुंड भरना'), desc: b('Watch rain fall onto the rock plateau, flow along stone channels and raise the baori water level.', 'देखें कि पहाड़ी पठार पर वर्षा गिरकर नालियों से बावड़ी का जल स्तर कैसे बढ़ाती है।'),
    steps: [
      { caption: b('Before the rains: the cistern holds a low dry-season reserve.', 'वर्षा से पहले: बावड़ी में सूखे मौसम का कम जल बचा है।'), cam: { cx: 145, cy: 38, w: 120 } },
      { show: ['monsoon'], caption: b('Monsoon clouds gather over the plateau. Rain strikes rock and stone pavements rather than soaking straight away.', 'पठार पर मानसूनी बादल छाते हैं। वर्षा सीधे चट्टान और पत्थर की सतह पर गिरती है।'), cam: { cx: 155, cy: 30, w: 180 } },
      { show: ['monsoon', 'cisternfull'], caption: b('Gravity channels guide runoff into the stepped baori, raising the level for the months ahead.', 'ढलान वाली नालियाँ पानी को सीढ़ीदार बावड़ी में पहुँचाकर आगामी महीनों के लिए जल भर देती हैं।'), cam: { cx: 142, cy: 38, w: 82 } },
      { hide: ['monsoon'], show: ['cisternfull'], caption: b('The storm clears. Stored water now waits beneath the plateau surface.', 'वर्षा थम जाती है। अब संचित जल पठार के भीतर सुरक्षित है।'), cam: { cx: 170, cy: 38, w: 240 } },
    ] },
  { id: 'bentgate', label: b('Follow the bent gate approach', 'टेढ़े द्वार का मार्ग देखें'), desc: b('See why attackers climbing the ramp lost momentum at the 90° baffle turn.', 'देखें कि 90° के मोड़ पर हमलावरों का सीधा वेग कैसे टूटता था।'),
    steps: [
      { show: ['charge'], caption: b('Attackers climb the narrow, exposed west slope under the watch of the curved bastion.', 'हमलावर बुर्ज की निगरानी में संकरी, खुली पश्चिमी ढलान चढ़ते हैं।'), cam: { cx: 92, cy: 48, w: 110 } },
      { show: ['charge'], caption: b('At the Hathipol they hit a sharp 90° baffle wall — no straight run-up to batter the gate.', 'हाथीपोल पर उन्हें तीखे 90° मोड़ वाली दीवार रोकती है — सीधे टक्कर मारने की जगह नहीं।'), cam: { cx: 105, cy: 33, w: 46 } },
    ] },
];

const FORT_SCENE = {
  id: 'hillfort', no: '01',
  title: b('An Indian hill fort in section', 'भारतीय पहाड़ी दुर्ग का अनुप्रस्थ-काट'),
  kicker: b('1000–1700 CE · composite schematic of rock-plateau forts', '1000–1700 ई. · पहाड़ी पठार दुर्गों का संयुक्त रेखाचित्र'),
  blurb: b('Slice open a hill fort from the valley river up through its steep rock ramp, bent gateway, stepped rainwater cistern, vaulted granary and citadel arches.', 'घाटी की नदी से खड़ी ढलान, टेढ़े द्वार, सीढ़ीदार वर्षा-जल बावड़ी, भूमिगत अन्नागार और मुख्य गढ़ तक पहाड़ी दुर्ग को काटकर देखें।'),
  note: b('Solid ink marks surviving stone elements; dashed ink marks reconstructed upper walls and roofs. People and exact dimensions are illustrative.', 'ठोस रेखाएँ बची पत्थर संरचनाएँ दिखाती हैं; धराशायी रेखाएँ पुनर्निर्माण। लोग व सटीक माप उदाहरण मात्र हैं।'),
  provenance: 'reconstruction', syllabus: ['T12.O1', 'T12.O2', 'T12.O3'],
  world: { w: 340, h: 85 },
  layers: [
    { id: 'structures', on: true },
    { id: 'water', on: true, toggle: true, label: b('Water catchment & cistern', 'जल-संचयन व बावड़ी') },
    { id: 'recon', on: true, toggle: true, label: b('Reconstructed upper walls', 'पुनर्निर्मित ऊपरी भाग') },
    { id: 'monsoon', on: false }, { id: 'cisternfull', on: false }, { id: 'charge', on: false },
  ],
  svg: hillfortSvg, pins: fortPins, people: fortPeople, actions: fortActions,
  tour: fortPins.map((p) => p.id),
};

// ============================================================ Scene 02 — 16th c. Artisan Town & Persian Wheel (260 m × 65 m)
function town16Svg() {
  const gy = 46;
  let s = DEFS + BG(260, 65, '#e7c6a5', '#8c7248') + R(0, 0, 260, 65, 'url(#cutSkyWarm)');
  s += C(228, 10, 3.8, '#f4bf46', 'stroke="none" opacity=".9"');
  s += CLOUD(44, 11, 1.15, -2) + CLOUD(154, 8, 1.25, -7) + BIRD(112, 16, 1, -4);
  s += R(0, gy, 260, 19, 'url(#cutDeep)') + L(`M0 ${gy}H260`, INK);

  // Underground water table
  s += R(0, 56, 260, 9, 'url(#cutWater)', 'opacity=".55"') + L('M0 56H260', '#2f78a8', 'stroke-dasharray="5 4"');

  const surv = [], rec = [], irr = [];
  // Rotating Persian wheel (rahat) over deep brick-lined well
  surv.push(
    BR(28, gy, 1.2, 12, 'url(#cutBrick)'), BR(36.8, gy, 1.2, 12, 'url(#cutBrick)'),
    R(29.2, 54, 7.6, 4.5, 'url(#cutWater)', ''),
    R(29.2, gy, 7.6, 8, '#3b322a', ''),
    BR(26, gy - 2.6, 1.2, 2.6, 'url(#cutStone)'), BR(38.8, gy - 2.6, 1.2, 2.6, 'url(#cutStone)'),
  );
  // Wheel positioned right above well mouth — continuously rotating!
  irr.push(
    WHEEL(33, gy - 6.8, 5.2, 8, '#8b5a2b', true, 14),
    R(33.5, gy - 1.5, 13, 1.1, '#7fb7d6', SK),
    FLOW(`M34 ${gy - 0.95}H96`, '#e8f6ff', 1.8),
    R(46, gy, 52, 1.6, 'url(#cutField)'),
    // Traditional wheat + post-1500 arrivals (red chilli / potato beds marked by small dots)
    R(48, gy - 2.3, 28, 2.3, 'url(#cutWheat)'),
    ...[0, 1, 2, 3, 4].map((i) => C(80 + i * 2.8, gy - 0.7, 0.42, '#c2410c', 'stroke-width=".5"') + R(79.4 + i * 2.8, gy - 1.7, 1.2, 1, '#4f8a3a', '')),
  );

  // Bullock cart bringing grain/spices toward town
  surv.push(OX(106, gy, 1) + CART(102, gy, 1, POT(-0.6, -1.35, 1.2)));

  // Village Panchayat platform under gently swaying banyan tree
  surv.push(BR(118, gy - 1.8, 24, 1.8, 'url(#cutStone)'), TREE(130, gy - 1.8, 15, '#487a3d', -2));

  // Weaver courtyard + dye kiln with flickering fire & rising smoke
  surv.push(
    BR(149, gy - 6, 28, 6, 'url(#cutMud)'),
    R(151, gy - 4.8, 24, 4.8, '#f5e7cb'),
    // Wooden loom frame
    L(`M155 ${gy}V${gy - 3.6}H161V${gy}`, '#6b4423', 'stroke-width="2"'),
    L(`M156 ${gy - 2.2}H160M156 ${gy - 1.6}H160`, '#c2410c', 'stroke-width="1.2"'),
    // Dye pot & flame
    BR(167, gy - 1.6, 4.6, 1.6, 'url(#cutBrick)'), FLAME(169.3, gy - 0.1, 0.65), POT(169.3, gy - 1.6, 1.2, '#7e22ce'),
  );
  rec.push(BR(148.4, gy - 7.1, 29.2, 1.1, '#8b5a2b', RECON));
  surv.push(SMOKE(169.3, gy - 4.4, 0.9, -1));

  // Sarraf banker's hundi counter
  surv.push(
    BR(184, gy - 6.8, 24, 6.8, 'url(#cutBrick)'),
    R(186, gy - 5.2, 20, 5.2, '#f7ecd3'),
    BR(189, gy - 1.8, 12, 1.8, '#9c6e3b'),
    COINS(192, gy - 1.8, 5, '#e6b422', 0.9),
    R(196, gy - 2.5, 2.8, 0.7, '#fffdf5', SK),
  );
  rec.push(BR(183.4, gy - 7.8, 25.2, 1.0, '#7c4d25', RECON));

  // Synthesis hall (carved lotus pillars + scalloped arch + dome)
  surv.push(
    BR(216, gy - 9.5, 32, 9.5, 'url(#cutStone)'),
    R(218.5, gy - 7.5, 27, 7.5, '#efe2c8'),
    P([[222, gy], [222, gy - 4.8], [227, gy - 6.6], [232, gy - 4.8], [232, gy]], '#dfd0b3'),
    P([[236, gy], [236, gy - 4.8], [241, gy - 6.6], [244.5, gy - 4.8], [244.5, gy]], '#dfd0b3'),
  );
  rec.push(
    P([[221, gy - 9.5], [225, gy - 15], [239, gy - 15], [243, gy - 9.5]], '#e6d3ad', RECON),
    FLAG(232, gy - 15, 5.2, '#7e22ce', 1),
  );

  // Hundi credit-flow arc overlay
  const hundiArc = FLOW(`M197 ${gy - 4.5}Q224 18 258 26`, '#7e22ce', 2.6) + R(196, gy - 7, 4.5, 2.6, '#fffdf5', SK);

  s += G('structures', surv.join('')) + G('irrigation', irr.join('')) + G('recon', rec.join(''));
  s += G('hundi', hundiArc, HID);
  return s;
}

const townPins = [
  { id: 'rahat', n: 1, x: 33, y: 39, zoom: 42, tag: 'evidence', lo: 'T12.O5',
    title: b('The Persian wheel (rahat)', 'रहट (पर्शियन व्हील)'),
    body: b('By attaching pots to an endless loop over a spoked wheel turned by oxen (not drawn here), farmers could lift deeper groundwater continuously into irrigation channels. Textual and visual accounts document its wider spread from the medieval period onward.', 'बैल से चलने वाले पहिए पर घड़ों की माला बाँधकर किसान गहरे कुओं से लगातार सिंचाई के लिए पानी निकाल पाते थे। मध्यकाल में इसके व्यापक उपयोग के लिखित और चित्रात्मक प्रमाण मिलते हैं।'),
    fact: b('Continuous lift → deeper well irrigation', 'निरंतर जल उठाव → गहरी सिंचाई'), src: [SRC.ncertRegion] },
  { id: 'crops', n: 2, x: 84, y: 45, zoom: 42, tag: 'evidence', lo: 'T12.O5',
    title: b('New crops reach Indian farms', 'भारतीय खेतों में नई फसलें'),
    body: b('Alongside longstanding monsoon staples like rice, wheat and millets, crops originally from the Americas — chillies, potatoes, tomatoes and maize — arrived via global sea links in the 16th–17th centuries and slowly reshaped farming and kitchens.', 'धान, गेहूँ और मोटे अनाज के साथ 16वीं–17वीं सदी में समुद्री मार्गों से अमेरिका मूल की मिर्च, आलू, टमाटर और मक्का जैसी फसलें भारत आईं और धीरे-धीरे खेती व रसोई बदली।'),
    fact: b('Continuity + post-1500 arrivals', 'निरंतरता + 1500 ई. के बाद नई फसलें'), src: [SRC.ncertRegion] },
  { id: 'panchayat', n: 3, x: 130, y: 38, zoom: 55, tag: 'inference', lo: 'T12.O5',
    title: b('Village assembly beneath the tree', 'पेड़ के नीचे ग्राम सभा'),
    body: b('Even as empires expanded written revenue surveys (like zabt), everyday disputes and village customs were often settled locally by elders and craft guilds. Participation and fairness varied sharply by caste, gender and wealth.', 'भले ही साम्राज्यों ने ज़ब्त जैसी लिखित राजस्व प्रणालियाँ बढ़ाईं, रोज़मर्रा के स्थानीय विवाद प्रायः ग्राम सभाओं व शिल्पी संघों में सुलझते थे। भागीदारी और निष्पक्षता जाति, लिंग और संपत्ति के अनुसार भिन्न थी।'),
    fact: b('Local continuity beside central taxes', 'केंद्रीय कर के साथ स्थानीय निरंतरता'), src: [SRC.ncertRegion] },
  { id: 'weaver', n: 4, x: 163, y: 43, zoom: 42, tag: 'evidence', lo: 'T12.O3',
    title: b('Artisan looms and natural dyes', 'बुनकर करघा व प्राकृतिक रंग'),
    body: b('Cotton spinning, weaving and indigo/madder dyeing powered thriving workshops connected to coastal ports. Artisan skill was a pillar of both local life and long-distance trade.', 'सूत कातना, बुनाई और प्राकृतिक रंगाई तटीय बंदरगाहों से जुड़े सक्रिय उद्योग थे। कारीगरों का कौशल स्थानीय जीवन और दूर के व्यापार दोनों का आधार था।'),
    fact: b('Indian textiles remained globally prized', 'भारतीय वस्त्र विश्व-प्रसिद्ध बने रहे'), src: [SRC.ncertRegion] },
  { id: 'sarraf', n: 5, x: 196, y: 43, zoom: 40, tag: 'evidence', lo: 'T12.O5',
    title: b('Sarraf banker & paper Hundi', 'सराफ़ व कागज़ी हुंडी'),
    body: b('Instead of hauling heavy bags of silver tanka or rupaiya coins over risky roads, merchants could buy a written credit bill (hundi) from a trusted sarraf banker in one city and redeem it in another.', 'जोखिम भरे रास्तों पर भारी चाँदी के सिक्के ढोने के बजाय व्यापारी एक नगर के सराफ़ से हुंडी (साख-पत्र) खरीदकर दूसरे नगर में भुना सकते थे।'),
    fact: b('Trust network moved value safely', 'विश्वास तंत्र से सुरक्षित भुगतान'), src: [SRC.ncertRegion] },
  { id: 'synth', n: 6, x: 232, y: 36, zoom: 55, tag: 'recon', lo: 'T12.O3',
    title: b('Architectural synthesis hall', 'स्थापत्य संश्लेषण भवन'),
    body: b('Stone masons blended local carving traditions with arches, vaults and domes brought through West and Central Asian exchange — creating distinctive regional styles across India.', 'संगतराशों ने स्थानीय नक्काशी को पश्चिम व मध्य एशियाई मेहराब, गुंबद व तिजोरी तकनीकों से जोड़कर विशिष्ट क्षेत्रीय शैलियाँ गढ़ीं।'),
    fact: b('Craft guilds fused regional motifs', 'शिल्पी संघों ने शैलियों का संगम रचा'), src: [SRC.ncertBhakti] },
  { id: 'well', n: 7, x: 33, y: 55, zoom: 36, tag: 'inference', lo: 'T12.O5',
    title: b('Groundwater beneath the fields', 'खेतों के नीचे भूजल'),
    body: b('A brick-lined shaft reached down below the dry topsoil into the water table. Over-pumping or drought could still drop that level, so tanks and monsoon rain stayed essential.', 'ईंट से बंधा कुआँ सूखी ऊपरी मिट्टी के नीचे भूजल तक पहुँचता था। सूखे या अधिक दोहन से स्तर गिर सकता था, इसलिए तालाब और मानसून अनिवार्य रहे।'),
    fact: b('Wells + tanks worked together', 'कुएँ व तालाब मिलकर चलते थे'), src: [SRC.ncertRegion] },
  { id: 'voices', n: 8, x: 145, y: 30, zoom: 110, tag: 'unknown', lo: 'T12.O4',
    title: b('Whose stories are missing?', 'किनकी कहानियाँ अनुपस्थित हैं?'),
    body: b('Court chronicles and tax registers rarely name individual weavers, labourers or women farmers. Devotional songs and oral traditions help widen the picture, though gaps remain.', 'दरबारी विवरण और कर पंजिकाएँ शायद ही किसी बुनकर, मज़दूर या महिला किसान का नाम लेती हों। भक्ति पद और मौखिक परंपराएँ चित्र को थोड़ा बड़ा करती हैं, पर रिक्तियाँ फिर भी बचती हैं।'),
    fact: b('Records privilege rulers & taxes', 'अभिलेख शासकों व करों को प्राथमिकता देते हैं'), src: [SRC.ncertBhakti] },
];
spreadPins(townPins, 260, [6, 14]);

const townPeople = [
  { id: 'farmer', name: b('Cultivator (imagined)', 'किसान (काल्पनिक)'), role: b('Guides water from rahat to crop beds', 'रहट से खेतों तक पानी पहुँचाती है'), color: '#15803d', speed: 6,
    stops: [
      stop(36, 46, 'Morning', 'सुबह', 'Watches pots tip cool groundwater into the stone trough at the Persian wheel.', 'रहट के घड़ों से कुंड में गिरते ठंडे भूजल की जाँच करती है।', 'T12.O5'),
      stop(82, 46, 'Midday', 'दोपहर', 'Checks moisture in a bed growing newly arrived chilli plants beside wheat.', 'गेहूँ के पास लगी नई मिर्च की क्यारी की नमी देखती है।', 'T12.O5'),
    ] },
  { id: 'sarraf', name: b('Sarraf clerk (imagined)', 'सराफ़ मुनीम (काल्पनिक)'), role: b('Records silver coins and writes a hundi', 'चाँदी के सिक्के गिनता व हुंडी लिखता है'), color: '#7e22ce', speed: 5,
    stops: [
      stop(192, 46, 'Counter', 'बही-खाता', 'Weighs silver coins and enters the deposit in a bound ledger.', 'चाँदी के सिक्के तौलकर बही-खाते में जमा दर्ज करता है।', 'T12.O5'),
      stop(226, 46, 'Courtyard', 'आँगन', 'Meets a travelling trader heading toward Surat or Patna with a folded hundi.', 'सूरत या पटना जा रहे व्यापारी को मुड़ी हुई हुंडी सौंपता है।', 'T12.O5'),
    ] },
  { id: 'weaver', name: b('Weaver (imagined)', 'बुनकर (काल्पनिक)'), role: b('Weaves cotton cloth and dyes yarn', 'सूती कपड़ा बुनता व सूत रंगता है'), color: '#c2410c', speed: 6,
    stops: [
      stop(158, 46, 'Loom', 'करघा', 'Works the shuttle across fine cotton threads.', 'महीन सूती धागों के बीच करघे की फिरकी चलाता है।', 'T12.O3'),
      stop(169, 46, 'Dye vat', 'रंग-भट्टी', 'Dips yarn into the steaming dye pot warmed by a small brick hearth.', 'छोटी ईंट भट्टी पर गर्म रंग-हंडी में सूत डुबोता है।', 'T12.O3'),
    ] },
];

const townActions = [
  { id: 'hundi', label: b('Send a Hundi across regions', 'हुंडी से दूर भुगतान भेजें'), desc: b('See how paper trust replaced carrying heavy silver coins.', 'देखें कि कागज़ी विश्वास ने भारी सिक्के ढोने का जोखिम कैसे कम किया।'),
    steps: [
      { caption: b('A merchant deposits silver coins at the local sarraf counter.', 'व्यापारी स्थानीय सराफ़ के पास चाँदी के सिक्के जमा करता है।'), cam: { cx: 196, cy: 40, w: 62 } },
      { show: ['hundi'], caption: b('A signed paper hundi travels lighter and safer along trade corridors to be redeemed in another city.', 'हस्ताक्षरित हुंडी हल्की व सुरक्षित होकर व्यापार मार्ग से दूसरे नगर पहुँचकर भुनाई जाती है।'), cam: { cx: 215, cy: 33, w: 150 } },
    ] },
  { id: 'rahat', label: b('Follow the Persian wheel water', 'रहट के जल का प्रवाह देखें'), desc: b('Trace groundwater rising into flowing channels and watering crops.', 'भूजल को कुंड से खेतों की नालियों तक बहते देखें।'),
    steps: [
      { caption: b('Deep beneath the dry crust sits the water table tapped by the brick well.', 'सूखी मिट्टी के नीचे भूजल है जिसे ईंट का कुआँ छूता है।'), cam: { cx: 35, cy: 48, w: 58 } },
      { caption: b('The spoked wheel lifts water continuously into the channel feeding both traditional wheat and post-1500 chilli beds.', 'पहिया पानी को लगातार नाली में उठाकर गेहूँ व नई मिर्च की क्यारियों को सींचता है।'), cam: { cx: 66, cy: 42, w: 110 } },
    ] },
];

const TOWN16_SCENE = {
  id: 'town16', no: '02',
  title: b('Artisan town & Persian wheel', 'कारीगर नगर व रहट'),
  kicker: b('1000–1700 CE · continuity and change in one living slice', '1000–1700 ई. · निरंतरता और परिवर्तन का जीवंत काट-चित्र'),
  blurb: b('Watch a rotating Persian wheel lift groundwater into fields, follow a weaver and a sarraf issuing a paper hundi, and spot what endured beside what changed.', 'घूमते रहट से भूजल सिंचाई देखें, बुनकर व सराफ़ के साथ चलें, और पहचानें कि क्या पहले जैसा बना रहा और क्या बदला।'),
  note: b('Schematic composite illustrating documented technologies and practices across 1000–1700 CE. Not a measured map of one single town.', '1000–1700 ई. की प्रलेखित तकनीकों का संयुक्त रेखाचित्र। किसी एक नगर का वास्तविक नाप नहीं।'),
  provenance: 'reconstruction', syllabus: ['T12.O3', 'T12.O4', 'T12.O5'],
  world: { w: 260, h: 65 },
  layers: [
    { id: 'structures', on: true },
    { id: 'irrigation', on: true, toggle: true, label: b('Persian wheel & irrigation', 'रहट व सिंचाई') },
    { id: 'recon', on: true, toggle: true, label: b('Reconstructed roofs & dome', 'पुनर्निर्मित छत व गुंबद') },
    { id: 'hundi', on: false },
  ],
  svg: town16Svg, pins: townPins, people: townPeople, actions: townActions,
  tour: townPins.map((p) => p.id),
};

export const T12_SCENES = [FORT_SCENE, TOWN16_SCENE];

export const T12_CUTAWAY_QUIZ = [
  { id: 'f1', lo: 'T12.O2', stem: b('Why did many Indian hill forts include rock-cut cisterns (baoris) on the summit?', 'अनेक भारतीय पहाड़ी दुर्गों में शिखर पर चट्टानी जल-कुंड (बावड़ी) क्यों बनाए जाते थे?'), correct: 'rain',
    options: [
      o('rain', 'To catch and store monsoon runoff far above valley rivers.', 'घाटी की नदियों से ऊपर मानसूनी वर्षा सहेजने के लिए।'),
      o('look', 'Only as decorative mirrors with no drinking use.', 'केवल सजावट के लिए।', b('On stone summits far from rivers, stored rainwater was vital for daily life and sieges.', 'ऊँचे पठार पर संचित वर्षा-जल दैनिक जीवन व घेराबंदी में अनिवार्य था।')),
    ],
    hint: b('Run the “Monsoon fills the cisterns” set piece.', '“मानसून से जल-कुंड भरना” विशेष दृश्य चलाएँ।'),
    explain: b('Gravity runoff channels turned rocky plateaus into water-harvesting settlements.', 'ढलान नालियाँ पहाड़ी पठार को जल-संचयन स्थल बनाती थीं।') },
  { id: 'f2', lo: 'T12.O5', stem: b('What problem did a sarraf’s paper Hundi solve for long-distance merchants?', 'सराफ़ की कागज़ी हुंडी ने लंबी दूरी के व्यापारियों की कौन-सी समस्या हल की?'), correct: 'safe',
    options: [
      o('safe', 'Moving large value between cities without hauling heavy bags of coins over risky roads.', 'जोखिम भरे रास्तों पर भारी सिक्के ढोए बिना सुरक्षित धन स्थानांतरण।'),
      o('grow', 'Making monsoon rain fall twice a year.', 'साल में दो बार मानसून लाना।', b('Hundi was a financial credit instrument, not an irrigation tool.', 'हुंडी वित्तीय साख-पत्र थी, सिंचाई तकनीक नहीं।')),
    ],
    hint: b('Open Scene 02 and run “Send a Hundi across regions”.', 'दृश्य 02 खोलकर “हुंडी से दूर भुगतान भेजें” चलाएँ।'),
    explain: b('Trusted banking networks reduced transport risk and speeded trade across regions.', 'भरोसेमंद बैंकिंग नेटवर्क ने जोखिम घटाया और व्यापार तेज़ किया।') },
];

i18n.register({
  'T12.tab.cutaway': b('Living cutaway (L2)', 'जीवंत अनुप्रस्थ-काट (L2)'),
  'T12.cut.quiz': b('Check what you learned from the cutaways', 'काट-चित्रों से जो सीखा उसे जाँचें'),
});

export function createT12Cutaway(S, persist) {
  S.cut ??= { scene: 'hillfort', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T12_SCENES, state: S.cut, onChange: persist, loId: 'T12.L2' });
  const quizBox = h('div', { class: 'exit' });
  const qs = T12_CUTAWAY_QUIZ.map((q) => {
    const e = mcq(q, { done: S.cut.done, onDone: () => { persist(); } });
    quizBox.append(h('div', { class: 'exit-q' }, e));
    return e;
  });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Explore a living hill fort and a 16th-century artisan town sliced open. Pan, zoom, toggle reconstructions, follow imagined residents, and run the monsoon & Hundi animations.', 'एक जीवंत पहाड़ी दुर्ग और कारीगर नगर को काटकर देखें। खिसकाएँ, ज़ूम करें, पुनर्निर्माण परत बदलें, लोगों के साथ चलें और मानसून व हुंडी एनीमेशन चलाएँ।'), { tag: 'p', cls: 'lead' }),
    kit.el,
    h('h3', { 'data-k': 'T12.cut.quiz' }, i18n.t('T12.cut.quiz')),
    quizBox);
  return {
    el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); qs.forEach((q) => q.relabel()); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
