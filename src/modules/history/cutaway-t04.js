// T04 "Living Cutaways" tab: the three Harappan scenes + a five-question exit check, mounted through the generic cutaway engine.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import * as store from '../../core/store.js';
import { bi, relabelBi, mcq } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import { CITY_SCENE } from './cutaway-harappa.js';
import { PORT_SCENE, FIELD_SCENE } from './cutaway-harappa-trade.js';
import { UR_SCENE } from './cutaway-mesopotamia.js';
import { EGYPT_SCENE, CHINA_SCENE } from './cutaway-egypt-china.js';

const b = (en, hi) => ({ en, hi });
const o = (id, en, hi, why) => ({ id, en, hi, ...(why ? { why } : {}) });
export const T04_SCENES = [CITY_SCENE, PORT_SCENE, FIELD_SCENE, UR_SCENE, EGYPT_SCENE, CHINA_SCENE];
// Opening frame per scene: the main subject fills the stage; the fit button then widens to the whole strip.
const VIEWS = { city: { cx: 112, cy: 34, w: 100 }, port: { cx: 240, cy: 27, w: 100 }, fields: { cx: 75, cy: 36, w: 90 }, ur: { cx: 185, cy: 34, w: 110 }, egypt: { cx: 250, cy: 80, w: 380 }, china: { cx: 115, cy: 34, w: 100 } };
T04_SCENES.forEach((s) => { s.view = VIEWS[s.id]; });

i18n.register({
  'T04.tab.cutaway': b('Living cutaway (L4)', 'जीवंत अनुप्रस्थ-काट (L4)'),
  'T04.cut.h': b('Early civilisations, sliced open', 'प्रारंभिक सभ्यताएँ, कटी हुई'),
  'T04.cut.quiz': b('Check what you learned from the cutaways', 'काट-चित्रों से जो सीखा उसे जाँचें'),
});

