// T13 India and the World-I lab specs (L2–L4); source IDs and claim limits are in data/history/SOURCES.md.
import { worldMapSvg } from '../../engines/viz.js';
import { esc } from '../../core/dom.js';
import { pair as P } from '../../core/i18n.js';

const b = (en, hi) => ({ en, hi });
const opt = (id, en, hi, why) => ({ id, en, hi, ...(why ? { why } : {}) });

// ================================================================ T13.L2 Cultural exchange & idea-tracing map
const EXCH_IDEAS = {
  numerals: {
    en: 'Indian place-value numerals & zero in wider mathematics', hi: 'भारतीय स्थानीय-मान अंक व शून्य का व्यापक गणित में प्रसार', short: b('Numerals & zero', 'अंक व शून्य'),
    coords: [[78, 25], [64, 30], [44.4, 33.3], [31.2, 30.0], [12.5, 41.9]],
    desc: b('Indian place-value notation, including a zero symbol, was taken up in Arabic-language mathematics. Al-Khwarizmi’s ninth-century work on Indian calculation in Baghdad is one important witness; later Latin translations and other channels contributed to European use. This was multi-stage transmission, not one House of Wisdom event or a single direct route. [H7]', 'शून्य-चिह्न सहित भारतीय स्थानीय-मान पद्धति अरबी-भाषी गणित में अपनाई गई। बगदाद में अल-ख्वारिज़्मी का नौवीं सदी का भारतीय गणना-विषयक ग्रंथ एक महत्त्वपूर्ण साक्ष्य है; बाद के लैटिन अनुवाद और अन्य माध्यम यूरोप में इसके उपयोग से जुड़े। यह कई चरणों का प्रसार था, बैत-उल-हिकमा की एक घटना या एक सीधा मार्ग नहीं। [H7]'),
  },
  buddhism: {
    en: 'Buddhist networks: selected places in Asia', hi: 'बौद्ध संपर्क-जाल: एशिया के चुने स्थान', short: b('Buddhism', 'बौद्ध धर्म'),
    coords: [[85.1, 25.6], [72.8, 33.7], [76.0, 39.5], [108.9, 34.3]],
    desc: b('Buddhism spread through changing monastic, translation, pilgrimage, patronage and trade networks. Kumarajiva, Faxian and Xuanzang had different lives and itineraries, not one shared route. Gandharan art drew on diverse local and regional influences; it was not a simple “Greek + Indian” blend. Southeast Asian examples are not plotted here. [H5, H8, H9]', 'बौद्ध धर्म बदलते मठीय, अनुवाद, तीर्थ, संरक्षण और व्यापार-संपर्कों से फैला। कुमारजीव, फ़ाह्यान और ह्वेनसांग के जीवन व यात्राएँ अलग थीं; वे एक ही मार्ग पर नहीं चले। गांधार कला में विविध स्थानीय और क्षेत्रीय प्रभाव थे; वह सरल “यूनानी + भारतीय” मेल नहीं थी। दक्षिण-पूर्व एशिया के उदाहरण यहाँ नहीं दिखाए गए हैं। [H5, H8, H9]'),
  },
  stories: {
    en: 'Panchatantra and chess: distinct histories', hi: 'पंचतंत्र और शतरंज: अलग-अलग इतिहास', short: b('Stories & chess', 'कथाएँ व शतरंज'),
    coords: [[76, 24], [51.4, 35.7], [44.4, 33.3], [31.2, 30.0]],
    desc: b('The Panchatantra story tradition appears in later versions, including a Persian stage and the Arabic Kalila wa-Dimna; this is a complex history of translation and adaptation. Chaturanga is one early antecedent in chess history; shatranj and later chess forms developed through further changes. These are separate histories, not one shared route. [H10, H11]', 'पंचतंत्र की कथा-परंपरा बाद के रूपों में मिलती है, जिनमें फ़ारसी चरण और अरबी कलीला व दिम्ना शामिल हैं; यह अनुवाद और रूपांतरण का जटिल इतिहास है। चतुरंग शतरंज के इतिहास का एक आरंभिक पूर्वरूप है; शतरंज और बाद के रूप आगे बदलते रहे। ये अलग इतिहास हैं, एक साझा मार्ग नहीं। [H10, H11]'),
  },
};

