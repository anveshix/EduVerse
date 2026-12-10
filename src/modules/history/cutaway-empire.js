// T05 Living Cutaways, scene 02: administering an early empire (Mauryan Pataliputra, Gupta continuity). Reconstruction; people are imagined.
import { DEFS, BG, INK, R, BR, P, L, C, E, G, RECON, POT, OX, CART, spreadPins } from './cutaway-art.js';
import { b, stop, SK, HID, MG, pin, MAN, NCERT, wiki } from './cutaway-t05-common.js';

const SRC = [NCERT, wiki('Maurya_Empire', 'The Maurya Empire', 'मौर्य साम्राज्य')];
const SRC_A = [NCERT, wiki('Ashoka', 'Ashoka and his edicts', 'अशोक और उनके अभिलेख'), wiki('Edicts_of_Ashoka', 'Edicts of Ashoka', 'अशोक के अभिलेख')];
const SRC_G = [NCERT, wiki('Gupta_Empire', 'The Gupta Empire', 'गुप्त साम्राज्य')];

function empireSvg() {
  let s = DEFS + BG(300, 60) + R(0, 0, 300, 60, 'url(#cutSky)') + C(270, 9, 3, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, MG, 300, 20, 'url(#cutDeep)', '') + R(0, MG, 300, 0.4, '#a79a58', '') + L(`M0 ${MG}H300`, INK);
  s += P([[0, MG], [3, 44], [22, 44], [26, MG]], 'url(#cutWater)', '');                                          // Ganga/Son
  const surv = [], rec = [], props = [], under = [];
  // timber palisade (documented as burnt timber at Pataliputra) with watchtowers
  surv.push(...Array.from({ length: 14 }, (_, i) => R(30 + i * 1.1, 36, 0.8, 4, '#6b4a2a', SK + ' stroke-width=".6"')));
  rec.push(R(29.6, 33.4, 16.4, 2.6, '#8b5a2b', RECON), R(40, 29.5, 4.5, 4, '#a8743c', RECON), P([[39.4, 29.5], [42.2, 27.4], [45.1, 29.5]], '#8b5a2b', RECON));
  // Kumrahar-type pillared hall: surviving stone-polished pillar bases + reconstructed roof
  const px = [60, 68, 76, 84, 92, 100];
  surv.push(R(58, MG, 46, 0.7, '#b39a6b', SK), ...px.map((x) => R(x - 0.5, 37, 1, 3, '#d8cdb0', SK + ' stroke-width=".7"')));
  rec.push(...px.map((x) => R(x - 0.5, 31.5, 1, 5.5, '#e0d7bf', RECON)), R(57, 30.6, 48, 1.2, '#8b5a2b', RECON), P([[56, 30.6], [81, 26.5], [106, 30.6]], '#c9a24a', RECON));
  // Ashokan pillar with lion capital + rock edict
  props.push(R(122.6, 24.5, 1.1, 15.5, '#cfc6ae', SK), E(123.15, 24, 1.4, 0.6, '#cfc6ae', 'stroke-width=".8"'), E(123.15, 22.6, 1.1, 1.1, '#cfc6ae', 'stroke-width=".8"'));
  props.push(P([[133, MG], [135, 33], [143, 32], [145, MG]], '#9b9585', ''), L('M136.4 34.6h6M136.2 36h6.4M136.4 37.4h5.6', INK, 'stroke-width=".8"'));
  // royal road with milestone, tree and well, a cart and travellers
  props.push(R(150, 39.6, 70, 0.9, '#b79b62', ''), R(167, 38.2, 0.6, 1.8, '#9b9585', SK), R(190, 38.2, 0.6, 1.8, '#9b9585', SK));
  props.push(R(172.8, 34, 0.9, 6, '#6b4a2a', ''), E(173.3, 32.5, 4, 3.2, '#5f8a3c', 'stroke-width=".7"'), C(200, 39, 0.9, '#6b8ba4', SK), CART(184, MG, 1), OX(188, MG, 1));
  // officials' table (village record) and taxes in kind
  props.push(R(226, 38.8, 4, 0.5, '#8b5a2b', SK), R(227, 39.3, 0.4, 0.7, '#6b4a2a', ''), R(229, 39.3, 0.4, 0.7, '#6b4a2a', ''), MAN(224, MG, '#556b2f', 0.9), MAN(232, MG, '#b8860b', 0.9), POT(236, MG, 1.3), POT(238.2, MG, 1.3, '#a24d2b'));
  props.push(R(240, 36, 12, 4, '#cdb27c', SK), P([[239, 36], [246, 32.6], [253, 36]], '#a8743c', ''));
  // Gupta part: gold coin hoard below ground and a tall inscribed pillar
  under.push(...[0, 1, 2, 3, 4, 5].map((i) => C(268 + i * 1.1, 43.4 - (i % 2) * 0.3, 0.45, '#e6b422', 'stroke-width=".6"')), R(264, 42, 10, 3, '#2b241c', 'fill-opacity=".25"'));
  props.push(R(284.6, 22, 1.2, 18, '#bda78a', SK), E(285.2, 21.6, 1.3, 0.8, '#bda78a', 'stroke-width=".8"'), L('M285.2 24v13', INK, 'stroke-width=".5" stroke-dasharray=".6 .6"'));
  s += G('structures', surv.join('')) + G('props', props.join('')) + G('tombs', under.join('')) + G('recon', rec.join(''));
  s += G('tribute', POT(214, MG, 1.4) + POT(216.2, MG, 1.4, '#a24d2b') + POT(218.4, MG, 1.4), HID) + G('inspect', MAN(150, MG, '#b8860b', 1.1), HID);
  return s;
}
const pins = [
  pin('pataliputra', 1, 40, 36, 60, 'inference', 'T05.C2', ['Pataliputra and its timber wall', 'पाटलिपुत्र और उसकी काष्ठ-प्राचीर'],
    ['Pataliputra (near present-day Patna) was the Mauryan capital. Excavations have found lines of wooden posts and burnt timber that fit descriptions of a wooden wall. The Greek envoy Megasthenes described it, but his book survives only in quotations, so his numbers (towers, gates) should be treated with care.', 'पाटलिपुत्र (वर्तमान पटना के पास) मौर्यों की राजधानी था। खुदाई में लकड़ी के खंभों की पंक्तियाँ और जली लकड़ी मिली है जो काष्ठ-प्राचीर के वर्णन से मेल खाती है। यूनानी राजदूत मेगस्थनीज़ ने इसका वर्णन किया, पर उसकी पुस्तक केवल उद्धरणों में बची है, इसलिए उसकी संख्याओं (बुर्ज, द्वार) को सावधानी से लें।'],
    ['Mauryan capital: timber city', 'मौर्य राजधानी: लकड़ी का नगर'], SRC),
  pin('hall', 2, 81, 33, 70, 'inference', 'T05.C2', ['The pillared hall', 'स्तंभों वाला सभा-भवन'],
    ['Excavations at Kumrahar, Patna, uncovered the bases and fragments of polished stone pillars from a large hall, often dated to the Mauryan age. The roof, walls and purpose of the hall are not known, so the drawing above the pillar bases is a guess (dashed).', 'पटना के कुम्हरार की खुदाई में एक बड़े भवन के पॉलिशदार पत्थर के खंभों के आधार और टुकड़े मिले, जिन्हें प्रायः मौर्य काल का माना जाता है। भवन की छत, दीवारें और उपयोग ज्ञात नहीं हैं, इसलिए खंभों के ऊपर का चित्र अनुमान (बिंदीदार) है।'],
    ['Polished stone pillars: Mauryan craft', 'पॉलिशदार पत्थर के खंभे: मौर्य शिल्प'], SRC),
  pin('pillar', 3, 123, 24, 40, 'evidence', 'T05.O2', ['Ashoka’s pillar', 'अशोक का स्तंभ'],
    ['Evidence: polished sandstone pillars with animal capitals stand in many places, some with Ashoka’s edicts. The lion capital of Sarnath became India’s national emblem. They show that the state could cut, polish and move heavy stone across long distances, a sign of skilled crafts and organised labour.', 'प्रमाण: पशु-शीर्ष वाले पॉलिशदार बलुआ पत्थर के स्तंभ कई स्थानों पर खड़े हैं, कुछ पर अशोक के अभिलेख हैं। सारनाथ का सिंह-शीर्ष भारत का राष्ट्रीय चिह्न बना। ये दिखाते हैं कि राज्य भारी पत्थर काट, चमका और दूर तक ले जा सकता था, जो कुशल शिल्प और संगठित श्रम का संकेत है।'],
    ['Pillars: stone, polish, empire-wide', 'स्तंभ: पत्थर, पॉलिश, साम्राज्य-व्यापी'], SRC_A),
  pin('edict', 4, 139, 35, 28, 'evidence', 'T05.O2', ['An edict carved in rock', 'चट्टान पर खुदा अभिलेख'],
    ['Evidence: Ashoka had messages cut on rocks and pillars in Prakrit, mainly in Brahmi script (and in Kharosthi, Greek and Aramaic in the north-west). After the Kalinga war he spoke of regret and of dhamma: care for people, tolerance, and kindness to servants and animals. These are the ruler’s own words and so show what he wanted people to believe.', 'प्रमाण: अशोक ने चट्टानों और स्तंभों पर प्राकृत में, मुख्यतः ब्राह्मी लिपि में, संदेश खुदवाए (उत्तर-पश्चिम में खरोष्ठी, यूनानी और अरामाई में भी)। कलिंग युद्ध के बाद उन्होंने पश्चाताप और धम्म की बात की: लोगों की देखभाल, सहिष्णुता, सेवकों और पशुओं के प्रति दया। ये शासक के अपने शब्द हैं, इसलिए दिखाते हैं कि वे लोगों को क्या मनवाना चाहते थे।'],
    ['Edicts: Prakrit, Brahmi, c. 260 BCE onward', 'अभिलेख: प्राकृत, ब्राह्मी, लगभग 260 ई.पू. से'], SRC_A),
  pin('road', 5, 188, 38, 50, 'evidence', 'T05.C2', ['Roads, wells and shade', 'सड़कें, कुएँ और छाया'],
    ['Ashoka’s Pillar Edict VII says he planted banyan trees and mango groves, dug wells and built rest-houses along roads for people and animals. Greek writers also describe a royal road. Good roads helped officers, armies and traders move across a big empire.', 'अशोक का सातवाँ स्तंभ-लेख कहता है कि उन्होंने सड़कों के किनारे बरगद और आम के बाग लगवाए, कुएँ खुदवाए और मनुष्यों व पशुओं के लिए विश्रामगृह बनवाए। यूनानी लेखक भी राजकीय मार्ग का वर्णन करते हैं। अच्छी सड़कें अधिकारियों, सेनाओं और व्यापारियों को बड़े साम्राज्य में आने-जाने में सहायक थीं।'],
    ['Infrastructure of a large empire', 'बड़े साम्राज्य की आधारभूत संरचना'], SRC_A),
  pin('village', 6, 230, 37, 40, 'inference', 'T05.C2', ['Village, record and revenue', 'गाँव, अभिलेख और राजस्व'],
    ['The Arthashastra, a manual of statecraft linked to Kautilya (its date and authorship are debated, and it was probably put together over time), describes officers who measured fields, kept village records and collected a share of the harvest. It is a theory of how a state should work, so it may not show what any king actually did.', 'अर्थशास्त्र, कौटिल्य से जुड़ा राजनीति का ग्रंथ (इसकी तिथि और लेखक पर बहस है और संभवतः यह समय के साथ संकलित हुआ), ऐसे अधिकारियों का वर्णन करता है जो खेत नापते, गाँव का लेखा रखते और उपज का हिस्सा वसूलते थे। यह राज्य कैसे चलना चाहिए इसका सिद्धांत है, इसलिए हो सकता है यह किसी राजा के वास्तविक कार्य न दिखाए।'],
    ['Revenue: a share of the harvest', 'राजस्व: उपज का एक हिस्सा'], SRC),
  pin('officers', 7, 226, 34, 60, 'inference', 'T05.C2', ['Officers of the empire', 'साम्राज्य के अधिकारी'],
    ['Edicts name officials such as the mahamattas, whom Ashoka appointed to spread dhamma and look after the welfare of people, and the rajukas who worked in the countryside. Greek writers add that inspectors watched markets and the state kept spies. Together they point to a paid officer class stretching from capital to village.', 'अभिलेखों में महामात्र जैसे अधिकारियों के नाम हैं, जिन्हें अशोक ने धम्म फैलाने और लोगों के कल्याण के लिए नियुक्त किया, और रज्जुक जो ग्रामीण क्षेत्रों में काम करते थे। यूनानी लेखक जोड़ते हैं कि निरीक्षक बाज़ारों पर नज़र रखते और राज्य के गुप्तचर थे। ये मिलकर राजधानी से गाँव तक फैले वेतनभोगी अधिकारी-वर्ग की ओर संकेत करते हैं।'],
    ['Mahamattas, rajukas, inspectors', 'महामात्र, रज्जुक, निरीक्षक'], SRC_A),
  pin('provinces', 8, 150, 20, 300, 'inference', 'T05.C2', ['Core and provinces', 'केंद्र और प्रांत'],
    ['Ashoka’s inscriptions are found from the north-west to the south and east, which shows the reach of Mauryan rule. Inscriptions and later texts suggest that important regions such as Taxila, Ujjain, Tosali and Suvarnagiri were looked after by governors, often princes, from the capital’s court. Outer areas were governed more loosely than the core.', 'अशोक के अभिलेख उत्तर-पश्चिम से दक्षिण और पूर्व तक मिलते हैं, जो मौर्य शासन की पहुँच दिखाते हैं। अभिलेखों और बाद के ग्रंथों से संकेत मिलता है कि तक्षशिला, उज्जैन, तोसली और सुवर्णगिरि जैसे महत्त्वपूर्ण प्रदेशों की देखभाल राजधानी के दरबार से भेजे गए राज्यपाल करते थे, जो प्रायः राजकुमार होते थे। बाहरी क्षेत्र केंद्र की तुलना में ढीले ढंग से शासित थे।'],
    ['Four or five major provincial centres', 'चार-पाँच प्रमुख प्रांतीय केंद्र'], SRC),
  pin('dhamma', 9, 123, 31, 30, 'inference', 'T05.O2', ['Dhamma as policy', 'नीति के रूप में धम्म'],
    ['Many historians read Ashoka’s dhamma as a public ethic meant to hold a diverse empire together, not as a new religion. It asked for respect to elders, tolerance of all sects and gentle treatment of all living beings. How far ordinary people followed it is not known; only the ruler’s side survives.', 'कई इतिहासकार अशोक के धम्म को विविधता भरे साम्राज्य को जोड़ने वाली सार्वजनिक नीति मानते हैं, नया धर्म नहीं। यह बड़ों के सम्मान, सभी पंथों के प्रति सहिष्णुता और सभी प्राणियों से कोमल व्यवहार की अपेक्षा करता था। आम लोगों ने इसे कितना माना, यह ज्ञात नहीं; केवल शासक का पक्ष बचा है।'],
    ['Dhamma: ethics of state', 'धम्म: राज्य की नीति-नैतिकता'], SRC_A),
  pin('gold', 10, 271, 43, 40, 'evidence', 'T05.C2', ['Gupta gold and coin hoards', 'गुप्त स्वर्ण और सिक्कों के भंडार'],
    ['Evidence: the Gupta rulers (about 320–550 CE) issued many fine gold coins, some with the king’s portrait and titles, and hoards of them have been dug up. Coins were a way of showing power and paying officials and soldiers. The gold content became lower in later reigns.', 'प्रमाण: गुप्त शासकों (लगभग 320–550 ई.) ने बहुत से उत्कृष्ट स्वर्ण-सिक्के जारी किए, कुछ पर राजा का चित्र और उपाधियाँ हैं, और उनके भंडार भी मिले हैं। सिक्के सत्ता दिखाने और अधिकारियों-सैनिकों को भुगतान का साधन थे। बाद के शासनों में सोने की मात्रा घटी।'],
    ['Coins as evidence and as tools of rule', 'सिक्के: प्रमाण और शासन का साधन'], SRC_G),
  pin('prashasti', 11, 285, 26, 40, 'evidence', 'T05.O2', ['A prashasti on a pillar', 'स्तंभ पर प्रशस्ति'],
    ['Evidence: the Allahabad pillar carries a Sanskrit prashasti (praise poem) of Samudragupta, composed by his court poet Harishena, listing kings he defeated or made allies. It is a royal source in praise of the king, so historians check its claims against coins, other inscriptions and later records.', 'प्रमाण: इलाहाबाद के स्तंभ पर समुद्रगुप्त की संस्कृत प्रशस्ति है, जिसे उनके दरबारी कवि हरिषेण ने रचा, और जिसमें उन राजाओं की सूची है जिन्हें उन्होंने हराया या मित्र बनाया। यह राजा की प्रशंसा में लिखा राजकीय स्रोत है, इसलिए इतिहासकार इसके दावों को सिक्कों, अन्य अभिलेखों और बाद के विवरणों से जाँचते हैं।'],
    ['Prashasti: royal praise, to be cross-checked', 'प्रशस्ति: राजकीय स्तुति, जाँचने योग्य'], SRC_G),
  pin('samanta', 12, 255, 33, 60, 'inference', 'T05.O4', ['Continuity: land grants and local power', 'निरंतरता: भूमि-अनुदान और स्थानीय सत्ता'],
    ['From the Gupta age and after, inscriptions on copper plates record grants of land and its income to Brahmanas and temples, and local lords (samantas) held power beside kings. These ideas of land, service and local rank shaped later Indian kingdoms, which is one way to see how institutions continued.', 'गुप्त काल और उसके बाद ताम्रपत्र अभिलेखों में ब्राह्मणों और मंदिरों को भूमि और उसकी आय के अनुदान दर्ज हैं, और स्थानीय सामंत राजाओं के साथ सत्ता रखते थे। भूमि, सेवा और स्थानीय पद के ये विचार बाद के भारतीय राज्यों को आकार देते रहे, जो संस्थाओं की निरंतरता देखने का एक तरीक़ा है।'],
    ['Land grants · samantas · continuity', 'भूमि-अनुदान · सामंत · निरंतरता'], SRC_G),
];
spreadPins(pins, 300);
const people = [
  { id: 'mahamatta', name: b('Mahamatta (imagined)', 'महामात्र (काल्पनिक)'), role: b('An officer who carries the king’s message', 'राजा का संदेश ले जाने वाला अधिकारी'), color: '#b8860b', speed: 7,
    stops: [stop(70, MG, 'Morning', 'सुबह', 'He receives the king’s instructions at the capital’s pillared hall.', 'वह राजधानी के स्तंभ-भवन में राजा के निर्देश पाता है।', 'T05.C2'),
      stop(140, MG, 'Noon', 'दोपहर', 'He reads the edict aloud to people gathered at the rock. Most could not read.', 'वह चट्टान के पास एकत्र लोगों को अभिलेख पढ़कर सुनाता है। अधिकतर लोग पढ़ नहीं सकते थे।', 'T05.O2'),
      stop(228, MG, 'Evening', 'शाम', 'In the village he asks about wells, rest-houses and the harvest share.', 'गाँव में वह कुओं, विश्रामगृहों और उपज के हिस्से के बारे में पूछता है।', 'T05.C2')] },
  { id: 'merchant', name: b('Traveller (imagined)', 'यात्री (काल्पनिक)'), role: b('A trader on the royal road', 'राजकीय मार्ग का व्यापारी'), color: '#556b2f', speed: 8,
    stops: [stop(155, MG, 'Dawn', 'भोर', 'He starts on the road, glad of the wells and trees the edict mentions.', 'वह सड़क पर निकलता है, अभिलेख में बताए कुओं और पेड़ों के लिए आभारी।', 'T05.C2'),
      stop(173, MG, 'Midday', 'मध्याह्न', 'He rests in the banyan’s shade beside a milestone.', 'वह मील-पत्थर के पास बरगद की छाया में आराम करता है।', 'T05.C2'),
      stop(210, MG, 'Evening', 'शाम', 'At the town gate officials note his goods. The state taxed trade as well as farms.', 'नगर-द्वार पर अधिकारी उसका माल दर्ज करते हैं। राज्य खेती के साथ व्यापार पर भी कर लगाता था।', 'T05.C4')] },
  { id: 'farmer', name: b('Farmer (imagined)', 'किसान (काल्पनिक)'), role: b('A village farmer', 'गाँव का किसान'), color: '#8b5a2b', speed: 6,
    stops: [stop(236, MG, 'Morning', 'सुबह', 'He brings grain to be measured. A share of the harvest went to the state.', 'वह अनाज नपवाने लाता है। उपज का एक हिस्सा राज्य को जाता था।', 'T05.C2'),
      stop(224, MG, 'Noon', 'दोपहर', 'A clerk records the amount in the village record.', 'एक लिपिक गाँव के लेखे में मात्रा दर्ज करता है।', 'T05.C2'),
      stop(256, MG, 'Afternoon', 'अपराह्न', 'He hears of a land grant to a temple: the land and its income now pass to others.', 'वह मंदिर को भूमि-अनुदान के बारे में सुनता है: भूमि और उसकी आय अब दूसरों को जाती है।', 'T05.O4')] },
];
const actions = [
  { id: 'edict', label: b('From edict to village', 'अभिलेख से गाँव तक'), desc: b('How a royal message could travel.', 'राजकीय संदेश कैसे पहुँचता था।'),
    steps: [
      { cam: { cx: 82, cy: 34, w: 60 }, caption: b('1. Orders are decided at the capital, with the king and his officers.', '1. राजधानी में राजा और अधिकारी आदेश तय करते हैं।') },
      { show: ['inspect'], cam: { cx: 130, cy: 34, w: 50 }, caption: b('2. An officer carries the message and has it cut on rock and pillar for all to see.', '2. एक अधिकारी संदेश ले जाता है और उसे चट्टान और स्तंभ पर सबके लिए खुदवाता है।') },
      { cam: { cx: 190, cy: 36, w: 70 }, caption: b('3. Messages and officers move along the royal road, past wells and shade.', '3. संदेश और अधिकारी कुओं और छाया के पास से राजकीय मार्ग पर चलते हैं।') },
      { cam: { cx: 230, cy: 36, w: 50 }, caption: b('4. In the village, officers check land and records. This is how a distant capital reached a farmer.', '4. गाँव में अधिकारी भूमि और लेखा जाँचते हैं। इस तरह दूर की राजधानी किसान तक पहुँचती थी।') },
    ] },
  { id: 'tax', label: b('Harvest share to the state', 'उपज का हिस्सा राज्य को'), desc: b('Revenue in kind, as the texts describe it.', 'ग्रंथों के अनुसार वस्तु-रूप राजस्व।'),
    steps: [
      { hide: ['tribute'], cam: { cx: 232, cy: 36, w: 40 }, caption: b('The harvest is gathered in the village.', 'गाँव में फ़सल इकट्ठी होती है।') },
      { show: ['tribute'], caption: b('A share is set aside for the state. The Arthashastra suggests one-sixth as a normal share, but it is a model, so real rates varied.', 'एक हिस्सा राज्य के लिए अलग रखा जाता है। अर्थशास्त्र सामान्य हिस्सा छठा भाग बताता है, पर यह आदर्श है, इसलिए वास्तविक दरें भिन्न थीं।') },
    ] },
];
export const EMPIRE_SCENE = {
  id: 'empire', no: '02',
  title: b('Running an empire: Maurya and Gupta', 'साम्राज्य का संचालन: मौर्य और गुप्त'),
  kicker: b('Pataliputra and the royal road · about 320 BCE–550 CE (approximate)', 'पाटलिपुत्र और राजकीय मार्ग · लगभग 320 ई.पू.–550 ई. (अनुमानित)'),
  blurb: b('A 300-metre slice from the timber wall and pillared hall of Pataliputra, past Ashoka’s pillar and edict, along the royal road to a village record desk, and on to Gupta gold and a prashasti pillar.', 'पाटलिपुत्र की काष्ठ-प्राचीर और स्तंभ-भवन से, अशोक के स्तंभ और अभिलेख के पास से, राजकीय मार्ग पर गाँव के लेखा-मेज़ तक, और आगे गुप्त स्वर्ण और प्रशस्ति-स्तंभ तक 300 मीटर की झलक।'),
  note: b('Labelled reconstruction compressed from several places and centuries. Dashed ink is imagined; people are imagined; Mauryan and Gupta rule differed and both are shown on one strip.', 'कई स्थानों और सदियों से संपीड़ित चिह्नित पुनर्रचना। बिंदीदार रेखा कल्पित है; लोग कल्पित हैं; मौर्य और गुप्त शासन भिन्न थे, दोनों एक पट्टी पर दिखाए गए हैं।'),
  provenance: 'reconstruction', syllabus: ['T05.C2', 'T05.O2', 'T05.O4'], world: { w: 300, h: 60 },
  layers: [{ id: 'structures', on: true }, { id: 'props', on: true }, { id: 'recon', on: true, toggle: true, label: b('Imagined parts', 'कल्पित भाग') },
    { id: 'tombs', on: true, toggle: true, label: b('Coin hoard below ground', 'भूमि के नीचे सिक्कों का भंडार') }, { id: 'tribute', on: false }, { id: 'inspect', on: false }],
  svg: empireSvg, pins, people, actions, tour: pins.map((p) => p.id),
};