/** Nine syllabus-linked checks (T04.O3–O7, C7, C8). Each separates evidence from inference. */
export const CUTAWAY_QUIZ = [
  { id: 'c1', lo: 'T04.O4', stem: b('Which statement about the Great Bath is an inference, not direct evidence?', 'विशाल स्नानागार के बारे में कौन-सा कथन निष्कर्ष है, सीधा प्रमाण नहीं?'), correct: 'b',
    options: [
      o('a', 'A brick tank lined with bitumen was found.', 'डामर की परत वाला ईंट का कुंड मिला।', b('That is something excavated and measured: evidence.', 'यह खुदाई में मिला और नापा गया है: प्रमाण।')),
      o('b', 'It was used for ritual bathing.', 'इसका उपयोग अनुष्ठानिक स्नान के लिए होता था।'),
      o('c', 'It has steps at its ends.', 'इसके सिरों पर सीढ़ियाँ हैं।', b('Steps can be seen and recorded: evidence.', 'सीढ़ियाँ देखी और दर्ज की जा सकती हैं: प्रमाण।')),
    ],
    hint: b('Ask: could an excavator point to it in the ground?', 'पूछें: क्या उत्खननकर्ता इसे ज़मीन में दिखा सकता है?'),
    explain: b('Who used the Great Bath and why cannot be seen in the ruins. “Ritual bathing” is a reasonable suggestion built on the tank’s size and setting, not a recorded fact.', 'विशाल स्नानागार का उपयोग किसने और क्यों किया, यह खंडहरों में दिखता नहीं। “अनुष्ठानिक स्नान” कुंड के आकार और स्थान पर आधारित उचित सुझाव है, दर्ज तथ्य नहीं।') },
  { id: 'c2', lo: 'T04.O4', stem: b('Which finding best supports the idea that parts of the city were planned?', 'कौन-सी खोज इस विचार का सबसे अच्छा समर्थन करती है कि नगर के कुछ भाग योजनाबद्ध थे?'), correct: 'a',
    options: [
      o('a', 'Streets crossing at right angles with covered drains beneath them, and bricks in one proportion.', 'समकोण पर कटती सड़कें, उनके नीचे ढकी नालियाँ और एक ही अनुपात की ईंटें।'),
      o('b', 'A single seal showing a bull.', 'बैल वाली एक मुहर।', b('One seal says nothing about how streets or buildings were laid out.', 'एक मुहर से सड़कों या भवनों की बनावट का कुछ पता नहीं चलता।')),
      o('c', 'The bronze figure of a dancing girl.', 'नर्तकी की काँसे की मूर्ति।', b('A craft object shows skill, not town planning.', 'शिल्प-वस्तु कौशल दिखाती है, नगर-नियोजन नहीं।')),
    ],
    hint: b('Think about things that repeat across the whole town.', 'उन चीज़ों के बारे में सोचें जो पूरे नगर में दोहराई जाती हैं।'),
    explain: b('A grid of streets, drains laid with them, and standard bricks all repeat across the settlement. That pattern is what suggests planning.', 'सड़कों का ग्रिड, उनके साथ बनी नालियाँ और मानक ईंटें पूरी बस्ती में दोहराई जाती हैं। यही पैटर्न योजना का संकेत देता है।') },
  { id: 'c3', lo: 'T04.O5', stem: b('Harappan-type carnelian beads have been found at Ur in Mesopotamia. What can we safely say?', 'उर (मेसोपोटामिया) में हड़प्पा-प्रकार के कार्नेलियन मनके मिले हैं। हम सुरक्षित रूप से क्या कह सकते हैं?'), correct: 'b',
    options: [
      o('a', 'Harappan kings ruled Ur.', 'हड़प्पा के राजा उर पर शासन करते थे।', b('Nothing found shows rule; beads show exchange of goods, not conquest.', 'ऐसा कुछ नहीं मिला जो शासन दिखाए; मनके माल के आदान-प्रदान को दिखाते हैं, विजय को नहीं।')),
      o('b', 'There was contact between the Indus region and Mesopotamia, directly or through middlemen.', 'सिंधु क्षेत्र और मेसोपोटामिया के बीच संपर्क था—सीधे या बिचौलियों के ज़रिए।'),
      o('c', 'We know the exact price and the traders’ names.', 'हमें ठीक दाम और व्यापारियों के नाम पता हैं।', b('Neither the price nor the names are recorded in anything we can read.', 'न दाम और न नाम किसी पढ़ने योग्य चीज़ में दर्ज हैं।')),
    ],
    hint: b('The beads show goods moved. Do they show who moved them?', 'मनके दिखाते हैं कि माल चला। क्या वे दिखाते हैं कि किसने चलाया?'),
    explain: b('The beads, seals and the Mesopotamian records of Meluhha together show contact. Who carried the goods, and how they were paid for, remains unknown.', 'मनके, मुहरें और मेलुहा के मेसोपोटामियाई अभिलेख मिलकर संपर्क दिखाते हैं। माल कौन ढोता था और उसका भुगतान कैसे होता था, यह अज्ञात है।') },
  { id: 'c4', lo: 'T04.O6', stem: b('Which is the best summary of Harappan food habits?', 'हड़प्पा की भोजन-आदतों का सबसे अच्छा सार कौन-सा है?'), correct: 'c',
    options: [
      o('a', 'Everyone ate only wheat bread.', 'सब केवल गेहूँ की रोटी खाते थे।', b('Barley, pulses, rice or millets at some sites, fish, and meat bones all appear in the evidence.', 'प्रमाणों में जौ, दालें, कुछ स्थलों पर चावल या बाजरा-जैसे अनाज, मछली और मांस की हड्डियाँ भी मिलती हैं।')),
      o('b', 'We know exactly what every family ate.', 'हम ठीक जानते हैं कि हर परिवार क्या खाता था।', b('Burnt seeds and bones show what was available on a site, not what each household chose.', 'जले बीज और हड्डियाँ बताते हैं कि स्थल पर क्या उपलब्ध था, हर घर ने क्या चुना यह नहीं।')),
      o('c', 'Food varied by place and household: grains, pulses, fish and meat, with local differences.', 'भोजन स्थान और घर के अनुसार बदलता था: अनाज, दालें, मछली और मांस, स्थानीय अंतर के साथ।'),
    ],
    hint: b('Think about charred seeds, animal bones and fish-hooks together.', 'जले बीज, पशु-हड्डियाँ और मछली के काँटे—तीनों को साथ सोचें।'),
    explain: b('The evidence shows a varied diet that differed from region to region. It cannot tell us the menu of any single family.', 'प्रमाण एक विविध आहार दिखाते हैं जो क्षेत्र-क्षेत्र में अलग था। किसी एक परिवार का आहार वे नहीं बताते।') },
  { id: 'c5', lo: 'T04.O4', stem: b('What does the evidence say about the end of the Harappan cities?', 'हड़प्पा नगरों के अंत के बारे में प्रमाण क्या कहते हैं?'), correct: 'a',
    options: [
      o('a', 'Many cities faded gradually after about 1900 BCE; the causes, such as river change, floods and trade shifts, are debated.', 'लगभग 1900 ई.पू. के बाद अनेक नगर धीरे-धीरे क्षीण हुए; कारण—नदी-परिवर्तन, बाढ़, व्यापार-बदलाव—विवादित हैं।'),
      o('b', 'An invading army destroyed them in one season.', 'एक आक्रमणकारी सेना ने एक ही मौसम में उन्हें नष्ट कर दिया।', b('No evidence of a large battle or mass destruction has been found.', 'किसी बड़े युद्ध या सामूहिक विनाश का प्रमाण नहीं मिला।')),
      o('c', 'Nothing changed at all.', 'कुछ भी नहीं बदला।', b('Many large cities were abandoned or shrank, so change is clear.', 'अनेक बड़े नगर छोड़े गए या सिकुड़ गए, इसलिए परिवर्तन स्पष्ट है।')),
    ],
    hint: b('Does the evidence point to one cause or several?', 'क्या प्रमाण एक कारण दिखाते हैं या कई?'),
    explain: b('Settlements shrank or were left over time and people moved to smaller villages. Scholars weigh several possible causes and agree that none is settled.', 'समय के साथ बस्तियाँ सिकुड़ीं या छोड़ी गईं और लोग छोटे गाँवों में गए। विद्वान कई संभावित कारण तौलते हैं और मानते हैं कि कोई भी तय नहीं।') },
  { id: 'c6', lo: 'T04.O7', stem: b('Which evidence best shows that Mesopotamian temples were economic as well as religious centres?', 'कौन-सा प्रमाण सबसे अच्छा दिखाता है कि मेसोपोटामिया के मंदिर धार्मिक के साथ आर्थिक केंद्र भी थे?'), correct: 'b',
    options: [
      o('a', 'The temple stood on a tall stepped platform.', 'मंदिर ऊँचे सीढ़ीदार चबूतरे पर था।', b('Height shows importance, but not what the temple did with grain and labour.', 'ऊँचाई महत्त्व दिखाती है, पर यह नहीं कि मंदिर अनाज और श्रम का क्या करता था।')),
      o('b', 'Tablets listing barley stored and rations given out to workers by the temple.', 'पट्टिकाएँ जिनमें मंदिर द्वारा रखे गए जौ और श्रमिकों को दिए गए राशन की सूची है।'),
      o('c', 'The god’s name was written on seals.', 'मुहरों पर देवता का नाम लिखा था।', b('A name shows belief, not the temple’s role in storing and giving out food.', 'नाम विश्वास दिखाता है, भोजन के भंडारण और वितरण में मंदिर की भूमिका नहीं।')),
    ],
    hint: b('Look for records of goods going in and out.', 'माल के आने-जाने के अभिलेख खोजें।'),
    explain: b('Ration and storage tablets show temples collecting, storing and distributing food, so priests managed wealth as well as rituals.', 'राशन और भंडारण की पट्टिकाएँ दिखाती हैं कि मंदिर भोजन जमा, भंडारित और वितरित करते थे, इसलिए पुरोहित अनुष्ठानों के साथ संपदा भी सँभालते थे।') },
  { id: 'c7', lo: 'T04.O7', stem: b('What does the workers’ town at Giza suggest about the people who built the pyramids?', 'गीज़ा की श्रमिक-बस्ती पिरामिड बनाने वालों के बारे में क्या संकेत देती है?'), correct: 'a',
    options: [
      o('a', 'Organised Egyptian work teams were housed and fed by the state; most scholars do not read them as mass slaves.', 'संगठित मिस्री श्रम-दलों को राज्य ने बसाया और खिलाया; अधिकांश विद्वान उन्हें सामूहिक दास नहीं मानते।'),
      o('b', 'Hundreds of thousands of slaves were chained to the work.', 'लाखों दास ज़ंजीरों में काम करते थे।', b('Bakeries, breweries and honoured burials point to organised labour, not to a slave camp.', 'बेकरियाँ, शराब-भट्ठियाँ और सम्मानित क़ब्रें संगठित श्रम की ओर इशारा करती हैं, दास-शिविर की ओर नहीं।')),
      o('c', 'The pyramid was built by the king alone.', 'पिरामिड राजा ने अकेले बनाया।', b('Huge numbers of workers and officials were needed; no one person could build it.', 'बहुत-से श्रमिक और अधिकारी आवश्यक थे; कोई अकेला इसे नहीं बना सकता था।')),
    ],
    hint: b('Think about what the bakeries and the workers’ tombs tell us.', 'सोचें कि बेकरियाँ और श्रमिकों की क़ब्रें क्या बताती हैं।'),
    explain: b('The town and its cemetery are evidence; reading the workers as organised, state-supported teams is an inference that most scholars accept. How far they were paid or obliged is still discussed.', 'बस्ती और क़ब्रिस्तान प्रमाण हैं; श्रमिकों को संगठित, राज्य-समर्थित दल मानना निष्कर्ष है जिसे अधिकांश विद्वान स्वीकारते हैं। वे कितने वेतनभोगी या बाध्य थे, इस पर चर्चा जारी है।') },
  { id: 'c8', lo: 'T04.C8', stem: b('Which statement about writing in the early civilisations is correct?', 'प्रारंभिक सभ्यताओं में लेखन के बारे में कौन-सा कथन सही है?'), correct: 'c',
    options: [
      o('a', 'All four scripts, including the Indus script, have been deciphered.', 'सिंधु लिपि सहित चारों लिपियाँ पढ़ी जा चुकी हैं।', b('The Indus script remains undeciphered.', 'सिंधु लिपि अब भी अपठित है।')),
      o('b', 'None of the four civilisations had writing.', 'चारों में से किसी में लेखन नहीं था।', b('Mesopotamia, Egypt and China all left readable writing.', 'मेसोपोटामिया, मिस्र और चीन ने पढ़ने योग्य लेखन छोड़ा है।')),
      o('c', 'Cuneiform, hieroglyphs and Shang oracle-bone script can be read, but the Indus script cannot yet be read.', 'कीलाक्षर, चित्रलिपि और शांग अस्थि-लिपि पढ़ी जा सकती हैं, पर सिंधु लिपि अभी नहीं।'),
    ],
    hint: b('Which one has no key such as the Rosetta Stone?', 'किसके पास रोज़ेटा पत्थर जैसी कोई कुंजी नहीं है?'),
    explain: b('We can read Mesopotamian, Egyptian and Chinese records, so we know much about their rulers and gods. For the Harappans we must rely on objects, buildings and later outside records.', 'हम मेसोपोटामिया, मिस्र और चीन के अभिलेख पढ़ सकते हैं, इसलिए उनके शासकों और देवताओं के बारे में बहुत जानते हैं। हड़प्पावासियों के लिए हमें वस्तुओं, भवनों और बाहर के बाद के अभिलेखों पर निर्भर रहना पड़ता है।') },
  { id: 'c9', lo: 'T04.C8', stem: b('Why are Shang oracle bones valuable to historians?', 'शांग भविष्यवाणी-अस्थियाँ इतिहासकारों के लिए मूल्यवान क्यों हैं?'), correct: 'b',
    options: [
      o('a', 'They prove that the ancestors really answered.', 'वे सिद्ध करती हैं कि पूर्वज सचमुच उत्तर देते थे।', b('They show what people believed and asked, not that the answers came from ancestors.', 'वे दिखाती हैं कि लोग क्या मानते और पूछते थे, यह नहीं कि उत्तर पूर्वजों से आए।')),
      o('b', 'They carry the earliest well-established Chinese writing and show the king consulting his ancestors.', 'उनमें सबसे पुराना सुस्थापित चीनी लेखन है और वे राजा को पूर्वजों से पूछते दिखाती हैं।'),
      o('c', 'They are the only evidence we have of Shang farming.', 'वे शांग खेती का हमारे पास एकमात्र प्रमाण हैं।', b('Farming is also known from tools, fields and plant remains.', 'खेती औज़ारों, खेतों और पौधों के अवशेषों से भी ज्ञात है।')),
    ],
    hint: b('Think about what is written on them and why they were kept.', 'सोचें कि उन पर क्या लिखा है और क्यों रखी गईं।'),
    explain: b('Oracle bones give written evidence of Shang belief and rule, and their script is an ancestor of modern Chinese writing.', 'भविष्यवाणी-अस्थियाँ शांग विश्वास और शासन का लिखित प्रमाण देती हैं, और उनकी लिपि आधुनिक चीनी लेखन की पूर्वज है।') },
];

