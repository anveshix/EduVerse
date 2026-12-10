// T05 "Living Cutaways" tab: four scenes mapped to the four 2026-27 syllabus strands + a nine-question exit check, via the generic engine.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import * as store from '../../core/store.js';
import { bi, relabelBi, mcq } from '../../components/widgets.js';
import { createCutaway } from '../../components/cutaway-kit.js';
import { VEDIC_SCENE } from './cutaway-vedic.js';
import { EMPIRE_SCENE } from './cutaway-empire.js';
import { KNOW_SCENE } from './cutaway-knowledge.js';
import { TRADE_SCENE } from './cutaway-trade.js';

const b = (en, hi) => ({ en, hi });
const o = (id, en, hi, why) => ({ id, en, hi, ...(why ? { why } : {}) });
export const T05_SCENES = [VEDIC_SCENE, EMPIRE_SCENE, KNOW_SCENE, TRADE_SCENE];
const VIEWS = { vedic: { cx: 150, cy: 30, w: 130 }, empire: { cx: 100, cy: 30, w: 120 }, knowledge: { cx: 70, cy: 30, w: 120 }, trade: { cx: 80, cy: 30, w: 120 } };
T05_SCENES.forEach((s) => { s.view = VIEWS[s.id]; });

i18n.register({
  'T05.tab.cutaway': b('Living cutaway (L2)', 'जीवंत अनुप्रस्थ-काट (L2)'),
  'T05.cut.h': b('State and society, sliced open', 'राज्य और समाज, कटे हुए'),
  'T05.cut.quiz': b('Check what you learned from the cutaways', 'काट-चित्रों से जो सीखा उसे जाँचें'),
});

