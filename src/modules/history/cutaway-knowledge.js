// T05 Living Cutaways, scene 03: the quest for knowledge (Nalanda, Takshashila, science, medicine, metallurgy). Reconstruction; people are imagined.
import { DEFS, BG, INK, R, BR, P, L, C, E, G, RECON, POT, spreadPins } from './cutaway-art.js';
import { b, stop, SK, HID, MG, pin, MAN, NCERT, wiki } from './cutaway-t05-common.js';

const UNESCO_NALANDA = { url: 'https://whc.unesco.org/en/list/1502/', label: b('UNESCO: Archaeological Site of Nalanda Mahavihara', 'यूनेस्को: नालंदा महाविहार का पुरातात्त्विक स्थल') };
const UNESCO_TAXILA = { url: 'https://whc.unesco.org/en/list/139/', label: b('UNESCO: Taxila', 'यूनेस्को: तक्षशिला') };
const S_NAL = [NCERT, UNESCO_NALANDA];
const S_TAX = [NCERT, UNESCO_TAXILA];
const S_MATH = [NCERT, wiki('Aryabhata', 'Aryabhata', 'आर्यभट'), wiki('Brahmagupta', 'Brahmagupta', 'ब्रह्मगुप्त')];
const S_MED = [NCERT, wiki('Charaka_Samhita', 'Charaka Samhita', 'चरक संहिता'), wiki('Sushruta_Samhita', 'Sushruta Samhita', 'सुश्रुत संहिता')];

