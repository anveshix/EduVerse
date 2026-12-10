// T04 Living Cutaways, scenes 02 (Lothal port and sea trade) and 03 (fields, food and the end of the cities). 1 unit = 1 m.
// Provenance: labelled reconstruction. Solid ink = excavated; dashed ink = reconstructed. All people are imagined.
import { DEFS, BG, INK, R, BR, P, L, C, E, G, RECON, FLAME, OX, POT, MAN, TREE, SHEAF, REED, FAR_TOWN, spreadPins } from './cutaway-art.js';
import { HSRC as SRC } from './cutaway-harappa.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const HID = 'style="opacity:0;visibility:hidden"';
const SK = `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`;


// ============================================================ scene 02 — Lothal
const LG = 26, WL = 27.6; // land level and water level
const ship = (x, y, dir = 1, cargo = true) => `<g transform="translate(${x} ${y}) scale(${dir} 1)"><path d="M-9 0q9 3.6 18 0l2.8 -3.8h-23.6z" fill="#8b5a2b" ${SK}/><path d="M-9 -3.8H11.8" stroke="${INK}" stroke-width=".25"/><path d="M0 -3.8V-14" stroke="${INK}" stroke-width=".3"/><path d="M.3 -13.4l7.5 7.4h-7.5z" fill="#efe4c8" ${SK}/>${cargo ? [-6, -4.2, -2.4].map((i) => POT(i, -3.8, 1.5, '#a24d2b')).join('') : ''}</g>`;
function portSvg() {
  let s = DEFS + BG(300, 56) + R(0, 0, 300, 56, 'url(#cutSky)') + C(270, 8, 3.2, '#f4bf46', 'stroke="none" opacity=".9"');
  // sea (west), channel, basin, floors
  s += R(0, WL, 40, 29, 'url(#cutWater)', '') + R(0, 38.5, 40, 18, 'url(#cutDeep)', '') + R(40, 31.6, 214, 24.4, 'url(#cutDeep)', '') + R(254, LG, 46, 30, 'url(#cutDeep)', '');
  s += R(40, WL, 214, 4.1, 'url(#cutWater)', '') + L('M0 27.6H254', '#1f6fb2', 'stroke-width="1.2"') + L('M40 31.6H254', INK);
  // brick-faced basin walls at both ends (the section runs along the basin)
  s += BR(38, 24.6, 2.2, 7.2) + BR(252, 24.6, 2.4, 7.2) + R(254, LG, 46, 0.5, '#c9a56b', '') + L('M254 26H300', INK);
  s += FAR_TOWN(48, 250, LG, 5);
  const surv = [], rec = [];
  // warehouse: brick platform of blocks (documented) and imagined timber superstructure
  for (let i = 0; i < 6; i++) surv.push(BR(257 + i * 3.4, 22.4, 2.6, 3.6));
  rec.push(BR(257, 17.6, 19.4, 4.8, 'url(#cutMud)', RECON), BR(256, 16.8, 21.4, 0.9, '#8b5a2b', RECON));
  // bead factory with kiln
  surv.push(BR(280, 24.6, 14, 1.4, 'url(#cutBrick)'), BR(284, 22.8, 3, 2.4, 'url(#cutBrick)'), R(285, 24, 1, 1.4, '#2b1f18', ''), FLAME(285.5, 26, 0.8));
  rec.push(BR(279, 19, 1, 5.6, 'url(#cutMud)', RECON), BR(293, 19, 1, 5.6, 'url(#cutMud)', RECON), BR(278.5, 18.2, 16.5, 0.8, '#8b5a2b', RECON));
  surv.push(...[0, 1, 2, 3, 4].map((i) => C(289 + i * 0.7, 24.3, 0.2, '#d4562a', 'stroke-width=".6"')));
  // stone anchor on the basin floor (perforated stone), documented at Lothal
  surv.push(`<path d="M99 31.6l1.6 -1.9h2.2l1.6 1.9z" fill="#8d8a85" ${SK}/><circle cx="101.7" cy="30.6" r=".3" fill="#2b1f18"/>`);
  s += G('structures', surv.join('')) + G('recon', rec.join(''));
  s += G('moored', ship(120, WL + 0.4, 1, false));
  s += G('cargo', [0, 1, 2, 3].map((i) => POT(244 + i * 1.5, LG, 1.5, i % 2 ? '#a24d2b' : '#b9552f')).join('') + BR(248.5, 24.6, 3.4, 1.4, 'url(#cutMud)') + [0, 1, 2].map((i) => C(249.5 + i * 0.9, 24.3, 0.3, '#d4562a', 'stroke-width=".6"')).join(''));
  s += G('sluice', `<rect x="251" y="24" width="1.2" height="7.6" fill="#8b5a2b" ${SK}/>`);
  s += G('seaship', ship(14, WL + 0.5, 1, true));
  s += G('sealing', `<rect x="240" y="23.4" width="1.8" height="1.2" fill="#e8d9a8" ${SK}/><rect x="240.4" y="23.8" width="1" height=".5" fill="#6b5b3a"/>`, HID);
  s += G('route', `<path d="M10 20q-6 -3 -10 -5" stroke="#1f6fb2" stroke-width="2" fill="none" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>`, HID);
  // life around the basin: porters, bundles, reeds, trees, fish under the surface, a fishing boat offshore
  s += [244, 246.4, 248.8].map((x, i) => MAN(x, LG, ['#8b5a2b', '#a24d2b', '#556b2f'][i], 0.95, true)).join('') + [0, 1, 2].map((i) => R(252.4 + i * 1.5, LG - 1.1, 1.2, 1.1, '#cdb27c', SK)).join('');
  s += REED(41, WL, 6) + REED(246, WL, 6) + TREE(298, LG, 0.9);
  s += [60, 92, 130, 170, 210].map((x, i) => `<path d="M${x} ${29 + (i % 3) * 0.9}q.9-.5 1.8 0q-.9.5-1.8 0m1.8 0l.7-.5v1z" fill="#6b8ba4" opacity=".7"/>`).join('');
  s += `<g class="cut-bob">${ship(33, WL + 0.5, -1, false).replace('scale(-1 1)', 'scale(-0.45 .45)')}</g>`;
  s += [8, 22, 31].map((x) => `<path d="M${x} ${WL + 0.3}q1.3-.9 2.6 0t2.6 0" stroke="#fff" stroke-opacity=".8" fill="none" stroke-width=".9" vector-effect="non-scaling-stroke"/>`).join('');
  return s;
}
const portPins = [
  { id: 'lothal', n: 1, x: 150, y: 26, zoom: 140, tag: 'evidence', lo: 'T04.C7', title: b('Lothal: a port town in Gujarat', 'लोथल: गुजरात का बंदरगाह-नगर'),
    body: b('Lothal lies near the Gulf of Khambhat. Excavation found a planned settlement with a raised sector, houses, drains, workshops, a large brick basin and a warehouse. Its position let goods from Gujarat’s stone, shell and farms meet traders who came by sea. Dates are approximate: the town was busiest in the Mature Harappan phase.',
      'लोथल खंभात की खाड़ी के पास है। उत्खनन में योजनाबद्ध बस्ती मिली—ऊँचा भाग, घर, नालियाँ, कार्यशालाएँ, बड़ा ईंट का कुंड और गोदाम। इसकी स्थिति से गुजरात के पत्थर, शंख और खेतों का माल समुद्र से आए व्यापारियों से मिल पाता था। तिथियाँ अनुमानित हैं: नगर परिपक्व हड़प्पा चरण में सबसे अधिक सक्रिय था।'),
    fact: b('Port town near the Gulf of Khambhat', 'खंभात की खाड़ी के पास बंदरगाह-नगर'), src: [SRC.ncert] },
  { id: 'basin', n: 2, x: 147, y: 29.5, zoom: 70, tag: 'unknown', lo: 'T04.O5', title: b('The big brick basin: dock or tank?', 'बड़ा ईंट का कुंड: बंदरगाह या जलाशय?'),
    body: b('Evidence: a brick-walled basin about 215 m long and 37 m wide with an inlet channel and an outlet. The excavator called it a dockyard where ships could be repaired and loaded. Some scholars doubt this, noting how far the sea or river may have been and suggesting a water store or irrigation tank. The question is still debated.',
      'प्रमाण: लगभग 215 मी. लंबा और 37 मी. चौड़ा ईंट की दीवारों वाला कुंड, जिसमें प्रवेश-नाली और निकास है। उत्खननकर्ता ने इसे बंदरगाह (डॉकयार्ड) कहा जहाँ जहाज़ों की मरम्मत और लदान होता था। कुछ विद्वान संदेह करते हैं—समुद्र या नदी कितनी दूर थी—और इसे जल-भंडार या सिंचाई-टंकी मानते हैं। प्रश्न अब भी विवादित है।'),
    fact: b('≈215 m × 37 m · function debated', '≈215 मी. × 37 मी. · उपयोग पर बहस'), src: [SRC.ncert] },
  { id: 'boat', n: 3, x: 14, y: 24, zoom: 40, tag: 'inference', lo: 'T04.O5', title: b('Sea-going boats', 'समुद्री नावें'),
    body: b('Evidence: terracotta boat models with a mast and a hole for fitting it, seal pictures of boats, and perforated stone anchors. Inference: such boats could cross coastal waters to the Persian Gulf. No wreck of a Harappan sea-going ship has been found, so the ship here is rebuilt from models and pictures.',
      'प्रमाण: मस्तूल और उसे लगाने के छेद वाले मिट्टी के नाव-नमूने, नावों के मुहर-चित्र और छेददार पत्थर के लंगर। निष्कर्ष: ऐसी नावें तटीय समुद्र से होकर फ़ारस की खाड़ी तक जा सकती थीं। किसी हड़प्पा समुद्री जहाज़ का मलबा नहीं मिला, इसलिए यहाँ का जहाज़ नमूनों और चित्रों से बनाया गया है।'),
    fact: b('Models + anchors, no wreck found', 'नमूने + लंगर, मलबा नहीं मिला'), src: [SRC.ncert] },
  { id: 'anchor', n: 4, x: 101.7, y: 30.4, zoom: 14, tag: 'evidence', lo: 'T04.O5', title: b('A stone anchor', 'पत्थर का लंगर'),
    body: b('Evidence: heavy perforated stones found at Lothal are usually read as boat anchors, with a rope threaded through the hole. They are one of the clues for water-borne trade there, alongside the basin and the boat models.',
      'प्रमाण: लोथल में मिले भारी छेददार पत्थरों को प्रायः नाव का लंगर माना जाता है, जिनके छेद में रस्सी पिरोई जाती थी। बंदरगाह-व्यापार के संकेतों में ये कुंड और नाव-नमूनों के साथ एक सुराग हैं।'),
    fact: b('Perforated stone = likely anchor', 'छेददार पत्थर = संभावित लंगर'), src: [SRC.ncert] },
  { id: 'warehouse', n: 5, x: 266, y: 22.6, zoom: 40, tag: 'inference', lo: 'T04.O5', title: b('The warehouse platform', 'गोदाम का चबूतरा'),
    body: b('Evidence: a raised platform of brick blocks with gaps between them, beside the basin; clay sealings with impressions of the cloth or matting that packed the goods were found nearby. Inference: it was a store for goods waiting to be shipped or distributed. The timber upper part is reconstructed.',
      'प्रमाण: कुंड के पास ईंट के खंडों का ऊँचा चबूतरा, जिनके बीच दरारें हैं; पास में माल लपेटने वाले कपड़े या चटाई की छाप वाली मिट्टी की मुहर-छापें मिलीं। निष्कर्ष: यह भेजे या बाँटे जाने वाले माल का भंडार था। ऊपर का लकड़ी का भाग पुनर्निर्माण है।'),
    fact: b('Clay sealings carry packing marks', 'मिट्टी की छापों पर पैकिंग के निशान'), src: [SRC.ncert] },
  { id: 'sealing', n: 6, x: 241, y: 24, zoom: 16, tag: 'unknown', lo: 'T04.O5', title: b('A sealing on a bundle', 'गठरी पर मुहर-छाप'),
    body: b('A lump of clay pressed with a stamp seal fastened a bundle. If the clay was unbroken, the goods had not been opened. Evidence: the sealings, with seal and cloth marks. Unknown: what the signs on the seal say; nobody can yet read the Indus script.',
      'मुहर से दबी मिट्टी की डली गठरी को बाँधती थी। मिट्टी न टूटी हो तो माल खुला नहीं है। प्रमाण: मुहर और कपड़े के निशान वाली छापें। अज्ञात: मुहर के चिह्नों का अर्थ; सिंधु लिपि अभी कोई पढ़ नहीं सका है।'),
    fact: b('Seal + clay = a mark of ownership or origin', 'मुहर + मिट्टी = स्वामित्व या मूल का चिह्न'), src: [SRC.ncert] },
  { id: 'beads2', n: 7, x: 286, y: 23.4, zoom: 20, tag: 'evidence', lo: 'T04.O5', title: b('The bead factory', 'मनका-कारखाना'),
    body: b('Evidence: a workshop with a furnace and many unfinished and finished beads was found at Lothal. Carnelian, agate, shell and terracotta beads were made for local use and for sale far away. Skilled craftspeople, raw materials from different regions and buyers abroad are all part of the picture.',
      'प्रमाण: लोथल में भट्ठी और अनेक अधूरे व तैयार मनकों वाली कार्यशाला मिली। कार्नेलियन, अगेट, शंख और मिट्टी के मनके स्थानीय उपयोग और दूर बेचने के लिए बनते थे। कुशल शिल्पी, अलग-अलग क्षेत्रों का कच्चा माल और विदेशी ख़रीदार—ये सब चित्र का हिस्सा हैं।'),
    fact: b('Craft + raw material + buyers = trade', 'शिल्प + कच्चा माल + ख़रीदार = व्यापार'), src: [SRC.ncert] },
  { id: 'gulfseal', n: 8, x: 200, y: 22, zoom: 80, tag: 'evidence', lo: 'T04.C7', title: b('Seals that travelled', 'यात्रा करती मुहरें'),
    body: b('Evidence: Indus-type seals and carnelian beads have been found at Ur and other places in Mesopotamia and in the Gulf, and a round Gulf-type seal was found at Lothal. They show contact in both directions. Weights and seals do not tell us the price paid or who the traders were.',
      'प्रमाण: उर तथा मेसोपोटामिया और खाड़ी के अन्य स्थानों में सिंधु-प्रकार की मुहरें और कार्नेलियन मनके मिले हैं, और लोथल में एक गोल खाड़ी-प्रकार की मुहर मिली। ये दोनों ओर के संपर्क को दिखाते हैं। बाट और मुहरें यह नहीं बतातीं कि दाम क्या चुकाया गया या व्यापारी कौन थे।'),
    fact: b('Indus seals at Ur · Gulf seal at Lothal', 'उर में सिंधु मुहरें · लोथल में खाड़ी की मुहर'), src: [SRC.ncert] },
  { id: 'meluhha', n: 9, x: 40, y: 18, zoom: 140, tag: 'inference', lo: 'T04.C7', title: b('“Meluhha” in Mesopotamian records', 'मेसोपोटामिया के अभिलेखों में “मेलुहा”'),
    body: b('Mesopotamian clay tablets name distant lands that supplied goods: Dilmun (usually identified with Bahrain), Magan (Oman) and Meluhha. Most scholars identify Meluhha with the Indus region. The tablets list carnelian, wood, ivory and other goods. This is a link between written Mesopotamian history and the Harappans, who left no readable writing of their own.',
      'मेसोपोटामिया की मिट्टी की पट्टिकाओं में माल देने वाले दूर के देशों के नाम हैं: दिलमुन (प्रायः बहरीन), मगन (ओमान) और मेलुहा। अधिकांश विद्वान मेलुहा को सिंधु क्षेत्र से जोड़ते हैं। पट्टिकाओं में कार्नेलियन, लकड़ी, हाथीदाँत आदि माल गिनाए गए हैं। यह लिखित मेसोपोटामिया इतिहास और हड़प्पावासियों के बीच कड़ी है, जिन्होंने अपना कोई पढ़ने योग्य लेख नहीं छोड़ा।'),
    fact: b('Meluhha = (most likely) the Indus region', 'मेलुहा = (संभवतः) सिंधु क्षेत्र'), src: [SRC.ncert] },
  { id: 'exchange', n: 10, x: 230, y: 24, zoom: 50, tag: 'inference', lo: 'T04.O5', title: b('What went out, what came in', 'क्या गया, क्या आया'),
    body: b('Likely exports: carnelian and other beads, shell, ivory goods, cotton cloth and timber. Likely imports: copper (from Oman and Rajasthan), tin, lapis lazuli (from Afghanistan, where the Harappan outpost of Shortughai stood near the mines), silver and gold. Cloth and wood rot, so much trade leaves no trace; this list mixes finds with sensible inference.',
      'संभावित निर्यात: कार्नेलियन व अन्य मनके, शंख, हाथीदाँत की वस्तुएँ, सूती कपड़ा और लकड़ी। संभावित आयात: ताँबा (ओमान और राजस्थान से), रांगा, लाजवर्द (अफ़गानिस्तान से, जहाँ खानों के पास शोर्तुघाई की हड़प्पा बस्ती थी), चाँदी और सोना। कपड़ा और लकड़ी सड़ जाते हैं, इसलिए बहुत-सा व्यापार कोई चिह्न नहीं छोड़ता; यह सूची खोजों और उचित अनुमान का मिश्रण है।'),
    fact: b('Finds + inference: cloth and wood leave no trace', 'खोज + अनुमान: कपड़ा और लकड़ी कोई चिह्न नहीं छोड़ते'), src: [SRC.ncert] },
];
spreadPins(portPins, 300);
const portPeople = [
  { id: 'sailor', name: b('Sailor (imagined)', 'नाविक (काल्पनिक)'), role: b('Crew of a coastal trading boat', 'तटीय व्यापारिक नाव का चालक'), color: '#1f6fb2', speed: 8,
    stops: [
      stop(247, LG, 'Loading', 'लदान', 'Pots, beads and bundles with clay sealings are carried to the boat.', 'बर्तन, मनके और मिट्टी-छाप वाली गठरियाँ नाव तक ले जाई जाती हैं।', 'T04.O5'),
      stop(120, WL + 0.2, 'In the basin', 'कुंड में', 'The boat waits in the basin. Whether it was a dock or a tank is still debated.', 'नाव कुंड में खड़ी है। यह बंदरगाह था या जलाशय—इस पर बहस जारी है।', 'T04.O5'),
      stop(20, WL, 'To sea', 'समुद्र की ओर', 'Beyond the channel the open water leads, in the evidence, to Magan, Dilmun and Meluhha’s partners in Mesopotamia.', 'नाली के आगे खुला जल है, जो प्रमाणों के अनुसार मगन, दिलमुन और मेसोपोटामिया तक जाता है।', 'T04.C7'),
    ] },
  { id: 'clerk', name: b('Tally-keeper (imagined)', 'हिसाब-रक्षक (काल्पनिक)'), role: b('A warehouse worker who checks bundles', 'गोदाम में गठरियाँ जाँचने वाला कर्मचारी'), color: '#7b3fa0', speed: 5,
    stops: [
      stop(256, LG, 'Morning', 'सुबह', 'Bundles arrive wrapped in cloth and tied with cord.', 'गठरियाँ कपड़े में लिपटी और रस्सी से बँधी आती हैं।', 'T04.O5'),
      stop(241, LG, 'Noon', 'दोपहर', 'A seal presses into wet clay to mark the bundle. The impression survives; the meaning of the signs is unknown.', 'गीली मिट्टी पर मुहर दबाकर गठरी पर निशान लगता है। छाप बची है; चिह्नों का अर्थ अज्ञात है।', 'T04.O5'),
      stop(262, LG - 3.6, 'Evening', 'शाम', 'The sealed bundle goes onto the platform to wait for the next boat.', 'मुहर लगी गठरी अगली नाव की प्रतीक्षा में चबूतरे पर रखी जाती है।', 'T04.O5'),
    ] },
  { id: 'beadworker', name: b('Bead-worker (imagined)', 'मनका-कर्मी (काल्पनिक)'), role: b('A craftsperson at the factory furnace', 'कारखाने की भट्ठी पर शिल्पी'), color: '#c4421f', speed: 4,
    stops: [
      stop(283, LG, 'Early', 'सुबह', 'Stone from the hills and shell from the coast reach the workshop.', 'पहाड़ी पत्थर और तट का शंख कार्यशाला में पहुँचते हैं।', 'T04.O5'),
      stop(289, LG, 'Midday', 'दोपहर', 'Beads are heated and finished; unfinished ones show each stage of the process.', 'मनके गर्म कर तैयार होते हैं; अधूरे मनके प्रक्रिया का हर चरण दिखाते हैं।', 'T04.O5'),
    ] },
];
const portActions = [
  { id: 'voyage', label: b('A cargo goes overseas', 'माल विदेश जाता है'), desc: b('Seal, load, sail: the steps of a Harappan sea trade, with their evidence.', 'मुहर लगाओ, लादो, चलो: हड़प्पा समुद्री व्यापार के चरण और उनके प्रमाण।'),
    steps: [
      { caption: b('Goods wait on the quay: beads, pots and bales. Everything here is a mix of finds and reconstruction.', 'घाट पर माल प्रतीक्षा में है: मनके, बर्तन और गठरियाँ। यहाँ सब कुछ खोजों और पुनर्निर्माण का मिश्रण है।'), show: ['cargo'], cam: { cx: 250, cy: 24, w: 60 } },
      { show: ['sealing'], caption: b('A clay sealing marks a bundle. Sealings like this are excavated; their signs are unread.', 'मिट्टी की छाप गठरी को चिह्नित करती है। ऐसी छापें खुदाई में मिली हैं; उनके चिह्न अपठित हैं।'), cam: { cx: 242, cy: 24, w: 20 } },
      { hide: ['cargo'], caption: b('The boat is loaded in the basin. The basin’s purpose is debated.', 'नाव कुंड में लादी जाती है। कुंड के उपयोग पर बहस है।'), cam: { cx: 140, cy: 26, w: 140 } },
      { move: { seaship: [-10, 0] }, show: ['route'], caption: b('Out through the channel to sea. A coastal route to the Gulf is likely; no log or map survives.', 'नाली से होकर समुद्र की ओर। खाड़ी तक तटीय मार्ग संभव है; कोई लेखा या नक़्शा नहीं बचा।'), cam: { cx: 40, cy: 22, w: 120 } },
      { caption: b('Mesopotamian records mention Meluhha, most likely the Indus region. Carnelian beads and Indus seals found at Ur are the matching evidence from the other end.', 'मेसोपोटामिया के अभिलेख मेलुहा (संभवतः सिंधु क्षेत्र) का उल्लेख करते हैं। उर में मिले कार्नेलियन मनके और सिंधु मुहरें दूसरे छोर के संगत प्रमाण हैं।'), cam: { cx: 150, cy: 26, w: 300 } },
    ] },
];
export const PORT_SCENE = {
  id: 'port', no: '02',
  title: b('Lothal: port and sea trade', 'लोथल: बंदरगाह और समुद्री व्यापार'),
  kicker: b('Mature Harappan phase · Gujarat · about 2400–1900 BCE (approximate)', 'परिपक्व हड़प्पा चरण · गुजरात · लगभग 2400–1900 ई.पू. (अनुमानित)'),
  blurb: b('A 300-metre section along the great brick basin: sea, channel, boats, warehouse and bead factory. Follow a cargo from workshop to ship, and see how the evidence links the Indus to Mesopotamia.', 'विशाल ईंट-कुंड के साथ 300 मीटर की काट: समुद्र, नाली, नावें, गोदाम और मनका-कारखाना। माल का कार्यशाला से जहाज़ तक सफ़र देखें और जानें कि प्रमाण सिंधु को मेसोपोटामिया से कैसे जोड़ते हैं।'),
  note: b('Labelled reconstruction of one site. The basin’s function is debated; dashed ink is reconstruction; people are imagined.', 'एक स्थल का नामांकित पुनर्निर्माण। कुंड के उपयोग पर बहस है; धराशायी रेखाएँ पुनर्निर्माण हैं; लोग काल्पनिक हैं।'),
  provenance: 'reconstruction', syllabus: ['T04.C7', 'T04.O5'], world: { w: 300, h: 56 },
  layers: [{ id: 'structures', on: true }, { id: 'recon', on: true, toggle: true, label: b('Reconstructed parts', 'पुनर्निर्मित भाग') }, { id: 'moored', on: true }, { id: 'seaship', on: true }, { id: 'sluice', on: true, toggle: true, label: b('Gate and channel', 'द्वार और नाली') },
    { id: 'cargo', on: false }, { id: 'sealing', on: false }, { id: 'route', on: false }],
  fx: { hillsY: 26 }, svg: portSvg, pins: portPins, people: portPeople, actions: portActions, tour: portPins.map((p) => p.id),
};