/** Nine syllabus-linked checks (T05.C1–C4, O1–O4). Each separates evidence from inference or tests a source. */
export const T05_CUTAWAY_QUIZ = [
  { id: 'c1', lo: 'T05.C1', stem: b('Why do we know so little about Vedic houses and villages?', 'हम वैदिक घरों और गाँवों के बारे में इतना कम क्यों जानते हैं?', ),
    correct: 'b',
    options: [
      o('a', 'People then did not live in houses.', 'तब लोग घरों में नहीं रहते थे।', b('We have no reason to think so; hearths and post-holes point to dwellings.', 'ऐसा मानने का कोई कारण नहीं; चूल्हे और खंभों के गड्ढे आवास दिखाते हैं।')),
      o('b', 'Wood, bamboo and thatch rot away, leaving only post-holes and pots.', 'लकड़ी, बाँस और फूस सड़ जाते हैं, केवल खंभों के गड्ढे और बर्तन बचते हैं।'),
      o('c', 'The Vedas describe every house in detail.', 'वेद हर घर का विस्तार से वर्णन करते हैं।', b('The hymns are poetry and rituals, not building plans.', 'सूक्त काव्य और अनुष्ठान हैं, भवन-योजनाएँ नहीं।')),
    ],
    hint: b('Think about which materials survive in soil.', 'सोचें कि मिट्टी में कौन-सी सामग्री बचती है।'),
    explain: b('Perishable materials leave faint traces, so reconstructions of Vedic huts are guesses built on post-holes and descriptions.', 'नश्वर सामग्री बहुत हल्के निशान छोड़ती है, इसलिए वैदिक झोपड़ियों की पुनर्रचना खंभों के गड्ढों और विवरणों पर आधारित अनुमान है।') },
  { id: 'c2', lo: 'T05.C1', stem: b('The sabha and samiti are best described as:', 'सभा और समिति को सबसे अच्छी तरह कैसे वर्णित किया जा सकता है?'),
    correct: 'c',
    options: [
      o('a', 'Modern-style parliaments with elections and written rules.', 'चुनावों और लिखित नियमों वाली आधुनिक शैली की संसदें।', b('The texts do not describe elections or written constitutions of this kind.', 'ग्रंथ इस प्रकार के चुनावों या लिखित संविधानों का वर्णन नहीं करते।')),
      o('b', 'Armies led by the purohita.', 'पुरोहित के नेतृत्व वाली सेनाएँ।', b('The senani led the army; the purohita was a priest.', 'सेना का नेतृत्व सेनानी करता था; पुरोहित धार्मिक कार्य करता था।')),
      o('c', 'Bodies in the texts that advised or checked a ruler, though how they worked is unclear.', 'ग्रंथों में ऐसी संस्थाएँ जो शासक को सलाह देती या उस पर अंकुश रखती थीं, यद्यपि उनकी कार्यप्रणाली अस्पष्ट है।'),
    ],
    hint: b('Poetry gives names, not procedures.', 'काव्य नाम देता है, प्रक्रियाएँ नहीं।'),
    explain: b('We know the names and some roles, but not membership, powers or procedure, so claims of a “Vedic democracy” go beyond the evidence.', 'हम नाम और कुछ भूमिकाएँ जानते हैं, पर सदस्यता, शक्तियाँ या प्रक्रिया नहीं, इसलिए “वैदिक लोकतंत्र” के दावे प्रमाणों से आगे जाते हैं।') },
  { id: 'c3', lo: 'T05.C2', stem: b('Ashoka’s rock and pillar edicts are valuable because they are:', 'अशोक के शिला और स्तंभ अभिलेख मूल्यवान हैं क्योंकि वे:'),
    correct: 'a',
    options: [
      o('a', 'Contemporary words of the ruler, but they show only what he wished to say.', 'शासक के समकालीन शब्द हैं, पर केवल वही दिखाते हैं जो वे कहना चाहते थे।'),
      o('b', 'Neutral records of what every citizen thought.', 'हर नागरिक की सोच के निष्पक्ष अभिलेख हैं।', b('They give the ruler’s side; ordinary people left no such record.', 'वे शासक का पक्ष देते हैं; आम लोगों ने ऐसा कोई अभिलेख नहीं छोड़ा।')),
      o('c', 'Written by Megasthenes.', 'मेगस्थनीज़ द्वारा लिखे गए हैं।', b('Megasthenes was a Greek envoy; the edicts are Ashoka’s own.', 'मेगस्थनीज़ यूनानी राजदूत था; अभिलेख अशोक के अपने हैं।')),
    ],
    hint: b('Ask who made the source, and for whom.', 'पूछें कि स्रोत किसने, किसके लिए बनाया।'),
    explain: b('A royal inscription is strong evidence of policy and self-image, and weaker evidence of how far people followed it.', 'राजकीय अभिलेख नीति और स्व-छवि का मज़बूत प्रमाण है, पर लोगों ने उसे कितना माना इसका कमज़ोर प्रमाण।') },
  { id: 'c4', lo: 'T05.C2', stem: b('How should a historian use the Arthashastra for the Mauryan state?', 'मौर्य राज्य के लिए इतिहासकार को अर्थशास्त्र का उपयोग कैसे करना चाहिए?'),
    correct: 'c',
    options: [
      o('a', 'As an exact description of what Chandragupta did each year.', 'चंद्रगुप्त ने हर वर्ष क्या किया, उसके सटीक वर्णन के रूप में।', b('It is a manual of how rulers should act, and its date and authorship are debated.', 'यह शासकों के कर्तव्य की पुस्तिका है और इसकी तिथि और लेखक पर बहस है।')),
      o('b', 'Not at all, because it has no information about government.', 'बिल्कुल नहीं, क्योंकि उसमें शासन की कोई जानकारी नहीं।', b('It has a lot on administration, which is why it matters.', 'उसमें प्रशासन पर बहुत जानकारी है, इसीलिए वह महत्त्वपूर्ण है।')),
      o('c', 'As a guide to ideas of statecraft, cross-checked with edicts, finds and other texts, since its date is debated.', 'राज्य-नीति के विचारों की मार्गदर्शिका के रूप में, अभिलेखों, खोजों और अन्य ग्रंथों से जाँचकर, क्योंकि इसकी तिथि पर बहस है।'),
    ],
    hint: b('A manual says what should happen, not always what did.', 'पुस्तिका बताती है क्या होना चाहिए, हमेशा यह नहीं कि क्या हुआ।'),
    explain: b('Prescriptive texts and recorded practice must be compared; where both agree, the case is stronger.', 'आदर्श-ग्रंथों और दर्ज व्यवहार की तुलना ज़रूरी है; जहाँ दोनों मेल खाएँ वहाँ तर्क मज़बूत होता है।') },
  { id: 'c5', lo: 'T05.O4', stem: b('Which feature of Gupta-age and later rule does the picture of copper-plate land grants best illustrate?', 'ताम्रपत्र भूमि-अनुदान का चित्र गुप्त-काल और बाद के शासन की किस विशेषता को सबसे अच्छा दिखाता है?'),
    correct: 'b',
    options: [
      o('a', 'A single ruler who owned every field directly and collected every tax.', 'एक ही शासक जो हर खेत का सीधा मालिक था और हर कर वसूलता था।', b('Grants shared revenue and power with others.', 'अनुदान राजस्व और सत्ता दूसरों के साथ बाँटते थे।')),
      o('b', 'Rights over land and its income passing to Brahmanas, temples and local lords alongside kings.', 'भूमि और उसकी आय पर अधिकार राजाओं के साथ ब्राह्मणों, मंदिरों और स्थानीय सामंतों को जाना।'),
      o('c', 'The end of farming.', 'खेती का अंत।', b('Land grants often encouraged farming of new land.', 'भूमि-अनुदान प्रायः नई भूमि पर खेती को बढ़ावा देते थे।')),
    ],
    hint: b('Who gains the income from granted land?', 'अनुदान में दी गई भूमि की आय किसे मिलती है?'),
    explain: b('Land grants help explain how local power and temple wealth grew, a continuity that shaped later Indian states.', 'भूमि-अनुदान समझाते हैं कि स्थानीय सत्ता और मंदिरों की संपदा कैसे बढ़ी, यह निरंतरता बाद के भारतीय राज्यों को आकार देती रही।') },
  { id: 'c6', lo: 'T05.C3', stem: b('Which statement about the library of Nalanda is the most careful?', 'नालंदा के पुस्तकालय के बारे में सबसे सावधान कथन कौन-सा है?'),
    correct: 'a',
    options: [
      o('a', 'Later traditions describe a large library, but details such as its size are uncertain and little survives on site.', 'बाद की परंपराएँ बड़े पुस्तकालय का वर्णन करती हैं, पर उसके आकार जैसे विवरण अनिश्चित हैं और स्थल पर बहुत कम बचा है।'),
      o('b', 'It held exactly nine million manuscripts.', 'उसमें ठीक नब्बे लाख पांडुलिपियाँ थीं।', b('Such exact figures are not supported by evidence.', 'ऐसी सटीक संख्याओं का प्रमाण नहीं है।')),
      o('c', 'It never existed.', 'वह कभी था ही नहीं।', b('Texts and the scale of the site suggest book collections, though details are unknown.', 'ग्रंथ और स्थल का पैमाना पुस्तक-संग्रहों का संकेत देते हैं, यद्यपि विवरण अज्ञात हैं।')),
    ],
    hint: b('Look for the answer that admits what is unknown.', 'ऐसा उत्तर खोजें जो अज्ञात को स्वीकार करे।'),
    explain: b('Good history marks what is known, what is inferred and what is only tradition.', 'अच्छा इतिहास बताता है क्या ज्ञात है, क्या अनुमानित है और क्या केवल परंपरा।') },
  { id: 'c7', lo: 'T05.C3', stem: b('Brahmagupta’s Brahmasphutasiddhanta (628 CE) is important for:', 'ब्रह्मगुप्त का ब्रह्मस्फुटसिद्धांत (628 ई.) किसके लिए महत्त्वपूर्ण है?'),
    correct: 'c',
    options: [
      o('a', 'Describing the layout of Nalanda.', 'नालंदा की संरचना का वर्णन करने के लिए।', b('That was recorded by pilgrims, not by this mathematician.', 'यह तीर्थयात्रियों ने दर्ज किया, इस गणितज्ञ ने नहीं।')),
      o('b', 'Making the Iron Pillar of Delhi.', 'दिल्ली का लौह-स्तंभ बनाने के लिए।', b('The pillar is a metal object; the book is a text on astronomy and mathematics.', 'स्तंभ धातु की वस्तु है; यह पुस्तक खगोल और गणित का ग्रंथ है।')),
      o('c', 'Giving rules for calculating with zero and negative numbers.', 'शून्य और ऋणात्मक संख्याओं के साथ गणना के नियम देने के लिए।'),
    ],
    hint: b('Think about the knowledge traditions in mathematics.', 'गणित की ज्ञान-परंपराओं के बारे में सोचें।'),
    explain: b('Indian mathematicians developed place value and zero, ideas that later spread widely through trade and travel.', 'भारतीय गणितज्ञों ने स्थानमान और शून्य विकसित किए, जो बाद में व्यापार और यात्रा से व्यापक रूप से फैले।') },
  { id: 'c8', lo: 'T05.C4', stem: b('The Mandasor inscription of silk-weavers shows that guilds could:', 'रेशम-बुनकरों का मंदसौर अभिलेख दिखाता है कि श्रेणियाँ क्या कर सकती थीं?'),
    correct: 'b',
    options: [
      o('a', 'Rule the whole empire.', 'पूरे साम्राज्य पर शासन करना।', b('Guilds shaped local economy and society; they did not rule empires.', 'श्रेणियाँ स्थानीय अर्थव्यवस्था और समाज को आकार देती थीं; वे साम्राज्य पर शासन नहीं करती थीं।')),
      o('b', 'Act as patrons, using their own funds to build and repair a temple.', 'संरक्षक की तरह अपने धन से मंदिर बनवाना और उसकी मरम्मत करना।'),
      o('c', 'Stop all trade across the sea.', 'समुद्र पार सारा व्यापार रोकना।', b('Guilds took part in trade rather than stopping it.', 'श्रेणियाँ व्यापार में भाग लेती थीं, उसे रोकती नहीं थीं।')),
    ],
    hint: b('Think about who paid for the temple.', 'सोचें कि मंदिर का ख़र्च किसने उठाया।'),
    explain: b('The inscription shows craft guilds as organised, wealthy groups with a public role, though inscriptions mostly record rich guilds.', 'अभिलेख शिल्प-श्रेणियों को सार्वजनिक भूमिका वाले संगठित, धनी समूहों के रूप में दिखाता है, यद्यपि अभिलेख अधिकतर धनी श्रेणियों को दर्ज करते हैं।') },
  { id: 'c9', lo: 'T05.C4', stem: b('Which finding best supports Indian trade with the Roman world?', 'कौन-सी खोज रोमन जगत से भारतीय व्यापार का सबसे अच्छा समर्थन करती है?'),
    correct: 'a',
    options: [
      o('a', 'Roman gold coin hoards and Mediterranean wine jars at south-Indian sites, plus the Periplus.', 'दक्षिण भारतीय स्थलों पर रोमन स्वर्ण-सिक्कों के भंडार और भूमध्यसागरीय मदिरा-पात्र, साथ में पेरिप्लस।'),
      o('b', 'A single story that traders crossed the sea.', 'व्यापारियों के समुद्र पार जाने की एक कहानी।', b('One story is weak; independent finds and records make a case.', 'एक कहानी कमज़ोर है; स्वतंत्र खोजें और अभिलेख मिलकर तर्क बनाते हैं।')),
      o('c', 'The size of a ship in a modern painting.', 'आधुनिक चित्र में जहाज़ का आकार।', b('A modern painting is not evidence of the ancient past.', 'आधुनिक चित्र प्राचीन अतीत का प्रमाण नहीं है।')),
    ],
    hint: b('Prefer several independent kinds of evidence.', 'कई स्वतंत्र प्रकार के प्रमाण पसंद करें।'),
    explain: b('Objects, ports and a contemporary text point the same way, which is what makes the inference strong.', 'वस्तुएँ, बंदरगाह और समकालीन ग्रंथ एक ही दिशा में संकेत करते हैं, जिससे अनुमान मज़बूत बनता है।') },
];