function knowSvg() {
  let s = DEFS + BG(300, 60) + R(0, 0, 300, 60, 'url(#cutSky)') + C(30, 9, 3, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, MG, 300, 20, 'url(#cutDeep)', '') + R(0, MG, 300, 0.4, '#8a9a4a', '') + L(`M0 ${MG}H300`, INK);
  const surv = [], rec = [], props = [], under = [];
  // Nalanda: brick monastery with cells round a courtyard (surviving brick walls to ~1.8 m), lecture hall, library; upper storeys reconstructed
  surv.push(BR(10, 38.2, 74, 1.8), BR(10, 36.4, 1, 3.6), BR(83, 36.4, 1, 3.6));
  [[14, 8], [24, 8], [34, 8], [58, 8], [68, 8], [78, 5]].forEach(([x, w]) => surv.push(BR(x, 36.8, 0.8, 3.2)));
  rec.push(BR(10, 30, 74, 6.4, 'url(#cutBrick)', RECON), ...[18, 28, 38, 62, 72].map((x) => R(x, 32, 1.6, 2.4, '#f1e0b8', SK + ' stroke-width=".6"')), R(8.6, 29.2, 76.8, 0.8, '#8b5a2b', RECON));
  props.push(R(46, 37, 10, 3, '#cdb27c', SK), MAN(49, MG, '#c0392b', 0.9), MAN(52, MG, '#c0392b', 0.9), MAN(54.2, MG, '#c0392b', 0.9), MAN(47.4, MG - 0.2, '#b8860b', 1));
  // library: tall brick building with shelves of palm-leaf bundles (contents unknown)
  surv.push(BR(88, 36.5, 22, 3.5, 'url(#cutBrick)')); rec.push(BR(88, 27, 22, 9.5, 'url(#cutBrick)', RECON), P([[86.5, 27], [99, 22.4], [111.5, 27]], '#a8743c', RECON));
  props.push(...[90, 94.4, 98.8, 103.2, 107.6].map((x) => R(x, 37.4, 3, 1.1, '#c9b27a', SK + ' stroke-width=".6"')));
  // Takshashila: scattered teachers' houses and a stupa (Dharmarajika); a pupil under a tree
  surv.push(BR(130, 33, 12, 7, 'url(#cutMud)'), P([[130, 33], [136, 26], [142, 33]], '#c9b27a', SK));
  props.push(P([[131, 33], [136, 28.4], [141, 33]], '#e9dcbc', ''), E(150, 33, 5, 4, '#5f8a3c', 'stroke-width=".7"'), R(149.6, 34, 0.8, 6, '#6b4a2a', ''), MAN(145, MG, '#8b5a2b', 0.9), MAN(147.6, MG, '#556b2f', 0.9));
  // Delhi Iron Pillar (~7 m tall) with ancient foundation
  props.push(R(174.8, 33, 0.8, 7, '#5b6168', SK + ' stroke-width=".6"'), E(175.2, 32.6, 1, 0.5, '#5b6168', 'stroke-width=".6"'));
  under.push(R(173, MG, 4.4, 1.6, '#9b9585', SK + ' stroke-width=".6"'));
  // Observatory-like study platform with a gnomon (shadow measuring) for astronomy
  props.push(R(194, 38.4, 18, 1.6, 'url(#cutMud)', SK), R(202.8, 32.4, 0.4, 6, '#6b4a2a', ''), L('M203 32.6L210 38.2', INK, 'stroke-dasharray=".8 .8" stroke-width=".7"'), MAN(197, MG - 1.6, '#6b5b95', 0.9));
  // physician's house with herbs + surgery table
  props.push(R(222, 36.4, 20, 3.6, '#cdb27c', SK), P([[221, 36.4], [232, 32.4], [243, 36.4]], '#a8743c', ''), R(228, 38.6, 5, 0.6, '#8b5a2b', SK), MAN(226, MG, '#e8e0cf', 0.9), MAN(236, MG, '#f1e7d0', 0.9));
  props.push(...[245, 247, 249].map((x, i) => `<path d="M${x} ${MG}v-${2.4 + i * 0.5}M${x - 0.7} ${MG - 1.8 - i * 0.5}l.7-.8.7.8" stroke="#3b7a3b" stroke-width=".5" fill="none"/>`));
  // grammarian and manuscripts: palm-leaf bundle + birch bark
  props.push(R(262, 38.6, 18, 1.4, '#a8743c', SK), ...[263, 265.4, 267.8, 270.2].map((x) => R(x, 38.1, 2.2, 0.5, '#d8c690', SK + ' stroke-width=".5"')), MAN(284, MG, '#8b5a2b', 0.9));
  s += G('structures', surv.join('')) + G('props', props.join('')) + G('tombs', under.join('')) + G('recon', rec.join(''));
  s += G('debate', MAN(58, MG, '#c0392b', 0.9) + MAN(60.2, MG, '#c0392b', 0.9), HID) + G('shadow', L('M203 32.6L214 38.2', '#b8860b', 'stroke-width="1.4"'), HID);
  return s;
}
const pins = [
  pin('nalanda', 1, 45, 34, 90, 'evidence', 'T05.C3', ['Nalanda Mahavihara', 'नालंदा महाविहार'],
    ['Evidence: excavations at Nalanda in Bihar reveal rows of brick monastic cells round courtyards, temples and stupas, built and rebuilt from about the 5th century CE to the 12th century CE. Teachers and students lived and studied here. The upper floors are lost, so the second storey here is reconstruction.', 'प्रमाण: बिहार में नालंदा की खुदाई में आँगनों के चारों ओर ईंट के भिक्षु-कक्षों की पंक्तियाँ, मंदिर और स्तूप मिले हैं, जो लगभग पाँचवीं से बारहवीं शताब्दी ई. तक बने और पुनर्निर्मित हुए। यहाँ गुरु और विद्यार्थी रहकर पढ़ते थे। ऊपरी मंज़िलें नष्ट हो गई हैं, इसलिए यहाँ की दूसरी मंज़िल पुनर्रचना है।'],
    ['Brick mahavihara · c. 5th–12th c. CE', 'ईंट का महाविहार · लगभग 5वीं–12वीं शताब्दी ई.'], S_NAL),
  pin('debate', 2, 51, 38, 30, 'inference', 'T05.C3', ['Teaching by debate', 'शास्त्रार्थ द्वारा शिक्षण'],
    ['Chinese pilgrims Xuanzang (who stayed about 637–642 CE) and Yijing (later in the 7th century) wrote about Nalanda: discussion and debate were part of study, and several subjects were taught besides Buddhist thought. These are visitors’ accounts, written with admiration, so historians read them alongside the ruins.', 'चीनी तीर्थयात्री ह्वेनसांग (लगभग 637–642 ई. में ठहरे) और इत्सिंग (सातवीं शताब्दी के उत्तरार्ध में) ने नालंदा के बारे में लिखा: अध्ययन में चर्चा और शास्त्रार्थ शामिल थे और बौद्ध दर्शन के अलावा कई विषय पढ़ाए जाते थे। ये प्रशंसा-भरे आगंतुकों के विवरण हैं, इसलिए इतिहासकार इन्हें खंडहरों के साथ पढ़ते हैं।'],
    ['Pilgrim accounts: Xuanzang, Yijing', 'तीर्थयात्रियों के विवरण: ह्वेनसांग, इत्सिंग'], S_NAL),
  pin('library', 3, 99, 30, 50, 'unknown', 'T05.C3', ['The library: how much do we know?', 'पुस्तकालय: हम कितना जानते हैं?'],
    ['Later traditions say Nalanda had a great library in several buildings, and that many manuscripts were lost when the site was destroyed in the late 12th century. The details, such as the size of the collection, come from later sources and are uncertain. Nothing of the manuscripts survives on site, so the shelves here are a guess.', 'बाद की परंपराएँ कहती हैं कि नालंदा में कई भवनों वाला बड़ा पुस्तकालय था और 12वीं शताब्दी के अंत में स्थल के नष्ट होने पर बहुत-सी पांडुलिपियाँ खो गईं। संग्रह के आकार जैसे विवरण बाद के स्रोतों से आते हैं और अनिश्चित हैं। स्थल पर पांडुलिपियों का कुछ नहीं बचा, इसलिए यहाँ की अलमारियाँ अनुमान हैं।'],
    ['Library: later tradition, scant evidence', 'पुस्तकालय: बाद की परंपरा, कम प्रमाण'], S_NAL),
  pin('taxila', 4, 138, 30, 50, 'evidence', 'T05.C3', ['Takshashila (Taxila)', 'तक्षशिला'],
    ['Evidence: Taxila, in present-day Pakistan, was a city on trade routes with monasteries, stupas and houses, now a UNESCO World Heritage site. Later stories describe teachers who took pupils one-to-one in many subjects there. Taxila shows learning spread through teachers and towns, not just one big institution.', 'प्रमाण: तक्षशिला, वर्तमान पाकिस्तान में, व्यापार-मार्गों पर बसा नगर था जहाँ विहार, स्तूप और घर थे, और अब यूनेस्को विश्व धरोहर स्थल है। बाद की कथाएँ बताती हैं कि वहाँ गुरु विद्यार्थियों को अनेक विषय व्यक्तिगत रूप से सिखाते थे। तक्षशिला दिखाता है कि ज्ञान केवल एक बड़ी संस्था से नहीं, गुरुओं और नगरों से फैलता था।'],
    ['Learning in towns, with teachers', 'नगरों में गुरुओं के साथ शिक्षा'], S_TAX),
  pin('zero', 5, 200, 36, 40, 'evidence', 'T05.C3', ['Zero and place value', 'शून्य और स्थानमान'],
    ['Evidence: Indian mathematicians developed a decimal place-value system with a symbol for zero. Brahmagupta’s Brahmasphutasiddhanta (628 CE) gives rules for working with zero. The Bakhshali manuscript uses a zero dot, and a 2017 radiocarbon study dated parts of it earlier than expected, but its dating is still discussed. These numerals later spread through the Arab world to Europe.', 'प्रमाण: भारतीय गणितज्ञों ने शून्य के प्रतीक के साथ दशमलव स्थानमान प्रणाली विकसित की। ब्रह्मगुप्त का ब्रह्मस्फुटसिद्धांत (628 ई.) शून्य के साथ गणना के नियम देता है। बख़्शाली पांडुलिपि में शून्य का बिंदु है, और 2017 के रेडियोकार्बन अध्ययन ने उसके कुछ भाग को अपेक्षा से पहले का बताया, पर उसकी तिथि पर अब भी चर्चा है। ये अंक बाद में अरब जगत होते हुए यूरोप पहुँचे।'],
    ['Zero · place value · Brahmagupta 628 CE', 'शून्य · स्थानमान · ब्रह्मगुप्त 628 ई.'], S_MATH),
  pin('aryabhata', 6, 204, 34, 30, 'evidence', 'T05.C3', ['Aryabhata and the sky', 'आर्यभट और आकाश'],
    ['Aryabhata wrote the Aryabhatiya in 499 CE. He gave a value of pi close to 3.1416 and explained eclipses by the shadows of Earth and Moon rather than by a demon. He also suggested that the Earth rotates, an idea not accepted by all later scholars. Observation with a simple gnomon (shadow stick) is how such work often began.', 'आर्यभट ने 499 ई. में आर्यभटीय लिखा। उन्होंने पाई का मान लगभग 3.1416 दिया और ग्रहणों की व्याख्या राक्षस से नहीं, पृथ्वी और चंद्रमा की छाया से की। उन्होंने पृथ्वी के घूमने का भी सुझाव दिया, जिसे सभी बाद के विद्वानों ने स्वीकार नहीं किया। साधारण शंकु (छाया-दंड) से अवलोकन ऐसे काम की प्रायः शुरुआत थी।'],
    ['Aryabhatiya · 499 CE · eclipses explained', 'आर्यभटीय · 499 ई. · ग्रहणों की व्याख्या'], S_MATH),
  pin('iron', 7, 175, 34, 24, 'evidence', 'T05.C3', ['The Iron Pillar of Delhi', 'दिल्ली का लौह-स्तंभ'],
    ['Evidence: a wrought-iron pillar about 7 m tall and several tonnes in weight stands in Delhi’s Qutb complex. It carries a Sanskrit inscription naming a king “Chandra”, often linked to Chandragupta II (c. 4th–5th c. CE), and has resisted rust unusually well. A thin protective layer, phosphorus-rich iron and dry climate are the usual explanations. It shows advanced iron-working.', 'प्रमाण: दिल्ली के कुतुब परिसर में लगभग 7 मीटर ऊँचा और कई टन वज़नी पिटवाँ लोहे का स्तंभ खड़ा है। उस पर “चंद्र” नामक राजा का संस्कृत अभिलेख है, जिसे प्रायः चंद्रगुप्त द्वितीय (लगभग 4थी–5वीं शताब्दी ई.) से जोड़ा जाता है, और यह असामान्य रूप से कम जंग खाया है। पतली सुरक्षात्मक परत, फ़ॉस्फ़ोरस-युक्त लोहा और शुष्क जलवायु सामान्य व्याख्याएँ हैं। यह उन्नत लौह-शिल्प दिखाता है।'],
    ['Corrosion-resistant iron · c. 4th–5th c. CE', 'जंग-रोधी लोहा · लगभग 4थी–5वीं शताब्दी ई.'], [NCERT, wiki('Iron_pillar_of_Delhi', 'Iron pillar of Delhi', 'दिल्ली का लौह-स्तंभ')]),
  pin('medicine', 8, 232, 36, 40, 'evidence', 'T05.C3', ['Charaka and Sushruta', 'चरक और सुश्रुत'],
    ['The Charaka Samhita is a major text of medicine (diagnosis, diet, drugs), and the Sushruta Samhita describes surgery, instruments and training. Their exact dates are debated, with ranges spanning centuries around the early centuries CE, and both texts were revised over time. They are part of Ayurveda, an Indian knowledge system still studied today.', 'चरक संहिता चिकित्सा (निदान, आहार, औषधि) का प्रमुख ग्रंथ है और सुश्रुत संहिता शल्य-चिकित्सा, उपकरणों और प्रशिक्षण का वर्णन करती है। इनकी सटीक तिथियों पर बहस है, अनुमान ईसा की आरंभिक शताब्दियों के आसपास कई सदियों में फैले हैं, और दोनों ग्रंथ समय के साथ संशोधित हुए। ये आयुर्वेद का भाग हैं, जो आज भी पढ़ाई जाने वाली भारतीय ज्ञान-प्रणाली है।'],
    ['Ayurveda: medicine and surgery', 'आयुर्वेद: चिकित्सा और शल्य-चिकित्सा'], S_MED),
  pin('panini', 9, 270, 36, 30, 'evidence', 'T05.C3', ['Panini’s grammar', 'पाणिनि का व्याकरण'],
    ['Panini’s Ashtadhyayi, a Sanskrit grammar of nearly 4,000 short rules, is a landmark of precise, rule-based description of a language. Its date is debated, often placed around the 5th–4th century BCE. It was memorised and handed down, and still shapes how Sanskrit is taught.', 'पाणिनि की अष्टाध्यायी, लगभग 4,000 संक्षिप्त सूत्रों वाला संस्कृत व्याकरण, किसी भाषा के सटीक, नियम-आधारित वर्णन का मील का पत्थर है। इसकी तिथि पर बहस है, प्रायः 5वीं–4थी शताब्दी ई.पू. मानी जाती है। इसे कंठस्थ कर आगे बढ़ाया गया और आज भी संस्कृत-शिक्षण को आकार देता है।'],
    ['Ashtadhyayi: rules for a language', 'अष्टाध्यायी: भाषा के नियम'], [NCERT, wiki('P%C4%81%E1%B9%87ini', 'Panini', 'पाणिनि')]),
  pin('manuscripts', 10, 270, 38.8, 30, 'evidence', 'T05.C3', ['Palm leaf and birch bark', 'ताड़पत्र और भोजपत्र'],
    ['Knowledge was copied by hand on palm leaves in the south and east and on birch bark in the north (the Gilgit manuscripts are an example). They decay in damp air, so most early manuscripts are lost and only copies of copies survive. This is why oral memory and copying mattered so much.', 'ज्ञान को हाथ से दक्षिण और पूर्व में ताड़पत्रों पर और उत्तर में भोजपत्र पर उतारा गया (गिलगित पांडुलिपियाँ एक उदाहरण हैं)। नम हवा में ये नष्ट हो जाती हैं, इसलिए अधिकतर प्रारंभिक पांडुलिपियाँ खो गईं और केवल नक़लों की नक़लें बची हैं। इसीलिए मौखिक स्मृति और नक़ल का इतना महत्त्व था।'],
    ['Manuscripts: copies of copies', 'पांडुलिपियाँ: नक़लों की नक़लें'], [NCERT, wiki('Manuscript', 'Manuscripts', 'पांडुलिपियाँ')]),
  pin('monk', 11, 76, 38, 40, 'inference', 'T05.C3', ['Who could study here?', 'यहाँ कौन पढ़ सकता था?'],
    ['Records and the size of the buildings suggest thousands of monks and students, but the numbers given by travellers are rounded and cannot be checked. Large monasteries were supported by royal gifts and village revenues granted to them. Learning like this depended on rulers, donors and merchants, not only on teachers.', 'अभिलेख और भवनों का आकार हज़ारों भिक्षुओं और विद्यार्थियों का संकेत देते हैं, पर यात्रियों की दी संख्याएँ गोल हैं और जाँची नहीं जा सकतीं। बड़े विहारों को राजकीय दान और उन्हें अनुदान में मिले गाँवों की आय से सहारा मिलता था। ऐसी शिक्षा शासकों, दानदाताओं और व्यापारियों पर निर्भर थी, केवल गुरुओं पर नहीं।'],
    ['Learning needed patrons', 'शिक्षा को संरक्षकों की ज़रूरत थी'], S_NAL),
  pin('why', 12, 150, 18, 300, 'inference', 'T05.O3', ['Why knowledge travelled', 'ज्ञान क्यों फैला'],
    ['Pilgrims, merchants, monks and teachers carried ideas along roads and sea routes. Indian numerals, medicine and Buddhist texts reached Central Asia, China and South-East Asia; Greek and Persian ideas also reached India. Tracing who learned from whom is often hard and sometimes debated.', 'तीर्थयात्री, व्यापारी, भिक्षु और गुरु विचारों को सड़कों और समुद्री मार्गों से ले गए। भारतीय अंक, चिकित्सा और बौद्ध ग्रंथ मध्य एशिया, चीन और दक्षिण-पूर्व एशिया पहुँचे; यूनानी और फ़ारसी विचार भी भारत आए। किसने किससे सीखा, यह पता लगाना अक्सर कठिन और कभी-कभी विवादित होता है।'],
    ['Ideas travel with people and goods', 'विचार लोगों और माल के साथ चलते हैं'], S_NAL),
];
spreadPins(pins, 300);
const people = [
  { id: 'student', name: b('Student (imagined)', 'विद्यार्थी (काल्पनिक)'), role: b('A young monk-student at Nalanda', 'नालंदा का युवा भिक्षु-विद्यार्थी'), color: '#c0392b', speed: 6,
    stops: [stop(30, MG, 'Dawn', 'भोर', 'He recites a lesson aloud in his cell. Memory mattered because books were rare.', 'वह अपने कक्ष में पाठ ज़ोर से दोहराता है। पुस्तकें दुर्लभ थीं इसलिए स्मृति महत्त्वपूर्ण थी।', 'T05.C3'),
      stop(51, MG, 'Midday', 'मध्याह्न', 'He joins a debate in the hall and must defend his argument with reason.', 'वह सभागार में शास्त्रार्थ में शामिल होता है और तर्क से अपना पक्ष रखता है।', 'T05.C3'),
      stop(99, MG, 'Evening', 'शाम', 'He copies a text on palm leaf. Copying kept ideas alive.', 'वह ताड़पत्र पर एक ग्रंथ की प्रतिलिपि बनाता है। नक़ल से विचार जीवित रहे।', 'T05.C3')] },
  { id: 'pilgrim', name: b('Pilgrim (imagined)', 'तीर्थयात्री (काल्पनिक)'), role: b('A visitor like Xuanzang, from China', 'ह्वेनसांग जैसा चीन से आया यात्री'), color: '#b8860b', speed: 7,
    stops: [stop(24, MG, 'Arrival', 'आगमन', 'He arrives after years on the road, carrying a list of texts he hopes to copy.', 'वह वर्षों की यात्रा के बाद आता है, उसके पास उन ग्रंथों की सूची है जिनकी वह प्रतिलिपि चाहता है।', 'T05.O3'),
      stop(51, MG, 'Noon', 'दोपहर', 'He watches the debate. Later he will write about it in his travel account.', 'वह शास्त्रार्थ देखता है। बाद में वह इसके बारे में अपने यात्रा-वृत्तांत में लिखेगा।', 'T05.C3'),
      stop(99, MG, 'Evening', 'शाम', 'He packs manuscripts to carry home. Knowledge travelled in a traveller’s luggage.', 'वह घर ले जाने के लिए पांडुलिपियाँ बाँधता है। ज्ञान यात्री के सामान में चलता था।', 'T05.O3')] },
  { id: 'astronomer', name: b('Astronomer (imagined)', 'खगोलशास्त्री (काल्पनिक)'), role: b('An observer who measures shadows', 'छाया मापने वाला प्रेक्षक'), color: '#6b5b95', speed: 5,
    stops: [stop(197, MG - 1.6, 'Morning', 'सुबह', 'He marks the gnomon’s shadow to follow the sun through the year.', 'वह वर्ष भर सूर्य का पीछा करने के लिए शंकु की छाया अंकित करता है।', 'T05.C3'),
      stop(176, MG, 'Noon', 'दोपहर', 'He passes the iron pillar and admires the smith’s skill.', 'वह लौह-स्तंभ के पास से गुज़रता है और लोहार के कौशल की सराहना करता है।', 'T05.C3'),
      stop(230, MG, 'Evening', 'शाम', 'At the physician’s house he hears of a method for setting bones.', 'वैद्य के घर वह हड्डी जोड़ने की एक विधि के बारे में सुनता है।', 'T05.C3')] },
];
const actions = [
  { id: 'shadow', label: b('Measure a shadow', 'छाया मापें'), desc: b('How a gnomon helps astronomy.', 'शंकु खगोल में कैसे सहायक है।'),
    steps: [
      { hide: ['shadow'], cam: { cx: 204, cy: 36, w: 30 }, caption: b('1. A vertical stick (gnomon) is set up on a level platform.', '1. समतल मंच पर एक सीधा दंड (शंकु) खड़ा किया जाता है।') },
      { show: ['shadow'], caption: b('2. Its shadow length changes through the day and the year. Marking it lets observers track the sun and fix the seasons.', '2. उसकी छाया की लंबाई दिन और वर्ष भर बदलती है। उसे अंकित कर प्रेक्षक सूर्य की गति देखते और ऋतुएँ तय करते हैं।') },
    ] },
  { id: 'debate', label: b('Join the debate', 'शास्त्रार्थ में शामिल हों'), desc: b('Learning by argument.', 'तर्क द्वारा सीखना।'),
    steps: [
      { hide: ['debate'], cam: { cx: 52, cy: 35, w: 36 }, caption: b('1. A teacher states a position in the hall.', '1. गुरु सभागार में एक पक्ष रखते हैं।') },
      { show: ['debate'], caption: b('2. Challengers question the argument. Pilgrims describe such debates as a central part of study.', '2. प्रतिपक्षी तर्क पर प्रश्न करते हैं। तीर्थयात्री ऐसे शास्त्रार्थों को अध्ययन का केंद्रीय भाग बताते हैं।') },
    ] },
];
export const KNOW_SCENE = {
  id: 'knowledge', no: '03',
  title: b('The quest for knowledge', 'ज्ञान की खोज'),
  kicker: b('Nalanda, Taxila and the knowledge traditions · about 500 BCE–1200 CE (approximate)', 'नालंदा, तक्षशिला और ज्ञान-परंपराएँ · लगभग 500 ई.पू.–1200 ई. (अनुमानित)'),
  blurb: b('A 300-metre slice through a monastic university, a Taxila teacher’s house, the Iron Pillar, a shadow-measuring platform, a physician’s home and manuscripts below ground. Separate what ruins show from what travellers and later stories say.', 'एक विहार-विश्वविद्यालय, तक्षशिला के गुरु के घर, लौह-स्तंभ, छाया मापने के मंच, वैद्य के घर और भूमि के नीचे पांडुलिपियों से होकर 300 मीटर की झलक। अलग करें कि खंडहर क्या दिखाते हैं और यात्री व बाद की कथाएँ क्या कहती हैं।'),
  note: b('Labelled reconstruction compressed from several places and centuries. Dashed ink is imagined; people are imagined; dates of several texts are debated.', 'कई स्थानों और सदियों से संपीड़ित चिह्नित पुनर्रचना। बिंदीदार रेखा कल्पित है; लोग कल्पित हैं; कई ग्रंथों की तिथियाँ विवादित हैं।'),
  provenance: 'reconstruction', syllabus: ['T05.C3', 'T05.O3', 'T05.O4'], world: { w: 300, h: 60 },
  layers: [{ id: 'structures', on: true }, { id: 'props', on: true }, { id: 'recon', on: true, toggle: true, label: b('Imagined parts', 'कल्पित भाग') },
    { id: 'tombs', on: true, toggle: true, label: b('Foundations below ground', 'भूमि के नीचे नींव') }, { id: 'debate', on: false }, { id: 'shadow', on: false }],
  svg: knowSvg, pins, people, actions, tour: pins.map((p) => p.id),
};
