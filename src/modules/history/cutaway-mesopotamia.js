// T04 Living Cutaways, scene 04: a Sumerian city (Ur-type) in section. 1 unit = 1 m. Labelled reconstruction; people are imagined.
// Dates are approximate. Features are drawn from Ur, Uruk and Lagash and compressed into one 300 m slice.
import { DEFS, BG, INK, R, BR, P, L, C, E, G, RECON, POT, OX, spreadPins } from './cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SK = `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`;
const HID = 'style="opacity:0;visibility:hidden"';
const UNESCO_AHWAR = { url: 'https://whc.unesco.org/en/list/1481/', label: b('UNESCO: The Ahwar of Southern Iraq (includes Ur and Uruk)', 'यूनेस्को: दक्षिणी इराक़ के अहवार (उर और उरुक सहित)') };
const MG = 40;

const palm = (x) => `<path d="M${x} ${MG}Q${x + 0.8} 35 ${x + 0.2} 30" stroke="#6b4a2a" stroke-width=".7" fill="none"/>` + [-40, -15, 15, 40].map((a) => `<ellipse cx="${x + 0.2}" cy="30" rx="3" ry=".55" fill="#4f8a3a" transform="rotate(${a} ${x + 0.2} 30)" stroke="${INK}" stroke-width=".06"/>`).join('');
function mudHouse(x, w = 16) {
  const surv = [BR(x, MG, w, 1.2), BR(x, 38.4, 0.8, 1.6), BR(x + w - 0.8, 38.4, 0.8, 1.6)];
  const rec = [R(x + 0.8, 34.4, w - 1.6, 5.6, '#f1e0b8', ''), BR(x, 34, 0.8, 4.4, 'url(#cutMud)', RECON), BR(x + w - 0.8, 34, 0.8, 4.4, 'url(#cutMud)', RECON), BR(x - 0.3, 33.4, 5, 0.6, '#8b5a2b', RECON), BR(x + w - 4.7, 33.4, 5, 0.6, '#8b5a2b', RECON)];
  return { surv: surv.join(''), rec: rec.join('') };
}
function urSvg() {
  let s = DEFS + BG(300, 60) + R(0, 0, 300, 60, 'url(#cutSky)') + C(272, 8, 3.2, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, MG, 300, 20, 'url(#cutDeep)', '') + R(0, MG, 300, 0.4, '#c9a56b', '') + L('M0 40H300', INK) + L('M0 50H300', '#2f78a8', 'stroke-dasharray="5 4"');
  s += P([[0, MG], [4, 45], [22, 45], [27, MG]], 'url(#cutWater)', '');                     // the Euphrates
  s += R(30, MG, 50, 1.2, 'url(#cutField)', '') + palm(31) + palm(78);
  s += G('crops', R(34, MG - 2.4, 40, 2.4, 'url(#cutWheat)', ''));                          // barley
  s += P([[43, MG], [44.5, 42.2], [46.5, 42.2], [48, MG]], '#d8bd8a', '');                  // irrigation canal trench
  s += G('canal', P([[43.6, MG], [44.7, 41.8], [46.3, 41.8], [47.4, MG]], 'url(#cutWater)', ''));
  const surv = [], rec = [], props = [], under = [];
  // city wall and gate (gate lintel reconstructed)
  surv.push(BR(84, 36, 4, 4), R(84, 39.7, 4, 0.3, '#b98a55', ''));
  rec.push(BR(84, 30, 4, 6, 'url(#cutMud)', RECON), BR(83.4, 29.3, 5.2, 0.7, '#8b5a2b', RECON));
  // houses and a scribal school room
  const hs = [mudHouse(100, 16), mudHouse(118, 16)];
  hs.forEach((q) => { surv.push(q.surv); rec.push(q.rec); });
  props.push(...[0, 1, 2, 3].map((i) => R(121 + i * 1.1, 39.3, 0.9, 0.7, '#d8bd8a', `${SK} stroke-width=".8"`)), R(127, 38.9, 3.4, 1.1, '#a8743c', SK), POT(106, MG, 1.4), POT(108, MG, 1.2, '#a24d2b'), POT(112, MG, 1.1));
  // ziggurat: mud-brick core, baked-brick facing, stairways; shrine on top is reconstruction
  surv.push(BR(168, 29, 64, 11, 'url(#cutMud)'), BR(168, 29, 64, 1.1, 'url(#cutBrick)'), BR(178, 21, 44, 8, 'url(#cutMud)'), BR(178, 21, 44, 1.1, 'url(#cutBrick)'), BR(188, 14, 24, 7, 'url(#cutMud)'), BR(188, 14, 24, 1.1, 'url(#cutBrick)'));
  surv.push(P([[154, MG], [168, 29], [168, MG]], 'url(#cutBrick)'), P([[168, 29], [178, 21], [178, 29]], 'url(#cutBrick)'));
  rec.push(BR(193, 9.6, 14, 4.4, 'url(#cutBrick)', RECON), BR(192, 8.8, 16, 0.9, '#2f78a8', RECON), R(198.2, 11.2, 3.6, 2.8, '#2b1f18', ''), P([[198.2, 11.2], [200, 10.2], [201.8, 11.2]], '#2b1f18', ''));
  // buttress ribs, weep-holes and the three stairways of the Ur type (reconstructed pattern)
  for (let x = 170; x < 232; x += 4.2) surv.push(R(x, 29.1, 0.55, 10.9, '#8c5a38', 'fill-opacity=".35"'));
  for (let x = 180; x < 222; x += 4.2) surv.push(R(x, 21.1, 0.55, 7.9, '#8c5a38', 'fill-opacity=".35"'));
  for (let k = 0; k < 6; k++) surv.push(L(`M${154 + k * 2.3} ${MG - k * 1.8}H${168}`, '#7d3b20', 'stroke-width=".7"'));
  for (let k = 0; k < 5; k++) surv.push(L(`M${168 + k * 2} ${29 - k * 1.6}H${178}`, '#7d3b20', 'stroke-width=".7"'));
  surv.push(...[174, 186, 198, 210, 222].map((x) => C(x, 36.5, 0.22, '#2b1f18', 'stroke="none"')));
  // temple storehouse with grain jars and a ration-list clerk's bench
  surv.push(BR(240, 36, 26, 4, 'url(#cutMud)'), BR(240, 36, 0.8, 4), BR(252.8, 36, 0.8, 4), BR(265.2, 36, 0.8, 4));
  rec.push(BR(240, 31.4, 26, 4.6, 'url(#cutMud)', RECON), BR(239, 30.6, 28, 0.9, '#8b5a2b', RECON));
  props.push(...[241.5, 244, 246.5, 249, 254.5, 257, 259.5, 262].map((x, i) => POT(x, MG, 1.6, i % 2 ? '#a24d2b' : '#b9552f')));
  // royal grave below ground: shaft, chamber, gold and a lyre (documented at the Royal Cemetery of Ur)
  under.push(R(269, MG, 3, 5, '#3f3a35', ''), BR(262, 44.6, 18, 0.5), R(262, 45.1, 18, 3.6, '#2b241c', ''), BR(262, 48.7, 18, 0.5),
    ...[0, 1, 2, 3, 4].map((i) => C(266 + i * 2.6, 47.8, 0.35, '#e6b422', 'stroke-width=".6"')), L('M273 46.3v2M274.6 46.3v2M273 46.3h1.6', '#e6b422', 'stroke-width="2"'));
  s += G('structures', surv.join('')) + G('props', props.join('')) + G('tombs', under.join('')) + G('recon', rec.join(''));
  s += G('grain', `${POT(60, MG, 1.4)}${POT(62, MG, 1.4, '#a24d2b')}${OX(66, MG, 1)}`, HID);
  s += G('tablet1', R(122.4, 38.7, 1.4, 0.45, '#d8bd8a', SK), HID) + G('tablet2', R(123.1, 38.5, 1.4, 0.45, '#c4a26a', SK) + L('M123.5 38.7l.3 .15M124.1 38.7l.3 .15', INK, 'stroke-width="1"'), HID);
  return s;
}
const SRC_UR = [UNESCO_AHWAR];
const pins = [
  { id: 'land', n: 1, x: 150, y: 20, zoom: 300, tag: 'evidence', lo: 'T04.C8', title: b('Land between the rivers', 'दो नदियों के बीच की भूमि'),
    body: b('Mesopotamia means “between the rivers”: the Tigris and the Euphrates, in present-day Iraq. In the south, Sumer, farming villages grew into walled cities such as Uruk, Ur and Lagash from about 3500–3000 BCE. Each city with its fields was a small state. Ur, drawn here, is shown at its height around 2100 BCE; dates are approximate.',
      'मेसोपोटामिया का अर्थ है “नदियों के बीच”: वर्तमान इराक़ में दजला और फ़रात। दक्षिण में सुमेर के कृषि-गाँव लगभग 3500–3000 ई.पू. से उरुक, उर और लगश जैसे दीवारों वाले नगरों में बदले। हर नगर अपने खेतों सहित एक छोटा राज्य था। यहाँ उर को लगभग 2100 ई.पू. के शिखर काल में दिखाया गया है; तिथियाँ अनुमानित हैं।'),
    fact: b('City-states: Uruk, Ur, Lagash', 'नगर-राज्य: उरुक, उर, लगश'), src: SRC_UR },
  { id: 'canal', n: 2, x: 45, y: 38, zoom: 40, tag: 'inference', lo: 'T04.O3', title: b('Canals and barley', 'नहरें और जौ'),
    body: b('Rain is scarce in southern Mesopotamia, so farmers dug canals from the Euphrates to carry water to fields of barley and groves of date palms. The remains of canals and the grain lists on tablets show this. Inference: digging and repairing canals needed many workers under some organisation, which helps to explain why strong city governments appeared.',
      'दक्षिणी मेसोपोटामिया में वर्षा कम होती है, इसलिए किसान फ़रात से जौ के खेतों और खजूर के बागों तक पानी लाने के लिए नहरें खोदते थे। नहरों के अवशेष और पट्टिकाओं पर अनाज की सूचियाँ इसे दिखाती हैं। निष्कर्ष: नहरें खोदने और सुधारने के लिए बहुत-से श्रमिकों और किसी संगठन की आवश्यकता थी, जो मज़बूत नगर-शासन के उभरने को समझाता है।'),
    fact: b('Irrigation → surplus barley', 'सिंचाई → अतिरिक्त जौ'), src: SRC_UR },
  { id: 'wall', n: 3, x: 86, y: 34, zoom: 30, tag: 'inference', lo: 'T04.O7', title: b('A walled city-state', 'दीवारों वाला नगर-राज्य'),
    body: b('Evidence: mud-brick walls and gates surround Mesopotamian cities, and early texts and monuments record wars between neighbouring cities over land and water. Inference: each city had its own ruler, army and patron god, and defence was a concern. Politically, Sumer was a set of competing city-states, not one country.',
      'प्रमाण: मेसोपोटामियाई नगरों के चारों ओर कच्ची ईंट की दीवारें और द्वार थे, और प्रारंभिक लेख व स्मारक ज़मीन और पानी के लिए पड़ोसी नगरों के युद्ध दर्ज करते हैं। निष्कर्ष: हर नगर का अपना शासक, सेना और संरक्षक देवता था, और रक्षा चिंता का विषय थी। राजनीतिक रूप से सुमेर प्रतिस्पर्धी नगर-राज्यों का समूह था, एक देश नहीं।'),
    fact: b('Political structure: independent city-states', 'राजनीतिक ढाँचा: स्वतंत्र नगर-राज्य'), src: SRC_UR },
  { id: 'houses', n: 4, x: 116, y: 36, zoom: 36, tag: 'evidence', lo: 'T04.O4', title: b('Houses of mud brick', 'कच्ची ईंट के घर'),
    body: b('Stone and wood were scarce, so people built with sun-dried mud brick (and baked brick for important walls). Houses stood round a courtyard with thick walls that kept out heat. Mud brick wears away and is rebuilt on its own ruins, which is why Mesopotamian cities rise into tall mounds called tells.',
      'पत्थर और लकड़ी दुर्लभ थे, इसलिए लोग धूप में सुखाई कच्ची ईंट (और महत्त्वपूर्ण दीवारों के लिए पकी ईंट) से बनाते थे। घर आँगन के चारों ओर मोटी दीवारों वाले होते थे जो गर्मी रोकती थीं। कच्ची ईंट घिसती है और अपने ही खंडहरों पर दोबारा बनती है, इसीलिए मेसोपोटामियाई नगर “टेल” नामक ऊँचे टीलों में बदल गए।'),
    fact: b('Mud brick → mounds called tells', 'कच्ची ईंट → “टेल” नामक टीले'), src: SRC_UR },
  { id: 'school', n: 5, x: 126, y: 38.5, zoom: 16, tag: 'evidence', lo: 'T04.O7', title: b('Scribes and cuneiform', 'लिपिक और कीलाक्षर'),
    body: b('Evidence: writing began in Sumer by about 3200 BCE. Scribes pressed a reed stylus into wet clay, making wedge-shaped signs we call cuneiform, and baked or dried the tablets. Tablets record grain rations, taxes, sales, letters, prayers, laws and stories such as the Epic of Gilgamesh. Learning to write took years in a scribal school, so scribes were a privileged group.',
      'प्रमाण: सुमेर में लगभग 3200 ई.पू. तक लेखन शुरू हो चुका था। लिपिक नरकट की कलम को गीली मिट्टी में दबाकर कील-जैसे चिह्न बनाते थे, जिन्हें कीलाक्षर कहते हैं, और पट्टिकाओं को सुखाते या पकाते थे। पट्टिकाओं में अनाज का राशन, कर, बिक्री, पत्र, प्रार्थनाएँ, क़ानून और गिलगमेश-महाकाव्य जैसी कहानियाँ दर्ज हैं। लिखना सीखने में वर्षों लगते थे, इसलिए लिपिक एक विशेषाधिकार-प्राप्त वर्ग थे।'),
    fact: b('Cuneiform on clay · c. 3200 BCE', 'मिट्टी पर कीलाक्षर · लगभग 3200 ई.पू.'), src: SRC_UR },
  { id: 'ziggurat', n: 6, x: 200, y: 26, zoom: 110, tag: 'inference', lo: 'T04.O7', title: b('The ziggurat: a god’s house', 'ज़िग्गुरात: देवता का घर'),
    body: b('Evidence: the Ziggurat of Ur, built by King Ur-Nammu about 2100 BCE, still stands as a huge stepped platform of mud brick faced with baked brick, about 64 m long at the base. Stairs led up to a shrine of Nanna, the moon god and patron god of Ur. The shrine and the original height (perhaps around 30 m) are reconstructed. Religion was polytheistic: each city honoured its own god among many.',
      'प्रमाण: लगभग 2100 ई.पू. में राजा उर-नम्मू द्वारा बनवाया उर का ज़िग्गुरात आज भी कच्ची ईंट के विशाल सीढ़ीदार चबूतरे के रूप में खड़ा है, जिस पर पकी ईंट की परत है; आधार लगभग 64 मी. लंबा है। सीढ़ियाँ उर के संरक्षक चंद्र-देवता नन्ना के मंदिर तक जाती थीं। मंदिर और मूल ऊँचाई (संभवतः लगभग 30 मी.) पुनर्निर्मित हैं। धर्म बहुदेववादी था: हर नगर अनेक देवताओं में से अपने देवता की पूजा करता था।'),
    fact: b('Religion: many gods, one patron god per city', 'धर्म: अनेक देवता, हर नगर का एक संरक्षक'), src: SRC_UR },
  { id: 'priests', n: 7, x: 252, y: 34, zoom: 40, tag: 'inference', lo: 'T04.O7', title: b('Temple storehouse: priests and economy', 'मंदिर का भंडार: पुरोहित और अर्थव्यवस्था'),
    body: b('Tablets show that temples owned land, stored barley, wool and oil in storehouses like this, and gave out rations to workers, spinners, brewers and officials. Priests managed this wealth and the rites. Inference: the temple was both a place of worship and a major economic centre, giving priests great power beside the king.',
      'पट्टिकाएँ दिखाती हैं कि मंदिरों के पास ज़मीन थी, वे ऐसे भंडारों में जौ, ऊन और तेल रखते थे और श्रमिकों, कातने वालों, मदिरा बनाने वालों तथा अधिकारियों को राशन बाँटते थे। पुरोहित इस संपदा और अनुष्ठानों का प्रबंध करते थे। निष्कर्ष: मंदिर पूजा-स्थल और प्रमुख आर्थिक केंद्र दोनों था, जिससे राजा के साथ पुरोहितों को भी बड़ी शक्ति मिली।'),
    fact: b('Temple = worship + storage + rations', 'मंदिर = पूजा + भंडार + राशन'), src: SRC_UR },
  { id: 'king', n: 8, x: 180, y: 28, zoom: 70, tag: 'inference', lo: 'T04.O7', title: b('Kings, officials and law', 'राजा, अधिकारी और क़ानून'),
    body: b('Rulers (called lugal, “big man”, or ensi) led armies, ordered building and acted as judges, and claimed the support of the gods. Under rulers such as Hammurabi of Babylon (about 1754 BCE) laws were written on stone and clay. Officials and scribes collected taxes and kept records. How much power a king had changed from city to city and period to period.',
      'शासक (लुगल, “बड़ा आदमी”, या एंसी) सेनाओं का नेतृत्व करते, निर्माण का आदेश देते और न्यायाधीश का काम करते थे, और देवताओं का समर्थन होने का दावा करते थे। बाबुल के हम्मूराबी (लगभग 1754 ई.पू.) जैसे शासकों के काल में क़ानून पत्थर और मिट्टी पर लिखे गए। अधिकारी और लिपिक कर वसूलते और अभिलेख रखते थे। राजा की शक्ति नगर और काल के अनुसार बदलती रही।'),
    fact: b('Ruler + gods + written law', 'शासक + देवता + लिखित क़ानून'), src: SRC_UR },
  { id: 'classes', n: 9, x: 145, y: 38, zoom: 90, tag: 'inference', lo: 'T04.O7', title: b('Who lived where in society?', 'समाज में कौन कहाँ?'),
    body: b('Texts and graves suggest layers in society: the ruler and his family, priests and high officials at the top; then scribes, merchants, craftspeople and farmers; and, at the bottom, slaves who were usually captives of war or people sold for debt. Contracts and ration lists record these groups. The exact ranks changed over time; this is a simplified picture.',
      'पट्टिकाओं और क़ब्रों से समाज में स्तर दिखते हैं: शीर्ष पर शासक और उसका परिवार, पुरोहित और उच्च अधिकारी; फिर लिपिक, व्यापारी, शिल्पी और किसान; और सबसे नीचे दास, जो प्रायः युद्ध-बंदी या ऋण में बेचे गए लोग होते थे। अनुबंध और राशन-सूचियाँ इन समूहों को दर्ज करती हैं। श्रेणियाँ समय के साथ बदलीं; यह सरल चित्र है।'),
    fact: b('Society had ranks, from rulers to slaves', 'समाज में स्तर थे, शासकों से दासों तक'), src: SRC_UR },
  { id: 'grave', n: 10, x: 271, y: 47, zoom: 30, tag: 'inference', lo: 'T04.O7', title: b('The Royal Cemetery of Ur', 'उर का राजकीय क़ब्रिस्तान'),
    body: b('Evidence: around 2600–2500 BCE some people at Ur were buried with gold, silver, lapis lazuli, shell, harps and lyres, and in a few graves many attendants lay beside the dead. Inference: a small group held great wealth, and burial customs honoured rank and belief in an afterlife. Why the attendants were buried, and whether they went willingly, is not known.',
      'प्रमाण: लगभग 2600–2500 ई.पू. में उर में कुछ लोगों को सोना, चाँदी, लाजवर्द, सीप, वीणाओं और लायर के साथ दफ़नाया गया, और कुछ क़ब्रों में मृतक के साथ अनेक सेवक भी मिले। निष्कर्ष: एक छोटे समूह के पास बड़ी संपदा थी और अंतिम संस्कार पद तथा परलोक-विश्वास का सम्मान करते थे। सेवकों को क्यों दफ़नाया गया और क्या वे स्वेच्छा से गए, यह ज्ञात नहीं।'),
    fact: b('Wealth gap seen in graves', 'क़ब्रों में दिखती संपदा की खाई'), src: SRC_UR },
  { id: 'food', n: 11, x: 62, y: 38, zoom: 40, tag: 'evidence', lo: 'T04.O6', title: b('Barley bread, beer and dates', 'जौ की रोटी, बियर और खजूर'),
    body: b('Evidence: ration lists name barley, bread, beer, oil and dates, and tablets and pictures show fish, sheep, goats and dairy. Beer, brewed from barley, was an everyday drink for many and was part of workers’ rations. Food habits depended on where you stood in society and how close to the river you lived.',
      'प्रमाण: राशन-सूचियों में जौ, रोटी, बियर, तेल और खजूर के नाम हैं, और पट्टिकाएँ व चित्र मछली, भेड़, बकरी और दुग्ध-उत्पाद दिखाते हैं। जौ से बनी बियर अनेक लोगों का रोज़ का पेय थी और श्रमिकों के राशन का हिस्सा थी। भोजन इस पर निर्भर था कि समाज में आपका स्थान क्या था और आप नदी के कितने पास रहते थे।'),
    fact: b('Barley · bread · beer · dates · fish', 'जौ · रोटी · बियर · खजूर · मछली'), src: SRC_UR },
  { id: 'trade', n: 12, x: 20, y: 40, zoom: 50, tag: 'inference', lo: 'T04.C8', title: b('Trade and the Indus', 'व्यापार और सिंधु'),
    body: b('Southern Mesopotamia had little stone, metal or timber, so merchants brought copper, tin, lapis lazuli, wood and carnelian from far away, sending out barley, wool and cloth. Cylinder seals rolled on clay marked goods. Indus-type seals and carnelian beads found at Ur, and tablets naming “Meluhha”, link this city with the Harappans.',
      'दक्षिणी मेसोपोटामिया में पत्थर, धातु और लकड़ी कम थी, इसलिए व्यापारी दूर से ताँबा, रांगा, लाजवर्द, लकड़ी और कार्नेलियन लाते और जौ, ऊन व कपड़ा भेजते थे। मिट्टी पर लुढ़काई बेलनाकार मुहरें माल पर निशान लगाती थीं। उर में मिली सिंधु-प्रकार की मुहरें और कार्नेलियन मनके तथा “मेलुहा” नामक पट्टिकाएँ इस नगर को हड़प्पावासियों से जोड़ती हैं।'),
    fact: b('Ur ↔ Meluhha (Indus): beads, seals, tablets', 'उर ↔ मेलुहा (सिंधु): मनके, मुहरें, पट्टिकाएँ'), src: SRC_UR },
];
spreadPins(pins, 300);
const people = [
  { id: 'scribe', name: b('Scribe (imagined)', 'लिपिक (काल्पनिक)'), role: b('A trained writer at the school', 'पाठशाला का प्रशिक्षित लेखक'), color: '#2f78a8', speed: 4,
    stops: [stop(124, MG, 'Morning', 'सुबह', 'He presses a reed stylus into wet clay. Signs are wedge-shaped, which is why we call the script cuneiform.', 'वह नरकट की कलम गीली मिट्टी में दबाता है। चिह्न कील-जैसे हैं, इसलिए लिपि को कीलाक्षर कहते हैं।', 'T04.O7'),
      stop(250, MG, 'Noon', 'दोपहर', 'At the temple storehouse he records the barley that comes in and the rations that go out.', 'मंदिर के भंडार में वह आने वाले जौ और बाँटे जाने वाले राशन को दर्ज करता है।', 'T04.O7'),
      stop(62, MG, 'Afternoon', 'अपराह्न', 'In the fields he checks the size of the harvest, which helps set the tax.', 'खेतों में वह फ़सल का आकार जाँचता है, जो कर तय करने में सहायक है।', 'T04.O7')] },
  { id: 'farmer2', name: b('Farmer (imagined)', 'किसान (काल्पनिक)'), role: b('A canal-side barley farmer', 'नहर किनारे जौ का किसान'), color: '#8a5a00', speed: 4,
    stops: [stop(45, MG, 'Dawn', 'भोर', 'He opens a gap in the canal bank to let water into his field.', 'वह नहर के किनारे में छेद खोलकर खेत में पानी आने देता है।', 'T04.O3'),
      stop(68, MG, 'Harvest', 'कटाई', 'The barley is cut. Part of it goes to the temple and the city, part feeds his family.', 'जौ कटता है। उसका एक भाग मंदिर और नगर को जाता है, एक भाग परिवार के पेट में।', 'T04.O3'),
      stop(236, MG, 'Delivery', 'आपूर्ति', 'He carries grain to the temple storehouse. We know such deliveries from tablets, not from his own words.', 'वह अनाज मंदिर के भंडार में ले जाता है। ऐसी आपूर्तियाँ हम पट्टिकाओं से जानते हैं, उसके अपने शब्दों से नहीं।', 'T04.O7')] },
  { id: 'priest', name: b('Priest (imagined)', 'पुरोहित (काल्पनिक)'), role: b('A temple priest of Nanna', 'नन्ना का मंदिर-पुरोहित'), color: '#7b3fa0', speed: 3,
    stops: [stop(158, MG, 'Dawn', 'भोर', 'He climbs the stairs at sunrise. Priests served the god and kept the temple’s wealth.', 'वह सूर्योदय पर सीढ़ियाँ चढ़ता है। पुरोहित देवता की सेवा और मंदिर की संपदा की देखभाल करते थे।', 'T04.O7'),
      stop(176, 28.6, 'Midday', 'दोपहर', 'On the first terrace he prepares offerings. The shrine on top is reconstructed.', 'पहली छत पर वह भेंट तैयार करता है। ऊपर का मंदिर पुनर्निर्मित है।', 'T04.O7'),
      stop(250, MG, 'Evening', 'शाम', 'He checks the storehouse. Tablets show temples feeding many workers.', 'वह भंडार जाँचता है। पट्टिकाएँ दिखाती हैं कि मंदिर अनेक श्रमिकों को भोजन देते थे।', 'T04.O7')] },
];
const actions = [
  { id: 'irrigate', label: b('Water, barley and the temple', 'पानी, जौ और मंदिर'), desc: b('From canal to harvest to temple record.', 'नहर से फ़सल और मंदिर के अभिलेख तक।'),
    steps: [
      { hide: ['crops', 'canal'], caption: b('Dry fields beside the river: the Euphrates is close but the field is not watered.', 'नदी के पास सूखे खेत: फ़रात पास है पर खेत सींचा नहीं गया।'), cam: { cx: 55, cy: 37, w: 90 } },
      { show: ['canal'], caption: b('A canal brings river water to the field. Digging and mending canals took organised work.', 'नहर नदी का पानी खेत तक लाती है। नहरें खोदने और सुधारने में संगठित श्रम लगा।'), cam: { cx: 45, cy: 38, w: 50 } },
      { show: ['crops'], caption: b('Barley grows. It was the main grain of the south.', 'जौ उगता है। यह दक्षिण का मुख्य अनाज था।'), cam: { cx: 55, cy: 37, w: 70 } },
      { show: ['grain'], move: { grain: [180, 0] }, caption: b('Part of the harvest is carted to the temple storehouse.', 'फ़सल का एक भाग गाड़ी से मंदिर के भंडार में जाता है।'), cam: { cx: 150, cy: 36, w: 220 } },
      { show: ['tablet1', 'tablet2'], caption: b('A scribe records it on a tablet. Records like this are our main evidence for how the temple economy worked.', 'लिपिक उसे पट्टिका पर दर्ज करता है। ऐसे अभिलेख मंदिर-अर्थव्यवस्था के हमारे मुख्य प्रमाण हैं।'), cam: { cx: 126, cy: 38, w: 30 } },
    ] },
  { id: 'tablet', label: b('Write a cuneiform tablet', 'कीलाक्षर पट्टिका लिखें'), desc: b('How writing was made on clay.', 'मिट्टी पर लेखन कैसे बनता था।'),
    steps: [
      { hide: ['tablet1', 'tablet2'], caption: b('1. A lump of fine clay is flattened into a pillow-shaped tablet.', '1. बारीक मिट्टी का लोंदा तकिए जैसी पट्टिका में चपटा किया जाता है।'), cam: { cx: 125, cy: 38.8, w: 14 } },
      { show: ['tablet1'], caption: b('2. A reed stylus presses wedge marks. Each sign is a group of wedges.', '2. नरकट की कलम कील-जैसे निशान दबाती है। हर चिह्न कीलों का समूह है।'), cam: { cx: 124, cy: 38.8, w: 10 } },
      { show: ['tablet2'], caption: b('3. The tablet dries or is baked. Because clay lasts, we can read Mesopotamian records after 4,000 years.', '3. पट्टिका सूखती या पकती है। मिट्टी टिकाऊ है, इसलिए हम 4,000 वर्ष बाद भी मेसोपोटामियाई अभिलेख पढ़ पाते हैं।'), cam: { cx: 124, cy: 38.8, w: 12 } },
    ] },
];
export const UR_SCENE = {
  id: 'ur', no: '04',
  title: b('Mesopotamia: a Sumerian city', 'मेसोपोटामिया: एक सुमेरियन नगर'),
  kicker: b('Ur and its neighbours · southern Iraq · about 2600–2000 BCE (approximate)', 'उर और उसके पड़ोसी · दक्षिणी इराक़ · लगभग 2600–2000 ई.पू. (अनुमानित)'),
  blurb: b('A 300-metre slice from the Euphrates through canals and barley fields, the city wall, a scribal school, the great ziggurat and temple storehouse, to a royal grave below ground. See how religion, rulers, scribes and farmers fitted together.', 'फ़रात से नहरों और जौ के खेतों, नगर-दीवार, लिपिक-पाठशाला, विशाल ज़िग्गुरात और मंदिर-भंडार से होते हुए भूमि के नीचे राजकीय क़ब्र तक 300 मीटर की काट। देखें कि धर्म, शासक, लिपिक और किसान कैसे जुड़े थे।'),
  note: b('Labelled reconstruction compressed from several sites. Dashed ink is reconstruction; people are imagined; ranks changed over time.', 'कई स्थलों से संपीड़ित नामांकित पुनर्निर्माण। धराशायी रेखाएँ पुनर्निर्माण हैं; लोग काल्पनिक हैं; श्रेणियाँ समय के साथ बदलीं।'),
  provenance: 'reconstruction', syllabus: ['T04.C8', 'T04.O7', 'T04.O3', 'T04.O6'], world: { w: 300, h: 60 },
  layers: [{ id: 'structures', on: true }, { id: 'props', on: true }, { id: 'recon', on: true, toggle: true, label: b('Reconstructed parts', 'पुनर्निर्मित भाग') },
    { id: 'tombs', on: true, toggle: true, label: b('Graves below ground', 'भूमि के नीचे क़ब्रें') }, { id: 'crops', on: true }, { id: 'canal', on: true },
    { id: 'grain', on: false }, { id: 'tablet1', on: false }, { id: 'tablet2', on: false }],
  svg: urSvg, pins, people, actions, tour: pins.map((p) => p.id),
};