export const exchangeMap = {
  id: 'T13.L2',
  objective: b('Compare selected examples of numerals, Buddhism, stories and chess in wider cultural histories. The connectors are schematic, not exact routes or one-way flows.', 'अंक, बौद्ध धर्म, कथाओं और शतरंज के चुने उदाहरणों की व्यापक सांस्कृतिक इतिहास में तुलना करें। मानचित्र-जोड़ योजनाबद्ध हैं, सटीक मार्ग या एकतरफ़ा प्रवाह नहीं।'),
  note: { kind: 'documented', en: 'Natural Earth 110m basemap (world-atlas). Purple connectors are schematic teaching links between selected modern coordinates—not reconstructed corridors, direct journeys or one-way flows. The examples have different dates and sources. [H5, H7–H11]', hi: 'Natural Earth 110m आधार-मानचित्र (world-atlas)। बैंगनी जोड़ चुने आधुनिक निर्देशांकों के बीच योजनाबद्ध शिक्षण-रेखाएँ हैं—पुनर्निर्मित गलियारे, सीधी यात्राएँ या एकतरफ़ा प्रवाह नहीं। उदाहरणों की तिथियाँ और स्रोत अलग हैं। [H5, H7–H11]' },
  init: () => ({ idea: 'numerals' }),
  controls: [{ id: 'idea', type: 'chips', label: b('Example selected', 'चुना उदाहरण'), options: Object.entries(EXCH_IDEAS).map(([id, o]) => ({ id, en: o.short.en, hi: o.short.hi })) }],
  view(S) {
    const it = EXCH_IDEAS[S.idea];
    const arcs = [{ coords: it.coords, stroke: '#7c3aed', width: 3.5 }];
    const markers = it.coords.map((c, i) => ({ lon: c[0], lat: c[1], r: i === 0 ? 8 : 5.5, fill: i === 0 ? '#ea580c' : '#0284c7' }));
    const svg = worldMapSvg({ w: 640, h: 310, arcs, markers, aria: it.en });
    return {
      plate: {
        src: 'assets/images/plates/t13-silkspice.jpg',
        en: 'Illustrative travel imagery. Tap for source-aware examples; the picture and map lines are not historical itineraries.',
        hi: 'यात्रा का उदाहरणात्मक चित्र। स्रोत-संदर्भ वाले उदाहरणों के लिए पिन दबाएँ; चित्र और मानचित्र-रेखाएँ ऐतिहासिक यात्रा-पथ नहीं हैं।',
        spots: [
          { x: 26, y: 48, en: 'Indian numerals in Arabic-language mathematics', hi: 'अरबी-भाषी गणित में भारतीय अंक', detail: b('Al-Khwarizmi’s ninth-century writing on Indian calculation is one witness to a multi-stage history; the connector is not a direct itinerary. [H7]', 'अल-ख्वारिज़्मी का नौवीं सदी का भारतीय गणना-विषयक लेखन कई चरणों के इतिहास का एक साक्ष्य है; रेखा सीधा यात्रा-पथ नहीं। [H7]'), set: { idea: 'numerals' } },
          { x: 54, y: 52, en: 'Buddhist networks & Gandharan art', hi: 'बौद्ध संपर्क-जाल व गांधार कला', detail: b('Pilgrims, translators and monasteries had varied roles; the named travellers did not share one itinerary. [H5, H8, H9]', 'तीर्थयात्रियों, अनुवादकों और मठों की भूमिकाएँ अलग थीं; नामित यात्रियों की एक साझा यात्रा नहीं थी। [H5, H8, H9]'), set: { idea: 'buddhism' } },
          { x: 80, y: 56, en: 'Panchatantra stories and chess', hi: 'पंचतंत्र कथाएँ और शतरंज', detail: b('These have separate, multi-stage histories of translation, adaptation and change; the shared connector is only a teaching sketch. [H10, H11]', 'इनकी अनुवाद, रूपांतरण और बदलाव की अलग-अलग बहु-चरणीय परंपराएँ हैं; साझा रेखा केवल शिक्षण-चित्र है। [H10, H11]'), set: { idea: 'stories' } },
        ],
      },
      svg, aria: it.en, lines: [{ en: it.en, hi: it.hi, cls: 'balanced' }, it.desc],
    };
  },
  discover: [b('Compare the three examples. Which claims are supported by a named text or study, and which parts are only schematic connectors? Could translation, adaptation and travel happen through different networks?', 'तीनों उदाहरणों की तुलना करें। किन दावों को किसी नामित ग्रंथ या अध्ययन का समर्थन है, और कौन-से भाग केवल योजनाबद्ध जोड़ हैं? क्या अनुवाद, रूपांतरण और यात्रा अलग-अलग संपर्क-जालों से हो सकते थे?')],
  predictions: [
    {
      id: 'p1', revision: 't13-accuracy-l2-p1',
      stem: b('Which city is associated with al-Khwarizmi’s ninth-century Arabic-language work on Indian calculation?', 'अल-ख्वारिज़्मी के नौवीं सदी के भारतीय गणना-विषयक अरबी ग्रंथ से कौन-सा नगर जुड़ा है?'),
      options: [opt('baghdad', 'Baghdad', 'बगदाद'), opt('sydney', 'Sydney', 'सिडनी')],
      run: (S) => { S.idea = 'numerals'; return 'baghdad'; },
      explain: () => b('Baghdad is associated with al-Khwarizmi’s writing on Indian calculation. This is one witness to a longer, multi-stage transmission history—not a complete explanation of how numerals reached Europe. [H7]', 'बगदाद अल-ख्वारिज़्मी के भारतीय गणना-विषयक लेखन से जुड़ा है। यह लंबे, बहु-चरणीय प्रसार का एक साक्ष्य है—यूरोप तक अंकों के पहुँचने की पूरी व्याख्या नहीं। [H7]'),
    },
  ],
  exit: [
    {
      id: 'e1-accuracy',
      stem: b('What is the safest way to describe cultural transmission across these examples?', 'इन उदाहरणों में सांस्कृतिक प्रसार का सबसे सावधान वर्णन कौन-सा है?'),
      correct: 'networks',
      options: [
        { id: 'networks', ...b('Texts, people and ideas moved through varied networks and were adapted; evidence and routes differ by case.', 'ग्रंथ, लोग और विचार अलग-अलग संपर्क-जालों से गए और रूपांतरित हुए; हर मामले के प्रमाण व मार्ग अलग हैं।') },
        { id: 'one', ...b('Every idea followed one direct, unchanged route from India to Europe.', 'हर विचार भारत से यूरोप तक एक ही सीधे, अपरिवर्तित मार्ग से गया।'), why: b('The sources describe distinct histories involving translations, intermediaries and local adaptation; the map connector is schematic. [H5, H7–H11]', 'स्रोत अलग इतिहास बताते हैं जिनमें अनुवाद, मध्यस्थ और स्थानीय रूपांतरण शामिल हैं; मानचित्र-रेखा योजनाबद्ध है। [H5, H7–H11]') },
      ],
      explain: b('Exchange was not one simple line or one-way transfer. Use each source in its own time and context; schematic links are not evidence for a particular journey. [H5, H7–H11]', 'आदान-प्रदान एक सरल रेखा या एकतरफ़ा हस्तांतरण नहीं था। हर स्रोत को उसके समय और संदर्भ में पढ़ें; योजनाबद्ध जोड़ किसी विशेष यात्रा का प्रमाण नहीं हैं। [H5, H7–H11]'),
      hint: b('Compare the date, source and limits for each selected example.', 'हर चुने उदाहरण की तिथि, स्रोत और सीमा की तुलना करें।'),
    },
  ],
  reflect: b('Choose one example. Which part is stated by a source, which part is a modern interpretation, and what would you need to verify before drawing a route?', 'एक उदाहरण चुनें। कौन-सी बात स्रोत में है, कौन-सी आधुनिक व्याख्या है, और मार्ग बनाने से पहले आपको क्या जाँचना होगा?'),
};