export function createT05Cutaway() {
  const S = store.simState('T05.cut', { scene: 'vedic', read: {}, done: {} });
  S.read ??= {}; S.done ??= {};
  const persist = () => store.saveSim();
  const kit = createCutaway({ scenes: T05_SCENES, state: S, onChange: persist, loId: 'T05.L2' });
  const prog = store.progress('T05'); prog.exit ??= {};
  const quizBox = h('div', { class: 'exit' });
  const qs = T05_CUTAWAY_QUIZ.map((q) => { const e = mcq(q, { done: S.done, onDone: (id, v) => { prog.exit[`T05.L2.cut-${id}`] = v; store.saveProgress(); persist(); } }); quizBox.append(h('div', { class: 'exit-q' }, e)); return e; });
  const el = h('div', { class: 'lab cut-lab' },
    bi(b('Slice a Vedic settlement, an empire’s capital, a monastic university and a trading port open. Pan and zoom in metres, read the evidence pins (green = evidence, amber = inference, grey = not known), follow imagined people through a day and run the set-piece actions.', 'वैदिक बस्ती, साम्राज्य की राजधानी, विहार-विश्वविद्यालय और व्यापारिक बंदरगाह को काटकर देखें। मीटर में पैन और ज़ूम करें, प्रमाण-पिन पढ़ें (हरा = प्रमाण, पीला = अनुमान, धूसर = ज्ञात नहीं), काल्पनिक लोगों के साथ एक दिन बिताएँ और क्रियाएँ चलाएँ।'), { tag: 'p', cls: 'lead' }),
    kit.el, h('h3', { 'data-k': 'T05.cut.quiz' }, i18n.t('T05.cut.quiz')), quizBox);
  return {
    id: 'cutaway', key: 'T05.tab.cutaway', el, kit,
    onShow: () => kit.enable(), onHide: () => kit.disable(),
    relabel() { kit.relabel(); qs.forEach((q) => q.relabel()); relabelBi(el); i18n.apply(el); },
    destroy() { kit.destroy(); },
    debug: () => kit.debug(),
  };
}