// ============================================================ scene 03 — fields, food, decline
const FG = 36;
const crop = (x, w, pattern) => R(x, FG - 2.4, w, 2.4, `url(#${pattern})`, 'opacity=".9"');
function fieldSvg() {
  let s = DEFS + BG(320, 60) + R(0, 0, 320, 60, 'url(#cutSky)') + C(40, 9, 3.4, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, FG, 320, 24, 'url(#cutDeep)', '') + R(0, FG, 320, 0.4, '#c9a56b', '') + L('M0 36H320', INK) + L('M0 50H320', '#2f78a8', 'stroke-dasharray="5 4"');
  s += P([[0, FG], [4, 40], [24, 40], [28, FG]], 'url(#cutWater)', '');
  s += FAR_TOWN(16, 150, FG, 9) + FAR_TOWN(236, 306, FG, 4);
  s += R(28, FG, 112, 1.3, 'url(#cutField)', '') + G('crops', crop(30, 50, 'cutWheat') + crop(82, 56, 'cutWheat'), HID);
  s += G('sprout', R(30, FG - 0.9, 108, 0.9, '#8fbf5a', 'opacity=".75"'), HID);
  s += OX(56, FG, 1) + OX(58.9, FG, 1) + `<path d="M60.4 ${FG - 1.2}l4.6 1.2" stroke="${INK}" stroke-width=".18"/><path d="M65 ${FG - 1.2}v1.2" stroke="${INK}" stroke-width=".3"/>`;
  s += [0, 1, 2].map((i) => OX(100 + i * 2.6, FG, 1, '#6d6459')).join('');
  s += `<g transform="translate(120 ${FG}) scale(-1 1)">${OX(0, 0, 1, '#d9cfbd')}</g>`;
  // village: store-house, threshing/pounding platforms, kitchen house (cutaway)
  const surv = [], rec = [], props = [];
  for (let i = 0; i < 3; i++) { surv.push(BR(150 + i * 5.6, 33.2, 4.6, 2.8)); }
  rec.push(BR(150, 29.4, 15.8, 3.8, 'url(#cutMud)', RECON), BR(149, 28.6, 17.8, 0.9, '#8b5a2b', RECON));
  surv.push(E(184, 35.8, 3.2, .35, '#b5603a'), E(190, 35.8, 2.6, .3, '#b5603a'));
  props.push(`<path d="M182 35.4l3.2 -1.4M184.6 35.4l1 -2" stroke="${INK}" stroke-width=".3"/>`, POT(181, FG, 1.2), POT(192.4, FG, 1.2, '#a24d2b'));
  const hx = 200; // kitchen house: courtyard with oven, quern and jars
  surv.push(BR(hx, FG, 24, 1.3), BR(hx, 33.8, 0.8, 2.2), BR(hx + 23.2, 33.8, 0.8, 2.2));
  rec.push(BR(hx, 31, 0.8, 2.8, 'url(#cutMud)', RECON), BR(hx + 23.2, 31, 0.8, 2.8, 'url(#cutMud)', RECON), R(hx + .8, 31.4, 7, 4.6, '#f1e0b8', ''), BR(hx - .4, 30.6, 8.6, .6, '#8b5a2b', RECON));
  props.push(E(hx + 12, 35.2, 1.1, 1.1, '#c98a55'), R(hx + 11.6, 34.8, .8, .4, '#2b1f18', ''), FLAME(hx + 12, 35.6, .7), E(hx + 16.4, 35.8, 1.1, .25, '#9a9288'), `<path d="M${hx + 15.6} 35.6l1.6 -.8" stroke="${INK}" stroke-width=".35"/>`, POT(hx + 4, FG, 1.7), POT(hx + 5.6, FG, 1.5, '#a24d2b'), POT(hx + 7, FG, 1.2, '#9c4a2a'), POT(hx + 19.5, FG, 1.4), POT(hx + 21, FG, 1.2, '#a24d2b'));
  // fish rack and fish
  props.push(`<path d="M232 ${FG}V32.6M238 ${FG}V32.6M231 32.6H239" stroke="${INK}" stroke-width=".25"/>`, ...[0, 1, 2].map((i) => `<ellipse cx="${233 + i * 1.8}" cy="33.6" rx=".7" ry=".25" fill="#9fb3c0" stroke="${INK}" stroke-width=".05"/>`));
  s += G('structures', surv.join('')) + G('props', props.join('')) + G('recon', rec.join(''));
  // river bed that changes: water then dry
  s += G('water2', P([[250, FG], [254, 41], [288, 41], [292, FG]], 'url(#cutWater)', ''));
  s += G('dryfield', R(292, FG, 28, 1.3, 'url(#cutField)', ''), HID);
  s += G('cracks', `<path d="M255 41l3 -2M262 41l-2 -2.2M270 41l3 -1.7M278 41l-2 -2" stroke="#7a5a30" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/>`, HID);
  s += G('leave', `<path d="M300 33H316" stroke="#7b3fa0" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/><path d="M316 33l-3.6 -2v4z" fill="#7b3fa0"/>`, HID);
  s += G('drydead', `<path d="M296 ${FG}l1 -1.6M300 ${FG}l.4 -1.3M304 ${FG}l.9 -1.5" stroke="#8a6a3d" stroke-width="1" vector-effect="non-scaling-stroke"/>`, HID);
  // furrows, the farmer behind the plough, a sower, sheaves, trees and crows
  s += Array.from({ length: 14 }, (_, i) => L(`M${30 + i * 7.9} ${FG + 0.35}h5.2`, '#5d4527', 'stroke-width=".9"')).join('') + MAN(67.6, FG, '#8b5a2b', 0.95) + MAN(96, FG, '#a24d2b', 0.95) + [0, 1, 2, 3].map((i) => C(97.4 + i * 0.7, FG - 1.6 + (i % 2) * 0.5, 0.1, '#d9b24a', 'stroke="none"')).join('');
  s += [0, 1, 2, 3, 4].map((i) => SHEAF(128 + i * 2.4, FG, 0.9)).join('') + TREE(146, FG, 1) + TREE(244, FG, 1.1) + TREE(312, FG, 0.9);
  s += [74, 104, 118].map((x) => `<g class="cut-bob"><ellipse cx="${x}" cy="${FG - 0.5}" rx=".5" ry=".3" fill="#1c1c1c"/><path d="M${x + .4} ${FG - .6}l.5-.1" stroke="#1c1c1c" stroke-width=".25"/></g>`).join('');
  return s;
}
const fieldPins = [
  { id: 'roots', n: 1, x: 60, y: 34, zoom: 90, tag: 'evidence', lo: 'T04.O3', title: b('Farming came first', 'खेती पहले आई'),
    body: b('Cities did not appear from nothing. At Mehrgarh (in present-day Balochistan, Pakistan) people were growing wheat and barley and keeping cattle, sheep and goats several thousand years before the Mature Harappan cities. Settled farming gave a food surplus that could feed craftspeople, builders and traders who did not farm.',
      'शहर अचानक नहीं उभरे। मेहरगढ़ (वर्तमान बलूचिस्तान, पाकिस्तान) में परिपक्व हड़प्पा नगरों से कई हज़ार वर्ष पहले लोग गेहूँ और जौ उगा रहे थे और गाय-बैल, भेड़ व बकरियाँ पाल रहे थे। स्थायी खेती से अतिरिक्त अन्न मिला, जो ऐसे शिल्पियों, निर्माताओं और व्यापारियों का पेट भर सकता था जो खेती नहीं करते थे।'),
    fact: b('Surplus food → people free for crafts and trade', 'अतिरिक्त अन्न → शिल्प और व्यापार के लिए खाली लोग'), src: [SRC.ncert] },
  { id: 'crops', n: 2, x: 90, y: 34.5, zoom: 40, tag: 'evidence', lo: 'T04.O6', title: b('What grew in the fields', 'खेतों में क्या उगता था'),
    body: b('Evidence: charred grains and seeds from Harappan sites show wheat and barley, peas, lentil, chickpea, sesame and mustard, dates and melon; rice at some sites; and cotton, grown for fibre, not food. Archaeobotanists find these by washing earth in water so that burnt seeds float.',
      'प्रमाण: हड़प्पा स्थलों से मिले जले दाने और बीज गेहूँ, जौ, मटर, मसूर, चना, तिल और सरसों, खजूर और खरबूज़ा दिखाते हैं; कुछ स्थलों पर चावल भी; और कपास, जो रेशे के लिए उगती थी, भोजन के लिए नहीं। पुरावनस्पतिशास्त्री मिट्टी को पानी में धोकर ये खोजते हैं, जिससे जले बीज तैरकर ऊपर आ जाते हैं।'),
    fact: b('Wheat, barley, pulses, sesame; cotton for cloth', 'गेहूँ, जौ, दालें, तिल; कपड़े के लिए कपास'), src: [SRC.ncert] },
  { id: 'plough', n: 3, x: 62, y: 35, zoom: 24, tag: 'evidence', lo: 'T04.O3', title: b('Plough and bullocks', 'हल और बैल'),
    body: b('Evidence: at Kalibangan in Rajasthan archaeologists uncovered a ploughed field with two sets of furrows crossing each other, from the phase before the cities. Clay toy ploughs have been found at sites including Banawali and in the Cholistan region. Inference: oxen pulled the plough, as the many bull figures also suggest.',
      'प्रमाण: राजस्थान के कालीबंगन में नगर-काल से पहले की अवस्था का एक जुता खेत मिला, जिसमें दो दिशाओं की कुंडें एक-दूसरे को काटती हैं। बनावली और चोलिस्तान जैसे क्षेत्रों में मिट्टी के खिलौना-हल मिले हैं। निष्कर्ष: बैल हल खींचते थे, जैसा बैल की अनेक मूर्तियाँ भी संकेत देती हैं।'),
    fact: b('Ploughed field at Kalibangan', 'कालीबंगन का जुता खेत'), src: [SRC.ncert] },
  { id: 'water', n: 4, x: 14, y: 38, zoom: 50, tag: 'inference', lo: 'T04.O3', title: b('River, flood and season', 'नदी, बाढ़ और मौसम'),
    body: b('Farmers depended on the monsoon and on floods that watered and enriched the plain. Many scholars suggest crops such as wheat and barley were sown after the floodwater drew back. Wells helped, but secure traces of long canal irrigation in Harappan cities are not documented. This is an inference from the crops and the climate.',
      'किसान मानसून और उन बाढ़ों पर निर्भर थे जो मैदान को सींचती और उपजाऊ बनाती थीं। अनेक विद्वान मानते हैं कि गेहूँ-जौ जैसी फ़सलें बाढ़ का पानी उतरने के बाद बोई जाती थीं। कुओं से मदद मिलती थी, पर हड़प्पा नगरों में लंबी नहर-सिंचाई के पक्के चिह्न प्रलेखित नहीं हैं। यह फ़सलों और जलवायु से निकाला गया निष्कर्ष है।'),
    fact: b('Inference: sow after the flood', 'निष्कर्ष: बाढ़ के बाद बुवाई'), src: [SRC.ncert] },
  { id: 'animals', n: 5, x: 110, y: 34.5, zoom: 30, tag: 'evidence', lo: 'T04.O3', title: b('Animals kept and animals hunted', 'पाले गए और शिकार किए गए पशु'),
    body: b('Evidence: bones and clay models show humped cattle (zebu), buffalo, sheep and goats; seals show the humped bull. Bones of wild animals such as deer and boar, and of fish and birds, show that people also hunted and fished. Cattle gave milk, hauled carts and ploughs, and sometimes meat.',
      'प्रमाण: हड्डियाँ और मिट्टी के नमूने कूबड़वाले गोवंश (ज़ेबू), भैंस, भेड़ और बकरियाँ दिखाते हैं; मुहरों पर कूबड़वाला बैल मिलता है। हिरण और जंगली सूअर जैसे जंगली पशुओं तथा मछली व पक्षियों की हड्डियाँ बताती हैं कि लोग शिकार और मछली-पकड़ भी करते थे। गोवंश दूध देता, गाड़ी और हल खींचता और कभी-कभी मांस भी देता था।'),
    fact: b('Cattle, buffalo, sheep, goat · plus wild game and fish', 'गाय-बैल, भैंस, भेड़, बकरी · साथ में जंगली शिकार और मछली'), src: [SRC.ncert] },
  { id: 'store', n: 6, x: 157, y: 31, zoom: 40, tag: 'inference', lo: 'T04.O3', title: b('Storing and pounding grain', 'अनाज का भंडारण और कुटाई'),
    body: b('Evidence: at Harappa, rows of circular brick platforms with grain traces have been interpreted as working floors where grain was pounded or threshed, and storage jars and store-rooms occur in many houses. Inference: surplus was kept for the year and for those who did not farm. The wooden upper part is reconstruction.',
      'प्रमाण: हड़प्पा में गोल ईंट-चबूतरों की पंक्तियाँ, जिन पर अनाज के निशान मिले, कार्य-तल माने गए हैं जहाँ अनाज कूटा या दाँया जाता था; अनेक घरों में भंडारण-घड़े और कोठरियाँ भी मिलती हैं। निष्कर्ष: अतिरिक्त अन्न साल भर और बिना खेती करने वालों के लिए रखा जाता था। लकड़ी का ऊपरी भाग पुनर्निर्माण है।'),
    fact: b('Pounding floors at Harappa · storage jars', 'हड़प्पा के कुटाई-तल · भंडारण-घड़े'), src: [SRC.ncert, SRC.granary] },
  { id: 'kitchen', n: 7, x: 212, y: 34.5, zoom: 30, tag: 'evidence', lo: 'T04.O6', title: b('A Harappan kitchen', 'एक हड़प्पा रसोई'),
    body: b('Evidence: grinding stones and rollers for making flour, clay ovens with baked floors, hearths and cooking pots were found in many houses. Inference: wheat or barley flour was made into flat bread baked in a clay oven, as in much of South Asia today, and pulses and vegetables were cooked in pots. We cannot know recipes or who cooked.',
      'प्रमाण: आटा बनाने के लिए चक्की के पत्थर और बेलन, पकी तली वाले मिट्टी के तंदूर, चूल्हे और रसोई के बर्तन अनेक घरों में मिले। निष्कर्ष: गेहूँ या जौ के आटे की चपटी रोटी मिट्टी के तंदूर में सेंकी जाती होगी, जैसा आज भी दक्षिण एशिया में बहुत जगह होता है, और दालें-सब्ज़ियाँ बर्तनों में पकती थीं। व्यंजन-विधियाँ या खाना पकाने वाला कौन था, यह हम नहीं जान सकते।'),
    fact: b('Quern + clay oven + pots', 'चक्की + मिट्टी का तंदूर + बर्तन'), src: [SRC.ncert] },
  { id: 'fish', n: 8, x: 235, y: 33.6, zoom: 30, tag: 'evidence', lo: 'T04.O6', title: b('Fish and other foods', 'मछली और अन्य भोजन'),
    body: b('Evidence: fish bones, copper fish-hooks and net sinkers show that fish were caught from rivers and the sea, and fish may have been dried for carrying inland. Shells, dates, melons and wild plants were also eaten. Together with meat bones and plant remains, this shows a varied diet.',
      'प्रमाण: मछली की हड्डियाँ, ताँबे के काँटे और जाल के बाट बताते हैं कि नदियों और समुद्र से मछली पकड़ी जाती थी, और संभवतः सुखाकर भीतर ले जाई जाती थी। सीपियाँ, खजूर, खरबूज़े और जंगली पौधे भी खाए जाते थे। मांस की हड्डियों और पौधों के अवशेषों के साथ यह विविध भोजन दिखाता है।'),
    fact: b('Fish-hooks and net-weights found', 'काँटे और जाल-बाट मिले'), src: [SRC.ncert] },
  { id: 'diet', n: 9, x: 150, y: 24, zoom: 320, tag: 'inference', lo: 'T04.O6', title: b('There was no single Harappan diet', 'एक ही हड़प्पा आहार नहीं था'),
    body: b('Food habits varied by place and by household: wheat and barley in the north-west, rice and millets at some sites in Gujarat and further east, fish near the coast, herding where grazing was good. Meat bones are found alongside grain at many sites, and we cannot tell what any one family ate or believed about food. Diversity, not a single menu, is the lesson.',
      'भोजन की आदतें स्थान और घर के अनुसार बदलती थीं: उत्तर-पश्चिम में गेहूँ-जौ, गुजरात और पूर्व के कुछ स्थलों पर चावल और बाजरा-जैसे मोटे अनाज, तट के पास मछली, और जहाँ चारा अच्छा था वहाँ पशुपालन। अनेक स्थलों पर अनाज के साथ मांस की हड्डियाँ भी मिलती हैं, और किसी एक परिवार ने क्या खाया या भोजन के बारे में क्या माना, यह हम नहीं बता सकते। सीख है विविधता, कोई एक थाली नहीं।'),
    fact: b('Diversity of food habits', 'भोजन-आदतों की विविधता'), src: [SRC.ncert] },
  { id: 'cotton', n: 10, x: 70, y: 33, zoom: 30, tag: 'evidence', lo: 'T04.O5', title: b('Cotton and cloth', 'कपास और कपड़ा'),
    body: b('Evidence: spindle whorls for spinning thread are common, and traces of cotton cloth survived on a silver vessel at Mohenjo-daro. Statues and figurines show shawls and ornaments. Cloth rots quickly, so most clothing has vanished; trade in cotton is an inference.',
      'प्रमाण: सूत कातने के तकले आम हैं, और मोहनजोदड़ो में चाँदी के एक पात्र पर सूती कपड़े के अंश बचे मिले। मूर्तियों और आकृतियों में शॉल और गहने दिखते हैं। कपड़ा जल्दी सड़ता है, इसलिए अधिकांश वस्त्र लुप्त हैं; कपास का व्यापार एक निष्कर्ष है।'),
    fact: b('Spindle whorls + cloth traces', 'तकले + कपड़े के अंश'), src: [SRC.ncert] },
  { id: 'decline', n: 11, x: 272, y: 38, zoom: 80, tag: 'unknown', lo: 'T04.O4', title: b('Why did the cities fade?', 'नगर क्यों क्षीण हुए?'),
    body: b('After about 1900 BCE many cities were slowly abandoned and people moved to smaller settlements, often towards the east and south. Suggested reasons: rivers shifting or drying (especially the Ghaggar-Hakra), floods, a weaker monsoon, and changes in trade. Evidence does not support an invasion that destroyed the cities. The causes are debated and probably varied from place to place.',
      'लगभग 1900 ई.पू. के बाद अनेक नगर धीरे-धीरे छोड़े गए और लोग छोटी बस्तियों में, प्रायः पूर्व और दक्षिण की ओर, चले गए। सुझाए गए कारण: नदियों का मार्ग बदलना या सूखना (विशेषकर घग्गर-हकरा), बाढ़, कमज़ोर मानसून और व्यापार में बदलाव। प्रमाण किसी आक्रमण द्वारा नगरों के विनाश का समर्थन नहीं करते। कारणों पर बहस है और वे स्थान-स्थान पर अलग रहे होंगे।'),
    fact: b('Causes debated · no proof of a violent end', 'कारणों पर बहस · हिंसक अंत का प्रमाण नहीं'), src: [SRC.ncert, SRC.unesco] },
];
spreadPins(fieldPins, 320, [6, 15]);
const fieldPeople = [
  { id: 'farmer', name: b('Farmer (imagined)', 'किसान (काल्पनिक)'), role: b('A plough farmer on the flood plain', 'बाढ़-मैदान का हलवाहा'), color: '#8a5a00', speed: 4,
    stops: [
      stop(52, FG, 'After the flood', 'बाढ़ के बाद', 'The water has drawn back and left damp, rich soil. The bullocks are yoked to the plough.', 'पानी उतर गया है और नम, उपजाऊ मिट्टी छोड़ गया है। बैल हल में जुते हैं।', 'T04.O3'),
      stop(75, FG, 'Sowing', 'बुवाई', 'Wheat and barley seed goes into the furrows. These crops are documented in burnt grain.', 'गेहूँ और जौ के बीज कुंडों में डाले जाते हैं। ये फ़सलें जले अनाज से प्रलेखित हैं।', 'T04.O6'),
      stop(130, FG, 'Harvest', 'कटाई', 'The crop is cut and carried to the village for pounding and storage.', 'फ़सल काटकर कुटाई और भंडारण के लिए गाँव ले जाई जाती है।', 'T04.O3'),
    ] },
  { id: 'cook', name: b('Cook (imagined)', 'रसोइया (काल्पनिक)'), role: b('Someone preparing a family meal', 'परिवार का भोजन तैयार करता व्यक्ति'), color: '#c4421f', speed: 3,
    stops: [
      stop(216.5, FG, 'Morning', 'सुबह', 'Grain is ground on a stone quern. Grinding stones are among the commonest finds.', 'अनाज चक्की के पत्थर पर पीसा जाता है। चक्की के पत्थर सबसे आम खोजों में हैं।', 'T04.O6'),
      stop(212, FG, 'Midday', 'दोपहर', 'Dough is shaped and baked in a clay oven. This is an inference from the ovens and grain; we do not know the recipes.', 'आटा गूँधकर मिट्टी के तंदूर में सेंका जाता है। यह तंदूर और अनाज से निकला निष्कर्ष है; व्यंजन-विधियाँ अज्ञात हैं।', 'T04.O6'),
      stop(205.5, FG, 'Evening', 'शाम', 'Jars store flour, pulses and water for tomorrow.', 'घड़ों में आटा, दालें और पानी कल के लिए रखा जाता है।', 'T04.O6'),
    ] },
  { id: 'herder', name: b('Herder (imagined)', 'चरवाहा (काल्पनिक)'), role: b('Keeper of cattle and goats', 'गाय-बैल और बकरियों का रखवाला'), color: '#2e8b57', speed: 3,
    stops: [
      stop(104, FG, 'Dawn', 'भोर', 'Cattle, buffalo, sheep and goats are driven out to graze.', 'गाय-बैल, भैंस, भेड़ और बकरियाँ चराई के लिए ले जाई जाती हैं।', 'T04.O3'),
      stop(125, FG, 'Noon', 'दोपहर', 'The herd rests near the river. Animal bones in the settlements record what was kept and eaten.', 'झुंड नदी के पास आराम करता है। बस्तियों की पशु-हड्डियाँ बताती हैं कि क्या पाला और खाया जाता था।', 'T04.O3'),
    ] },
  { id: 'fisher', name: b('Fisher (imagined)', 'मछुआरा (काल्पनिक)'), role: b('Someone drying fish for the market', 'बाज़ार के लिए मछली सुखाता व्यक्ति'), color: '#1f6fb2', speed: 3,
    stops: [
      stop(20, FG, 'Early', 'सुबह', 'Fish are caught with hooks and nets. Copper hooks and net weights have been found.', 'मछलियाँ काँटे और जाल से पकड़ी जाती हैं। ताँबे के काँटे और जाल के बाट मिले हैं।', 'T04.O6'),
      stop(235, FG, 'Afternoon', 'अपराह्न', 'Some fish are hung to dry so that they keep and can travel.', 'कुछ मछलियाँ सुखाने के लिए टाँगी जाती हैं ताकि सुरक्षित रहें और दूर तक जा सकें।', 'T04.O6'),
    ] },
];
const fieldActions = [
  { id: 'year', label: b('A farming year', 'खेती का एक वर्ष'), desc: b('From flood-soaked fields to harvest and storage.', 'बाढ़ से भीगे खेतों से कटाई और भंडारण तक।'),
    steps: [
      { hide: ['crops'], show: ['sprout'], caption: b('The floodwater has gone. Seed is sown in the damp soil. This season order is an inference from the crops and climate.', 'बाढ़ का पानी उतर चुका है। नम मिट्टी में बीज बोए जाते हैं। यह मौसम-क्रम फ़सलों और जलवायु से निकाला गया निष्कर्ष है।'), cam: { cx: 80, cy: 34, w: 90 } },
      { hide: ['sprout'], show: ['crops'], caption: b('Wheat and barley ripen. Burnt grains from Harappan sites show these crops.', 'गेहूँ और जौ पकते हैं। हड़प्पा स्थलों के जले दाने इन फ़सलों को दिखाते हैं।'), cam: { cx: 90, cy: 34, w: 90 } },
      { caption: b('Harvest. Grain goes to the village in carts and baskets.', 'कटाई। अनाज गाड़ियों और टोकरियों में गाँव जाता है।'), cam: { cx: 150, cy: 33, w: 100 } },
      { caption: b('It is pounded, stored in jars and store-rooms, and ground for the oven: the surplus that fed non-farmers.', 'उसे कूटा जाता है, घड़ों और कोठरियों में रखा जाता है और तंदूर के लिए पीसा जाता है: यही अतिरिक्त अन्न बिना खेती वालों का पेट भरता था।'), cam: { cx: 205, cy: 34, w: 70 } },
    ] },
  { id: 'river', label: b('A river moves away', 'नदी दूर हो जाती है'), desc: b('One suggested reason for the decline of cities: a river that shifts or dries.', 'नगरों के क्षीण होने का एक सुझाया कारण: नदी का खिसकना या सूखना।'),
    steps: [
      { caption: b('A river feeds fields and villages beside it. Many Harappan sites lie along the Indus and the Ghaggar-Hakra.', 'एक नदी अपने किनारे के खेतों और गाँवों को पोषण देती है। अनेक हड़प्पा स्थल सिंधु और घग्गर-हकरा के किनारे हैं।'), cam: { cx: 270, cy: 38, w: 100 } },
      { hide: ['water2'], show: ['cracks'], caption: b('The channel carries less water and then dries. This is one reason scholars suggest for abandonment; the timing varied from place to place.', 'धारा में पानी कम होता है और फिर सूख जाती है। विद्वान इसे परित्याग का एक कारण मानते हैं; समय स्थान-स्थान पर अलग था।'), cam: { cx: 272, cy: 38.5, w: 70 } },
      { show: ['dryfield', 'drydead'], caption: b('Without water the fields fail and trade and craft work shrink. This is an inference: the exact causes are debated.', 'पानी के बिना खेत सूखते हैं और व्यापार तथा शिल्प घटते हैं। यह निष्कर्ष है: ठीक कारणों पर बहस है।'), cam: { cx: 296, cy: 35, w: 60 } },
      { show: ['leave'], caption: b('Families move to smaller villages, often east and south. The Harappan cities fade, but farming, crafts and many skills continue. There is no evidence of a single violent end.', 'परिवार छोटे गाँवों में चले जाते हैं, प्रायः पूर्व और दक्षिण की ओर। हड़प्पा नगर क्षीण हो जाते हैं, पर खेती, शिल्प और अनेक कौशल चलते रहते हैं। किसी एक हिंसक अंत का प्रमाण नहीं है।'), cam: { cx: 280, cy: 35, w: 100 } },
    ] },
];
export const FIELD_SCENE = {
  id: 'fields', no: '03',
  title: b('Fields, food and the end of the cities', 'खेत, भोजन और नगरों का अंत'),
  kicker: b('Farming villages of the Indus plain · composite · before and after about 1900 BCE', 'सिंधु मैदान के कृषि-गाँव · संयुक्त चित्र · लगभग 1900 ई.पू. से पहले और बाद'),
  blurb: b('A 320-metre section from river to village: ploughing, crops, animals, a storehouse and a kitchen, then a river that moves away. It shows how the farming that fed the cities worked, how varied Harappan food was, and why the cities may have faded.', 'नदी से गाँव तक 320 मीटर की काट: जुताई, फ़सलें, पशु, भंडार-घर और रसोई, फिर एक नदी जो दूर हो जाती है। यह दिखाती है कि नगरों का पेट भरने वाली खेती कैसे चलती थी, हड़प्पा का भोजन कितना विविध था और नगर क्यों क्षीण हुए होंगे।'),
  note: b('Labelled reconstruction from several sites. Dashed ink is reconstruction; people are imagined; the causes of decline are debated.', 'कई स्थलों से बना नामांकित पुनर्निर्माण। धराशायी रेखाएँ पुनर्निर्माण हैं; लोग काल्पनिक हैं; क्षीण होने के कारणों पर बहस है।'),
  provenance: 'reconstruction', syllabus: ['T04.O3', 'T04.O4', 'T04.O5', 'T04.O6'], world: { w: 320, h: 60 },
  layers: [{ id: 'structures', on: true }, { id: 'props', on: true }, { id: 'recon', on: true, toggle: true, label: b('Reconstructed parts', 'पुनर्निर्मित भाग') }, { id: 'water2', on: true },
    { id: 'crops', on: true }, { id: 'sprout', on: false }, { id: 'dryfield', on: false }, { id: 'cracks', on: false }, { id: 'leave', on: false }, { id: 'drydead', on: false }],
  svg: fieldSvg, pins: fieldPins, people: fieldPeople, actions: fieldActions, tour: fieldPins.map((p) => p.id),
};