// ================================================================ T13.L3 Indian Knowledge Systems gallery (translations, paraphrases and interpretations distinguished)
const IKS_SRC = {
  aryabhata: {
    en: 'Aryabhata — Āryabhaṭīya (499 CE, Golapāda 9)', hi: 'आर्यभट — आर्यभटीय (499 ई., गोलपाद 9)', chip: b('Aryabhata', 'आर्यभट'),
    sourceNote: b('Paraphrase of Golapāda 9, not a verbatim translation: a person moving forward in a boat sees stationary shore objects appear to move backward; at Lanka, fixed stars appear to move westward. [H12]', 'गोलपाद 9 का भावार्थ, शब्दशः अनुवाद नहीं: आगे चलती नाव में व्यक्ति को किनारे की स्थिर वस्तुएँ पीछे जाती दिखती हैं; लंका में स्थिर तारे पश्चिम जाते प्रतीत होते हैं। [H12]'),
    context: b('The verse’s simile concerns apparent motion. Read it with the surrounding text; how it relates to Earth’s rotation is an interpretation of the passage, and translations should be distinguished from the Sanskrit. [H12]', 'श्लोक की उपमा आभासी गति से जुड़ी है। इसे आसपास के पाठ के साथ पढ़ें; पृथ्वी के घूर्णन से इसका संबंध पूरे अंश की व्याख्या है, और अनुवाद को संस्कृत से अलग समझना चाहिए। [H12]'),
  },
  sushruta: {
    en: 'Sushruta Samhita — Sutrasthana 9 (training passages)', hi: 'सुश्रुत संहिता — सूत्रस्थान 9 (प्रशिक्षण प्रसंग)', chip: b('Sushruta', 'सुश्रुत'),
    sourceNote: b('Paraphrase, not direct quotation: a training passage describes practising selected procedures on suitable plant or animal materials before procedures on people; translated terms and lists vary by edition. [H13]', 'भावार्थ, प्रत्यक्ष उद्धरण नहीं: एक प्रशिक्षण प्रसंग मनुष्यों पर प्रक्रिया से पहले उपयुक्त वनस्पति या पशु-सामग्री पर कुछ अभ्यासों का वर्णन करता है; अनुवादों में शब्द और सूची अलग हो सकती है। [H13]'),
    context: b('This is a textual prescription, not proof of uniform practice, modern sterile technique or modern patient-safety standards. It is historical evidence, not clinical advice. [H13]', 'यह ग्रंथ का निर्देश है, एकसमान व्यवहार, आधुनिक रोगाणुरहित तकनीक या आज के रोगी-सुरक्षा मानकों का प्रमाण नहीं। यह ऐतिहासिक साक्ष्य है, चिकित्सा सलाह नहीं। [H13]'),
  },
  steel: {
    en: 'Two distinct examples: Mehrauli iron pillar and South Asian Wootz steel', hi: 'दो अलग उदाहरण: महरौली लौह स्तंभ और दक्षिण एशियाई वुट्ज़ इस्पात', chip: b('Metallurgy', 'धातुकर्म'),
    sourceNote: b('Inscription summary, not a direct quotation: the Mehrauli pillar text praises a king named Chandra and a Vishnu standard. Check the cited edition for exact translated wording. The pillar is wrought iron, not Wootz steel. [H14]', 'अभिलेख का सार, प्रत्यक्ष उद्धरण नहीं: महरौली स्तंभ का पाठ चंद्र नामक राजा और विष्णु-ध्वज की प्रशंसा करता है। सटीक अनूदित शब्दों के लिए उद्धृत संस्करण देखें। स्तंभ पिटवाँ लोहा है, वुट्ज़ इस्पात नहीं। [H14]'),
    context: b('The pillar’s corrosion resistance is notable, but “rust-free,” a single purity percentage or a one-cause phosphorus-film story is too absolute. Wootz/ukku is a separate crucible-steel tradition; this gallery does not claim a specific export to Damascus. [H14, H15]', 'स्तंभ का जंग-प्रतिरोध उल्लेखनीय है, पर “जंग-रहित,” शुद्धता का एक प्रतिशत या केवल फॉस्फोरस-परत को एकमात्र कारण बताना अतिशयोक्ति है। वुट्ज़/उक्कु अलग क्रूसिबल-इस्पात परंपरा है; यह दीर्घा दमिश्क को किसी विशिष्ट निर्यात का दावा नहीं करती। [H14, H15]'),
  },
};