export function createT04Cutaway(S, persist) {
  S.cut ??= { scene: 'city', read: {}, done: {} };
  S.cut.read ??= {}; S.cut.done ??= {};
  const kit = createCutaway({ scenes: T04_SCENES, state: S.cut, onChange: persist, loId: 'T04.L4' });
  const prog = store.progress('T04'); prog.exit ??= {};
  const quizBox = h('div', { class: 'exit' });
  const qs = CUTAWAY_QUIZ.map((q) => { const e = mcq(q, { done: S.cut.done, onDone: (id, v) => { prog.exit[`T04.L4.cut-${id}`] = v; store.saveProgress(); persist(); } }); quizBox.append(h('div', { class: 'exit-q' }, e)); return e; });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Slice a Harappan city, its port and its fields open. Pan and zoom in metres, read the evidence pins (green = evidence, amber = inference, grey = not known), follow people through a day and run the set pieces.', 'हड़प्पा के एक नगर, उसके बंदरगाह और खेतों को काटकर देखें। मीटर में खिसकाएँ और ज़ूम करें, प्रमाण-पिन पढ़ें (हरा = प्रमाण, पीला = निष्कर्ष, धूसर = ज्ञात नहीं), लोगों के साथ एक दिन चलें और विशेष दृश्य चलाएँ।'), { tag: 'p', cls: 'lead' }),
    kit.el, h('h3', { 'data-k': 'T04.cut.quiz' }, i18n.t('T04.cut.quiz')), quizBox);
  return {
    el, kit,
    enable: () => kit.enable(), disable: () => kit.disable(),
    relabel() { kit.relabel(); qs.forEach((q) => q.relabel()); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