export const iksGallery = {
  id: 'T13.L3',
  objective: b('Compare named translations and paraphrases with later interpretations in astronomy, surgery and metallurgy.', 'खगोलशास्त्र, शल्य-चिकित्सा और धातुकर्म में नामित अनुवादों व भावार्थों की बाद की व्याख्याओं से तुलना करें।'),
  note: { kind: 'documented', en: 'Passages are identified as paraphrases or inscription summaries, not verbatim English quotations. The Mehrauli pillar and Wootz steel are distinct examples. Sources: [H12–H15].', hi: 'अंशों को भावार्थ या अभिलेख-सार कहा गया है, शब्दशः अंग्रेज़ी उद्धरण नहीं। महरौली स्तंभ और वुट्ज़ इस्पात अलग उदाहरण हैं। स्रोत: [H12–H15]।' },
  init: () => ({ src: 'aryabhata' }),
  controls: [{ id: 'src', type: 'chips', label: b('Source example', 'स्रोत उदाहरण'), options: Object.entries(IKS_SRC).map(([id, o]) => ({ id, en: o.chip.en, hi: o.chip.hi })) }],
  view(S) {
    const it = IKS_SRC[S.src];
    const svg = `<svg viewBox="0 0 640 170" class="chart" role="img" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="16" width="604" height="138" rx="12" fill="#ecfdf5" stroke="#047857" stroke-width="2.5"/><text class="txt b" x="320" y="64" text-anchor="middle">${esc(P(it.chip.en, it.chip.hi))}</text><text class="txt sm mut" x="320" y="102" text-anchor="middle">${esc(P('Texts · translations · material evidence', 'ग्रंथ · अनुवाद · भौतिक साक्ष्य'))}</text></svg>`;
    return {
      plate: {
        src: 'assets/images/plates/t13-iks.jpg',
        en: 'Illustrated objects and diagrams. Tap for source-aware paraphrases and limits; the image is not evidence for a quotation.',
        hi: 'वस्तुओं और आरेखों का चित्रण। स्रोत-संदर्भ वाले भावार्थ और सीमाएँ देखने हेतु पिन दबाएँ; चित्र उद्धरण का प्रमाण नहीं है।',
        spots: [
          { x: 24, y: 50, en: 'Aryabhata: boat simile (Golapāda 9)', hi: 'आर्यभट: नाव उपमा (गोलपाद 9)', detail: b('The verse compares apparent westward stellar motion with stationary shore objects seen from a moving boat; this is a paraphrase, not an exact quotation. [H12]', 'श्लोक आभासी पश्चिमगामी तारों की तुलना चलती नाव से दिखती स्थिर तट-वस्तुओं से करता है; यह भावार्थ है, सटीक उद्धरण नहीं। [H12]'), set: { src: 'aryabhata' } },
          { x: 54, y: 58, en: 'Sushruta: training passage', hi: 'सुश्रुत: प्रशिक्षण प्रसंग', detail: b('Some translations describe practice on materials before procedures on people; the passage is not evidence of modern sterile technique or universal practice. [H13]', 'कुछ अनुवाद लोगों पर प्रक्रिया से पहले सामग्री पर अभ्यास का वर्णन करते हैं; यह आधुनिक रोगाणुरहित तकनीक या एकसमान व्यवहार का प्रमाण नहीं। [H13]'), set: { src: 'sushruta' } },
          { x: 80, y: 44, en: 'Mehrauli iron pillar ≠ Wootz steel', hi: 'महरौली लौह स्तंभ ≠ वुट्ज़ इस्पात', detail: b('The pillar is wrought iron and distinct from crucible Wootz; corrosion resistance has more than one relevant factor. [H14, H15]', 'स्तंभ पिटवाँ लोहा है और क्रूसिबल वुट्ज़ से अलग; जंग-प्रतिरोध के एक से अधिक कारक हैं। [H14, H15]'), set: { src: 'steel' } },
        ],
      },
      svg,
      aria: it.en,
      lines: [it.sourceNote, it.context],
    };
  },
  discover: [b('For one selected card, underline what the source passage says and circle the later interpretation. Which words show that the displayed English is a paraphrase?', 'एक चुने कार्ड में स्रोत-अंश की बात रेखांकित करें और बाद की व्याख्या पर गोला लगाएँ। कौन-से शब्द दिखाते हैं कि अंग्रेज़ी भावार्थ है?')],
  predictions: [
    {
      id: 'p1', revision: 't13-accuracy-l3-p1',
      stem: b('A translated Sushruta training passage is paraphrased as describing practice on selected materials. Which conclusion is safest?', 'सुश्रुत के अनूदित प्रशिक्षण प्रसंग का भावार्थ है कि कुछ सामग्री पर अभ्यास किया जाता था। कौन-सा निष्कर्ष सबसे सावधान है?'),
      options: [opt('model', 'The text describes some practice; it does not establish uniform or modern clinical practice.', 'ग्रंथ कुछ अभ्यास बताता है; इससे एकसमान या आधुनिक चिकित्सकीय व्यवहार स्थापित नहीं होता।'), opt('skip', 'Every surgeon used the same sterile tools and training system.', 'हर शल्य-चिकित्सक एक ही रोगाणुरहित उपकरण और प्रशिक्षण-पद्धति अपनाता था।')],
      run: (S) => { S.src = 'sushruta'; return 'model'; },
      explain: () => b('Some translations describe practice on plant or animal materials. That textual prescription is not proof of universal practice, modern sterility or modern clinical safety. [H13]', 'कुछ अनुवाद वनस्पति या पशु-सामग्री पर अभ्यास बताते हैं। यह ग्रंथ का निर्देश है, एकसमान व्यवहार, आधुनिक रोगाणुरहितता या आधुनिक चिकित्सकीय सुरक्षा का प्रमाण नहीं। [H13]'),
    },
  ],
  exit: [
    {
      id: 'e1-accuracy',
      stem: b('What does the boat simile in Golapāda 9 directly compare?', 'गोलपाद 9 की नाव-उपमा सीधे किसकी तुलना करती है?'),
      correct: 'relative',
      options: [
        { id: 'relative', ...b('Fixed stars appearing to move westward, compared with stationary shore objects seen from a moving boat.', 'स्थिर तारे पश्चिम जाते दिखते हैं—इसकी तुलना चलती नाव से दिखती स्थिर तट-वस्तुओं से है।') },
        { id: 'tent', ...b('Stars painted on an unmoving tent.', 'स्थिर तंबू पर चित्रित तारे।'), why: b('The verse uses a moving boat and stationary shore objects as its simile; interpret it in its textual context. [H12]', 'श्लोक में चलती नाव और स्थिर तट-वस्तुओं की उपमा है; इसे पाठ-संदर्भ में समझें। [H12]') },
      ],
      explain: b('The verse’s analogy is about apparent motion. Its relation to Earth’s rotation is an interpretation of the surrounding passage; do not present a paraphrase as a verbatim translation. [H12]', 'श्लोक की उपमा आभासी गति से जुड़ी है। पृथ्वी के घूर्णन से उसका संबंध आसपास के पाठ की व्याख्या है; भावार्थ को शब्दशः अनुवाद न कहें। [H12]'),
      hint: b('Read the label distinguishing paraphrase from quotation.', 'भावार्थ और उद्धरण के अंतर वाला लेबल पढ़ें।'),
    },
  ],
  reflect: b('Why should a historian name the edition and distinguish a translated sentence from a paraphrase or a modern interpretation?', 'इतिहासकार को संस्करण का नाम क्यों देना चाहिए और अनूदित वाक्य, भावार्थ और आधुनिक व्याख्या में अंतर क्यों करना चाहिए?'),
};

// ================================================================ T13.L4 Artefact provenance activity: find context is evidence, not a complete origin story
const ARTEFACTS = {
  gulfSeal: {
    en: 'Gulf-type seal reported at Lothal, Gujarat', hi: 'गुजरात के लोथल में दर्ज खाड़ी-प्रकार की मुहर', short: b('Gulf-type seal', 'खाड़ी-प्रकार की मुहर'),
    context: b('Reported findspot: Lothal · Type: Gulf-style seal', 'दर्ज प्राप्ति-स्थल: लोथल · प्रकार: खाड़ी-शैली की मुहर'),
    evidence: b('NCERT describes a round Gulf-type seal found at Lothal alongside other evidence for Harappan contacts [H1].', 'NCERT में हड़प्पा संपर्क के अन्य प्रमाणों के साथ लोथल में मिली गोल खाड़ी-प्रकार की मुहर का उल्लेख है [H1]।'),
    limit: b('The object supports contact or influence; by itself it does not identify the seal-maker, trader, direction of movement, a direct route or the meaning of the unread Indus signs. [H1]', 'वस्तु संपर्क या प्रभाव का समर्थन करती है; अकेले इससे मुहर बनाने वाले, व्यापारी, आवाजाही की दिशा, सीधा मार्ग या अपठित सिंधु चिह्नों का अर्थ नहीं पता चलता। [H1]'),
  },
  bead: {
    en: 'Harappan-type carnelian beads reported at Ur, Mesopotamia', hi: 'मेसोपोटामिया के उर में दर्ज हड़प्पा-प्रकार के कार्नेलियन मनके', short: b('Carnelian at Ur', 'उर में कार्नेलियन'),
    context: b('Material: carnelian · Findspot: Ur · workshop origin uncertain', 'सामग्री: कार्नेलियन · प्राप्ति-स्थल: उर · कार्यशाला का मूल अनिश्चित'),
    evidence: b('NCERT and archaeological syntheses report Harappan-type carnelian beads and Indus-type material beyond the Indus region, including Mesopotamia [H1, H16].', 'NCERT और पुरातात्त्विक अध्ययनों में सिंधु क्षेत्र से बाहर, मेसोपोटामिया सहित, हड़प्पा-प्रकार के कार्नेलियन मनकों और सिंधु-प्रकार की वस्तुओं का उल्लेख है [H1, H16]।'),
    limit: b('The bead supports contact or movement; material and findspot alone do not identify a Gujarat workshop, a direct sea route, who carried it, or whether it moved through intermediaries. [H1, H16]', 'मनका संपर्क या आवाजाही का समर्थन करता है; केवल सामग्री और प्राप्ति-स्थल से गुजरात की कार्यशाला, सीधा समुद्री मार्ग, वाहक या मध्यस्थों की भूमिका तय नहीं होती। [H1, H16]'),
  },
  amphora: {
    en: 'Amphora sherds reported at Arikamedu, Tamil Nadu', hi: 'तमिलनाडु के अरिकामेडु में दर्ज एम्फ़ोरा के टुकड़े', short: b('Arikamedu amphora', 'अरिकामेडु एम्फ़ोरा'),
    context: b('Reported findspot: Arikamedu', 'दर्ज प्राप्ति-स्थल: अरिकामेडु'),
    evidence: b('The excavation report records amphora fragments and other imported wares alongside local activity at Arikamedu [H17].', 'उत्खनन रिपोर्ट अरिकामेडु में स्थानीय गतिविधि के साथ एम्फ़ोरा के टुकड़ों और अन्य आयातित मृद्भांडों का उल्लेख करती है [H17]।'),
    limit: b('The fragments support contact with wider exchange networks. A sherd alone does not prove wine, manufacture in Italy, seasonal residence by foreign sailors, or one direct voyage. [H17]', 'टुकड़े व्यापक संपर्क-जाल का समर्थन करते हैं। अकेला टुकड़ा मदिरा, इटली में निर्माण, विदेशी नाविकों का मौसमी निवास या एक सीधी यात्रा सिद्ध नहीं करता। [H17]'),
  },
};

export const artefactProvenance = {
  id: 'T13.L4',
  objective: b('Use material, findspot and excavation context to separate evidence from possible interpretations of an artefact’s movement.', 'किसी पुरावशेष की सामग्री, प्राप्ति-स्थल और खुदाई-संदर्भ से प्रमाण को उसकी आवाजाही की संभावित व्याख्या से अलग करें।'),
  note: { kind: 'documented', en: 'Reported finds support contact, but not a complete origin story. The unsupported Coimbatore coin-hoard example has been replaced by a source-cited Lothal seal. Sources: [H1, H16, H17].', hi: 'दर्ज खोजें संपर्क का समर्थन करती हैं, पर पूरी उत्पत्ति-कथा नहीं। स्रोत-विहीन कोयंबटूर सिक्का-भंडार के उदाहरण की जगह स्रोत-संदर्भ वाली लोथल मुहर रखी गई है। स्रोत: [H1, H16, H17]।' },
  init: () => ({ art: 'gulfSeal' }),
  prepareState(S) { if (S.art === 'aurei' || S.art === 'coins' || !ARTEFACTS[S.art]) S.art = 'gulfSeal'; },
  controls: [{ id: 'art', type: 'chips', label: b('Select reported find', 'दर्ज खोज चुनें'), options: Object.entries(ARTEFACTS).map(([id, o]) => ({ id, en: o.short.en, hi: o.short.hi })) }],
  view(S) {
    const a = ARTEFACTS[S.art];
    const svg = `<svg viewBox="0 0 640 175" class="chart" role="img" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="16" width="604" height="142" rx="10" fill="var(--card)" stroke="#b5651d" stroke-width="2.5"/><text class="txt b" x="320" y="64" text-anchor="middle">${esc(P(a.short.en, a.short.hi))}</text><text class="txt sm" x="320" y="102" text-anchor="middle">${esc(P(a.context.en, a.context.hi))}</text></svg>`;
    return {
      plate: {
        src: 'assets/images/plates/t13-artefacts.jpg',
        en: 'Illustrative still life of a plain seal, red beads and pottery sherds; these are generic props, not identified archaeological finds. Tap to compare the source-cited examples and what each can support.',
        hi: 'सादी मुहर, लाल मनकों और मृद्भांड के टुकड़ों का उदाहरणात्मक चित्र; ये सामान्य वस्तुएँ हैं, पहचाने गए पुरातात्त्विक अवशेष नहीं। स्रोत-संदर्भ वाले उदाहरणों और उनसे समर्थित बातों की तुलना करने हेतु दबाएँ।',
        spots: [
          { x: 28, y: 56, en: 'Gulf-type seal reported at Lothal', hi: 'लोथल में दर्ज खाड़ी-प्रकार की मुहर', detail: b('A round Gulf-type seal is reported at Lothal. It supports contact or influence, not a named trader, direct route or the meaning of Indus signs. [H1]', 'लोथल में गोल खाड़ी-प्रकार की मुहर दर्ज है। यह संपर्क या प्रभाव का समर्थन करती है, नामित व्यापारी, सीधा मार्ग या सिंधु चिह्नों का अर्थ नहीं बताती। [H1]'), set: { art: 'gulfSeal' } },
          { x: 54, y: 62, en: 'Harappan-type carnelian reported at Ur', hi: 'उर में दर्ज हड़प्पा-प्रकार का कार्नेलियन', detail: b('The find supports contact or movement between regions; the bead alone does not identify its workshop, route or carrier. [H1, H16]', 'खोज क्षेत्रों के बीच संपर्क या आवाजाही का समर्थन करती है; केवल मनका उसकी कार्यशाला, मार्ग या वाहक नहीं बताता। [H1, H16]'), set: { art: 'bead' } },
          { x: 78, y: 52, en: 'Amphora sherds reported at Arikamedu', hi: 'अरिकामेडु में दर्ज एम्फ़ोरा के टुकड़े', detail: b('The sherds support contact with wider networks; alone, they do not prove wine, Italian manufacture, seasonal sailors or a direct voyage. [H17]', 'टुकड़े व्यापक संपर्क-जाल का समर्थन करते हैं; अकेले वे मदिरा, इटली में निर्माण, मौसमी नाविक या सीधी यात्रा सिद्ध नहीं करते। [H17]'), set: { art: 'amphora' } },
        ],
      },
      svg,
      aria: a.en,
      lines: [a.evidence, { ...a.limit, cls: 'balanced' }],
    };
  },
  discover: [b('For each find, separate observation from inference. List two possible ways an object could move and one source or context that would help distinguish them.', 'हर खोज में प्रेक्षण और निष्कर्ष अलग करें। वस्तु के पहुँचने के दो संभावित तरीके और उनमें अंतर करने वाला एक स्रोत या संदर्भ लिखें।')],
  predictions: [
    {
      id: 'p1', revision: 't13-accuracy-l4-p1',
      stem: b('An amphora sherd of a non-local type is found in a secure excavated context at Arikamedu. What is the strongest cautious inference?', 'अरिकामेडु की सुरक्षित खुदाई-परत में गैर-स्थानीय प्रकार का एम्फ़ोरा-टुकड़ा मिलता है। सबसे सावधान निष्कर्ष क्या है?'),
      options: [opt('contact', 'The find supports contact with wider exchange networks; it does not identify the carrier or transaction.', 'खोज व्यापक संपर्क-जाल का समर्थन करती है; यह वाहक या लेन-देन की पहचान नहीं करती।'), opt('seasonal', 'It proves foreign sailors stayed there every monsoon season.', 'यह सिद्ध करता है कि विदेशी नाविक हर मानसून में वहाँ ठहरते थे।')],
      run: (S) => { S.art = 'amphora'; return 'contact'; },
      explain: () => b('Amphora fragments and other reported imports support contact with wider networks. They do not alone prove contents, a direct voyage, the identity of traders or seasonal residence. [H17]', 'एम्फ़ोरा के टुकड़े और अन्य दर्ज आयात व्यापक संपर्क-जाल का समर्थन करते हैं। अकेले उनसे पात्र की सामग्री, सीधी यात्रा, व्यापारियों की पहचान या मौसमी निवास सिद्ध नहीं होता। [H17]'),
    },
  ],
  exit: [
    {
      id: 'e1-accuracy',
      stem: b('What can a secure findspot and dated context tell us about an artefact, and what can they not tell us by themselves?', 'सुरक्षित प्राप्ति-स्थल और दिनांकित संदर्भ किसी वस्तु के बारे में क्या बता सकते हैं, और अकेले क्या नहीं बता सकते?'),
      correct: 'ctx',
      options: [
        { id: 'ctx', ...b('They can support movement/contact; they do not alone identify the maker, carrier, direct route or whether movement was trade, gift or reuse.', 'वे आवाजाही/संपर्क का समर्थन कर सकते हैं; अकेले निर्माता, वाहक, सीधा मार्ग या व्यापार, उपहार अथवा पुनःउपयोग तय नहीं करते।') },
        { id: 'same', ...b('A distant find always proves a direct trade voyage from the manufacturing site.', 'दूर की खोज हमेशा निर्माण-स्थल से सीधी व्यापार-यात्रा सिद्ध करती है।'), why: b('Objects can travel through gifts, reuse and intermediaries; context and comparative evidence are needed. [H1, H16, H17]', 'वस्तुएँ उपहार, पुनःउपयोग और मध्यस्थों से जा सकती हैं; संदर्भ और तुलनात्मक साक्ष्य चाहिए। [H1, H16, H17]') },
      ],
      explain: b('Findspot, material and excavation context support hypotheses, not a complete provenance on their own. Compare sources and keep alternative explanations open. [H1, H2, H16, H17]', 'प्राप्ति-स्थल, सामग्री और खुदाई-संदर्भ परिकल्पनाओं का समर्थन करते हैं, अपने आप में पूरी उत्पत्ति-कथा नहीं। स्रोतों की तुलना करें और वैकल्पिक व्याख्याएँ खुली रखें। [H1, H2, H16, H17]'),
      hint: b('Compare one observation with the separate inference in its card.', 'कार्ड के एक प्रेक्षण की अलग निष्कर्ष से तुलना करें।'),
    },
  ],
  reflect: b('Choose one find and write (1) what is directly reported, (2) what it may support, and (3) one alternative explanation or missing source.', 'एक खोज चुनकर लिखें: (1) सीधे क्या दर्ज है, (2) उससे क्या समर्थन मिल सकता है, और (3) एक वैकल्पिक व्याख्या या अनुपस्थित स्रोत।'),
};
