// T13 India and the World-I lab specs (L2–L4).
import { worldMapSvg } from '../../engines/viz.js';
import { esc } from '../../core/dom.js';
import { pair as P } from '../../core/i18n.js';

const b = (en, hi) => ({ en, hi });
const opt = (id, en, hi, why) => ({ id, en, hi, ...(why ? { why } : {}) });

// ================================================================ T13.L2 Cultural exchange & idea-tracing map
const EXCH_IDEAS = {
  numerals: { en: 'Decimal Numerals & Zero → West Asia & Europe', hi: 'दशमलव अंक व शून्य → पश्चिम एशिया व यूरोप', coords: [[78, 25], [64, 30], [44.4, 33.3], [31.2, 30.0], [12.5, 41.9]], desc: b('Indian base-10 place-value numerals and zero were taken up by scholars in Baghdad such as Al-Khwarizmi (9th c.), and later reached Europe through Arabic books, where they are called “Hindu-Arabic” numerals. The path was gradual and had many routes; this line is a broad corridor.', 'भारतीय दशमलव स्थानीय-मान अंक व शून्य को बगदाद के विद्वानों, जैसे अल-ख्वारिज़्मी (9वीं सदी), ने अपनाया और बाद में अरबी ग्रंथों से यूरोप पहुँचे, जहाँ इन्हें “हिंदू-अरबी” अंक कहते हैं। प्रसार धीमा था और कई मार्गों से हुआ; यह रेखा एक व्यापक गलियारा है।') },
  buddhism: { en: 'Buddhist Monks, Art & Texts → Central Asia, China, SE Asia', hi: 'बौद्ध भिक्षु, कला व ग्रंथ → मध्य एशिया, चीन व द.-पू. एशिया', coords: [[85.1, 25.6], [72.8, 33.7], [76.0, 39.5], [108.9, 34.3]], desc: b('Monks, merchants and texts moved along passes and sea lanes. Chinese pilgrims Faxian and Xuanzang travelled to India and carried texts home; Kumarajiva, born in Central Asia, translated texts in China. Gandhara art shows Greek and Indian influences. The pins are places, not a single route.', 'भिक्षु, व्यापारी व ग्रंथ दर्रों व समुद्र मार्गों से चले। चीनी यात्री फ़ाह्यान व ह्वेनसांग भारत आए और ग्रंथ ले गए; मध्य एशिया में जन्मे कुमारजीव ने चीन में अनुवाद किए। गांधार कला में यूनानी व भारतीय प्रभाव दिखते हैं। पिन स्थान हैं, कोई एक मार्ग नहीं।') },
  stories: { en: 'Panchatantra Fables & Chaturanga (Chess)', hi: 'पंचतंत्र की कथाएँ व चतुरंग (शतरंज)', coords: [[76, 24], [51.4, 35.7], [44.4, 33.3], [31.2, 30.0]], desc: b('The Panchatantra was translated into Middle Persian and then Arabic (as Kalila wa Dimna) and later into European languages. Chaturanga is widely regarded as an early ancestor of Shatranj and chess, though early chess history has gaps and debates.', 'पंचतंत्र का मध्य-फ़ारसी और फिर अरबी (कलीला व दिम्ना) में अनुवाद हुआ, और बाद में यूरोपीय भाषाओं में। चतुरंग को सामान्यतः शतरंज का प्रारंभिक पूर्वज माना जाता है, यद्यपि आरंभिक इतिहास में अंतराल व मतभेद हैं।') },
};

export const exchangeMap = {
  id: 'T13.L2',
  objective: b('Trace how ideas—zero/numerals, Buddhism, Panchatantra stories and chess—travelled between India and the wider world (1900 BCE–1200 CE).', 'मानचित्र पर देखें कि शून्य/अंक, बौद्ध विचार, पंचतंत्र कथाएँ व शतरंज भारत और विश्व के बीच कैसे यात्रा करते थे।'),
  note: { kind: 'documented', en: 'Natural Earth 110m map (world-atlas). Lines join approximate places to suggest broad corridors, not the exact routes or dates of travel; ideas also moved in the other direction and by many paths.', hi: 'world-atlas मानचित्र। रेखाएँ अनुमानित स्थानों को जोड़कर व्यापक गलियारे सुझाती हैं, यात्रा के सटीक मार्ग या तिथियाँ नहीं; विचार दूसरी दिशा में और कई रास्तों से भी चले।' },
  init: () => ({ idea: 'numerals' }),
  controls: [{ id: 'idea', type: 'chips', label: b('Idea traced', 'प्रवाहित विचार'), options: Object.entries(EXCH_IDEAS).map(([id, o]) => ({ id, en: o.en.split(' →')[0], hi: o.hi.split(' →')[0] })) }],
  view(S) {
    const it = EXCH_IDEAS[S.idea];
    const arcs = [{ coords: it.coords, stroke: '#7c3aed', width: 3.5 }];
    const markers = it.coords.map((c, i) => ({ lon: c[0], lat: c[1], r: i === 0 ? 8 : 5.5, fill: i === 0 ? '#ea580c' : '#0284c7' }));
    const svg = worldMapSvg({ w: 640, h: 310, arcs, markers, aria: it.en });
    return {
      plate: {
        src: 'assets/images/plates/t13-silkspice.webp',
        en: 'Silk Road caravans and Indian Ocean dhows — tap pins to trace numerals, Buddhism or Panchatantra stories across Asia.',
        hi: 'रेशम मार्ग व हिंद महासागर जहाज़ — शून्य, बौद्ध विचार व पंचतंत्र कथाओं की यात्रा देखने हेतु पिन पर टैप करें।',
        spots: [
          { x: 26, y: 48, en: 'Decimal Numerals & Zero → Baghdad', hi: 'दशमलव व शून्य → बगदाद', detail: b('Indian place-value arithmetic travelled to Baghdad’s House of Wisdom & Europe.', 'भारतीय स्थानीय मान गणित बगदाद होते हुए विश्व के गणित की भाषा बना।'), set: { idea: 'numerals' } },
          { x: 54, y: 52, en: 'Pilgrims & Gandhara Synthesis', hi: 'बौद्ध यात्री व गांधार कला', detail: b('Faxian, Xuanzang & monks carried manuscripts over passes & sea lanes.', 'फ़ाह्यान व ह्वेनसांग जैसे यात्रियों ने पर्वत दर्रों व समुद्र से ग्रंथ साझा किए।'), set: { idea: 'buddhism' } },
          { x: 80, y: 56, en: 'Panchatantra Fables & Chess', hi: 'पंचतंत्र कथाएँ व शतरंज', detail: b('Animal fables & Chaturanga travelled via Persian/Arabic into global classics.', 'पंचतंत्र व चतुरंग फ़ारसी-अरबी अनुवादों से विश्व साहित्य व शतरंज बने।'), set: { idea: 'stories' } },
        ],
      },
      svg, aria: it.en, lines: [{ en: it.en, hi: it.hi, cls: 'balanced' }, it.desc],
    };
  },
  discover: [b('Compare how all three ideas moved alongside merchant caravans and monsoon ships.', 'तीनों विचारों की यात्रा देखें—कैसे वे व्यापारी काफ़िलों और मानसूनी जहाजों के साथ चले।')],
  predictions: [
    {
      id: 'p1',
      stem: b('Through which city’s translation scholars did Indian decimal numerals reach Arabic and later European mathematics?', 'किस नगर के अनुवाद विद्वानों के माध्यम से भारतीय दशमलव अंक अरबी और बाद में यूरोपीय गणित में पहुँचे?'),
      options: [opt('baghdad', 'Baghdad (9th century House of Wisdom)', 'बगदाद (9वीं सदी, बैत-उल-हिकमा)'), opt('sydney', 'Sydney', 'सिडनी')],
      run: (S) => { S.idea = 'numerals'; return 'baghdad'; },
      explain: () => b('Al-Khwarizmi, working in Baghdad around 825 CE, wrote on calculation with Indian numerals; his Arabic text is lost and is known mainly through later Latin versions. Baghdad was one of several steps in the journey.', 'अल-ख्वारिज़्मी ने लगभग 825 ई. में बगदाद में भारतीय अंकों से गणना पर लिखा; उनका अरबी पाठ लुप्त है और मुख्यतः बाद के लैटिन रूपों से ज्ञात है। बगदाद यात्रा के कई पड़ावों में एक था।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('Why is ancient cultural exchange described as a two-way street rather than isolation?', 'प्राचीन सांस्कृतिक आदान-प्रदान को एकतरफ़ा न मानकर दो-तरफ़ा संवाद क्यों कहा जाता है?'),
      correct: 'two',
      options: [
        { id: 'two', ...b('India shared numerals, cotton, Buddhism and fables outward while absorbing Greco-Roman coin styles, astronomy terms and West Asian crafts.', 'भारत ने अंक, कपास व कथाएँ बाहर भेजीं तथा यूनानी-रोमन सिक्का शैली, खगोल व शिल्प ग्रहण भी किए।') },
        { id: 'one', ...b('No foreign traders ever visited Indian ports.', 'कोई विदेशी व्यापारी कभी भारतीय बंदरगाह नहीं आया।'), why: b('Finds at Pattanam (often linked with Muziris), Arikamedu and Barygaza’s trade described in the Periplus show two-way contact.', 'पट्टनम (प्रायः मुज़िरिस से जोड़ा जाता), अरिकामेडु की खोजें और पेरिप्लस में वर्णित बैरीगाज़ा का व्यापार दो-तरफ़ा संपर्क दिखाते हैं।') },
      ],
      explain: b('Trade hubs incubated creative synthesis across language, art and science.', 'व्यापार केंद्रों ने भाषा, कला व विज्ञान में रचनात्मक संश्लेषण को जन्म दिया।'),
      hint: b('Click through all three ideas.', 'तीनों विचारों को देखें।'),
    },
  ],
  reflect: b('Name one everyday word, food, or mathematical symbol you use today that travelled across continents long ago.', 'कोई एक शब्द, भोजन या गणितीय चिह्न बताएँ जो सदियों पहले महाद्वीपों पार यात्रा कर आज हमारे दैनिक उपयोग में है।'),
};

// ================================================================ T13.L3 Indian Knowledge Systems gallery (source wording preserved)
const IKS_SRC = {
  aryabhata: {
    en: 'Aryabhata — Aryabhatiya (499 CE, Golapada v.9)',
    hi: 'आर्यभट — आर्यभटीय (499 ई., गोलपाद 9)',
    quote: b('Source wording: “Just as a man in a boat moving forward sees the stationary objects on the shore as moving backward, so are the stationary stars seen by people at Lanka as moving westward.”', 'मूल भाव: “जैसे आगे चलती नाव में बैठा व्यक्ति किनारे की स्थिर वस्तुओं को पीछे जाता देखता है, वैसे ही पृथ्वी के घूमने से स्थिर तारे पश्चिम जाते दिखते हैं।”'),
    context: b('Explained apparent daily motion of stars via Earth’s own axial rotation.', 'पृथ्वी के अपनी धुरी पर घूर्णन से तारों की आभासी गति की वैज्ञानिक व्याख्या की।'),
  },
  sushruta: {
    en: 'Sushruta Samhita — Sutrasthana (surgical instruments & training)',
    hi: 'सुश्रुत संहिता — सूत्रस्थान (शल्य उपकरण व अभ्यास)',
    quote: b('Paraphrase of the teaching (not a verbatim quotation): a trainee surgeon should have clean instruments and steady hands, and practise incisions on objects such as gourds and leather bags before operating on a patient. Check a published translation for exact wording.', 'शिक्षा का भावार्थ (शब्दशः उद्धरण नहीं): प्रशिक्षु शल्य-चिकित्सक के पास स्वच्छ उपकरण व स्थिर हाथ हों, और रोगी पर शल्य से पहले वह लौकी व चमड़े के थैलों जैसी वस्तुओं पर चीरे का अभ्यास करे। सटीक शब्दों हेतु प्रकाशित अनुवाद देखें।'),
    context: b('Stressed hands-on simulation models, sterile tool care, and anatomical dissection.', 'रोगी-सुरक्षा हेतु व्यावहारिक मॉडल-अभ्यास और स्वच्छ उपकरणों पर ज़ोर दिया।'),
  },
  steel: {
    en: 'Wootz Crucible Steel & Delhi Iron Pillar (c. 4th–5th c. CE)',
    hi: 'वुट्ज़ इस्पात व महरौली लौह स्तंभ (ल. 4थी–5वीं सदी ई.)',
    quote: b('Two separate kinds of evidence. The inscription records a king named Chandra (often identified with Gupta ruler Chandragupta II, though this is debated) and a standard of Vishnu set up on a hill called Vishnupada. Separately, modern analysis finds the pillar is about 98% wrought iron with a phosphorus-rich surface layer that helps resist rusting.', 'दो अलग प्रकार के प्रमाण। अभिलेख में चंद्र नामक राजा (प्रायः गुप्त शासक चंद्रगुप्त द्वितीय से जोड़े जाते हैं, पर इस पर मतभेद है) और विष्णुपद पर्वत पर विष्णु-ध्वज की स्थापना का उल्लेख है। अलग से, आधुनिक विश्लेषण में स्तंभ लगभग 98% पिटवाँ लोहा है, जिसकी फॉस्फोरस-समृद्ध सतह जंग रोकने में सहायक है।'),
    context: b('Crucible high-carbon steel from southern India (ukku/wootz) was traded as ingots to West Asia, where it was worked into blades; the link to “Damascus” blades is studied and debated.', 'दक्षिण भारत का क्रूसिबल उच्च-कार्बन इस्पात (उक्कू/वुट्ज़) सिल्लियों के रूप में पश्चिम एशिया पहुँचा, जहाँ उससे तलवारें बनीं; “दमिश्क” तलवारों से इसका संबंध अध्ययन व बहस का विषय है।'),
  },
};

export const iksGallery = {
  id: 'T13.L3',
  objective: b('Read preserved primary source descriptions of Indian Knowledge Systems in astronomy, surgery and metallurgy.', 'खगोलशास्त्र, शल्य-चिकित्सा और धातुकर्म में भारतीय ज्ञान प्रणालियों के मूल स्रोत-उद्धरण पढ़ें।'),
  note: { kind: 'documented', en: 'Source wording preserved in translation; connects textual claims with physical artefacts.', hi: 'मूल ग्रंथ व अभिलेख का भाव सुरक्षित रखते हुए भौतिक प्रमाणों से जोड़ा गया।' },
  init: () => ({ src: 'aryabhata' }),
  controls: [{ id: 'src', type: 'chips', label: b('Source exhibit', 'स्रोत प्रदर्श'), options: Object.entries(IKS_SRC).map(([id, o]) => ({ id, en: o.en.split(' —')[0], hi: o.hi.split(' —')[0] })) }],
  view(S) {
    const it = IKS_SRC[S.src];
    const svg = `<svg viewBox="0 0 640 170" class="chart" role="img" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="16" width="604" height="138" rx="12" fill="#ecfdf5" stroke="#047857" stroke-width="2.5"/><text class="txt b" x="320" y="64" text-anchor="middle">${esc(P(it.en, it.hi))}</text><text class="txt sm mut" x="320" y="102" text-anchor="middle">${esc(P('Empirical Observation · Technical Manuals · Preserved Inscriptions', 'प्रत्यक्ष प्रेक्षण · तकनीकी ग्रंथ · सुरक्षित अभिलेख'))}</text></svg>`;
    return {
      plate: {
        src: 'assets/images/plates/t13-iks.webp',
        en: 'Mehrauli Iron Pillar, armillary sphere, Wootz steel ingots & Sushruta tools — tap pins to read original texts.',
        hi: 'महरौली लौह स्तंभ, खगोल यंत्र, वुट्ज़ इस्पात व सुश्रुत उपकरण — मूल स्रोत पढ़ने हेतु पिन पर टैप करें।',
        spots: [
          { x: 24, y: 50, en: 'Aryabhata (499 CE) Boat Simile', hi: 'आर्यभट (499 ई.) नाव उपमा', detail: b('Explained stars appearing to spin westward via Earth’s own eastward rotation.', 'चलती नाव के उदाहरण से पृथ्वी के अपनी धुरी पर घूमने की व्याख्या की।'), set: { src: 'aryabhata' } },
          { x: 54, y: 58, en: 'Sushruta Surgical Training Models', hi: 'सुश्रुत शल्य प्रशिक्षण मॉडल', detail: b('Practising stitches on gourds and leather before surgery protected real patients.', 'लौकी व चमड़े के थैलों पर अभ्यास कर सुरक्षित शल्य-कौशल सिखाया जाता था।'), set: { src: 'sushruta' } },
          { x: 80, y: 44, en: 'Mehrauli Iron Pillar & Wootz Steel', hi: 'महरौली स्तंभ व वुट्ज़ इस्पात', detail: b('About 98% wrought iron with a protective surface layer; the pillar has resisted heavy rusting for well over a thousand years.', 'लगभग 98% पिटवाँ लोहा व सुरक्षात्मक सतह; स्तंभ हज़ार वर्ष से अधिक समय से भारी जंग से बचा है।'), set: { src: 'steel' } },
        ],
      },
      svg,
      aria: it.en,
      lines: [it.quote, it.context],
    };
  },
  discover: [b('Compare Aryabhata’s boat analogy with how you feel when a train next to yours starts moving.', 'आर्यभट की नाव उपमा की तुलना पास की ट्रेन चलने पर होने वाले अनुभव से करें।')],
  predictions: [
    {
      id: 'p1',
      stem: b('How did Sushruta recommend apprentice surgeons gain skill safely before operating on people?', 'सुश्रुत ने प्रशिक्षु चिकित्सकों को मनुष्य पर शल्य-चिकित्सा से पहले सुरक्षित अभ्यास कैसे करने को कहा?'),
      options: [opt('model', 'Practise incisions and suturing on vegetables (gourds) and water-filled skins', 'लौकी, ककड़ी व जल-भरे थैलों पर चीरा लगाने व टांके का अभ्यास कर'), opt('skip', 'Start without any practice at all', 'बिना किसी अभ्यास के सीधे शुरुआत कर')],
      run: (S) => { S.src = 'sushruta'; return 'model'; },
      explain: () => b('Using botanical/leather models prevented patient harm while teaching steady technique.', 'सब्ज़ियों व चमड़े के मॉडलों से अभ्यास कर रोगी की सुरक्षा सुनिश्चित की जाती थी।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('What scientific phenomenon does Aryabhata’s moving-boat simile explain?', 'आर्यभट की चलती नाव वाली उपमा किस वैज्ञानिक घटना को समझाती है?'),
      correct: 'rot',
      options: [
        { id: 'rot', ...b('Stars appear to wheel westward only because Earth itself spins eastward.', 'तारे पश्चिम जाते इसलिए दिखते हैं क्योंकि पृथ्वी स्वयं पूर्व की ओर घूमती है।') },
        { id: 'flat', ...b('Stars are painted on an unmoving tent.', 'तारे एक स्थिर तंबू पर चित्रित हैं।'), why: b('Aryabhata explicitly attributed apparent stellar motion to Earth’s rotation.', 'आर्यभट ने इसे पृथ्वी के घूर्णन का परिणाम बताया।') },
      ],
      explain: b('Relative motion explains why a rotating Earth makes the sky appear to rotate around us.', 'सापेक्ष गति समझाती है कि पृथ्वी के घूमने पर आकाश घूमता हुआ प्रतीत होता है।'),
      hint: b('Read the Aryabhata quote carefully.', 'आर्यभट का उद्धरण ध्यान से पढ़ें।'),
    },
  ],
  reflect: b('Why is checking the exact original source wording important before claiming what an ancient text discovered?', 'किसी प्राचीन ग्रंथ की खोज का दावा करने से पहले उसके मूल शब्दों की जाँच क्यों आवश्यक है?'),
};

// ================================================================ T13.L4 Artefact provenance activity
const ARTEFACTS = {
  aurei: { en: 'Hoard of Roman Gold Coins (Aurei) found near Coimbatore, Tamil Nadu', hi: 'कोयंबटूर (तमिलनाडु) के पास मिले रोमन स्वर्ण सिक्कों का ढेर', origin: 'roman', clue: b('Latin portrait of Augustus/Tiberius (~1st c. CE) found in South India alongside pepper ports.', '1ली सदी ई. के रोमन सम्राट अंकित सिक्के, दक्षिण भारतीय मसाला बंदरगाहों के पास मिले।'), conclusion: b('Suggests Roman-world coin reached southern India, probably in exchange for goods such as pepper and gems named in written sources. Coins alone do not show who carried them or exactly what they bought.', 'सुझाता है कि रोमन-जगत के सिक्के दक्षिण भारत पहुँचे, संभवतः लिखित स्रोतों में वर्णित काली मिर्च व रत्नों जैसे माल के बदले। केवल सिक्के नहीं बताते कि उन्हें किसने लाया या ठीक क्या खरीदा गया।') },
  bead: { en: 'Long Etched Carnelian Beads from Harappa found in Royal Cemetery of Ur (Iraq)', hi: 'उर (इराक़) के शाही क़ब्रिस्तान में मिले हड़प्पा के कारनेलियन मनके', origin: 'indus', clue: b('Long, etched carnelian beads of a type made in the Indus region (carnelian sources include Gujarat) found in graves at Ur (c. 2500 BCE).', 'सिंधु क्षेत्र में बनने वाली शैली के लंबे, अम्ल-उत्कीर्ण लाल अकीक मनके (लाल अकीक के स्रोतों में गुजरात शामिल) उर की क़ब्रों में मिले (लगभग 2500 ई.पू.)।'), conclusion: b('Shows that Indus-style beads reached Mesopotamia, so there was contact between the regions; whether by sea, land or middlemen such as Dilmun is inferred, not proven by the beads alone.', 'दिखाता है कि सिंधु-शैली के मनके मेसोपोटामिया पहुँचे, अतः दोनों क्षेत्रों में संपर्क था; यह समुद्र, स्थल या दिल्मुन जैसे बिचौलियों से हुआ, यह अनुमान है, केवल मनकों से सिद्ध नहीं।') },
  amphora: { en: 'Roman Terracotta Wine Amphora Shards at Arikamedu (Puducherry)', hi: 'अरिकामेडु (पुदुचेरी) में मिले रोमन टेराकोटा मदिरा पात्र (एम्फ़ोरा) के टुकड़े', origin: 'roman', clue: b('Double-handled pointed clay shipping jars stamped with Mediterranean kiln marks beside local Indian bead-making furnaces.', 'भारतीय मनका भट्टियों के पास दो हत्थों वाले भूमध्यसागरीय मदिरा मटकों के अवशेष।'), conclusion: b('Shows Mediterranean goods reached the Coromandel coast and were used beside local bead-making. Who lived there, and for how long, is debated; the finds show contact, not a proven foreign settlement.', 'दिखाता है कि भूमध्यसागरीय माल कोरोमंडल तट पहुँचा और स्थानीय मनका-निर्माण के पास प्रयुक्त हुआ। वहाँ कौन, कितने समय रहा, इस पर मतभेद है; खोजें संपर्क दर्शाती हैं, सिद्ध विदेशी बस्ती नहीं।') },
};

export const artefactProvenance = {
  id: 'T13.L4',
  objective: b('Deduce an artefact’s provenance—where it was made, where it was found and how trade moved it—from physical clues.', 'भौतिक सुरागों से किसी पुरावशेष की उत्पत्ति (कहाँ बना, कहाँ मिला और किस व्यापार मार्ग से आया) का निष्कर्ष निकालें।'),
  note: { kind: 'documented', en: 'Based on well-known finds at Arikamedu, Coimbatore and Ur. The short cards simplify; dates, find-spots and interpretations are summarised from published work and are open to revision, so treat them as clues, not final proof.', hi: 'अरिकामेडु, कोयंबटूर और उर की प्रसिद्ध खोजों पर आधारित। छोटे कार्ड सरलीकृत हैं; तिथियाँ, प्राप्ति-स्थल व व्याख्याएँ प्रकाशित कार्य से संक्षेपित हैं और बदल सकती हैं, इन्हें सुराग मानें, अंतिम प्रमाण नहीं।' },
  init: () => ({ art: 'aurei' }),
  controls: [{ id: 'art', type: 'chips', label: b('Select excavated find', 'उत्खनित अवशेष चुनें'), options: Object.entries(ARTEFACTS).map(([id, o]) => ({ id, en: o.en.split(' found')[0].split(' at')[0].split(' from')[0], hi: o.hi.split(' में')[0].split(' के')[0] })) }],
  view(S) {
    const a = ARTEFACTS[S.art];
    const svg = `<svg viewBox="0 0 640 175" class="chart" role="img" xmlns="http://www.w3.org/2000/svg"><rect x="18" y="16" width="604" height="142" rx="10" fill="var(--card)" stroke="#b5651d" stroke-width="2.5"/><text class="txt b" x="320" y="64" text-anchor="middle">${esc(P(a.en, a.hi))}</text><text class="txt sm" x="320" y="102" text-anchor="middle">${esc(P(`Material origin: ${a.origin === 'roman' ? 'Mediterranean / Rome' : 'Gujarat / Indus Valley'}`, `निर्माण स्रोत: ${a.origin === 'roman' ? 'रोम / भूमध्यसागर' : 'गुजरात / सिंधु क्षेत्र'}`))}</text></svg>`;
    return {
      plate: {
        src: 'assets/images/plates/t13-artefacts.webp',
        en: 'Excavated Roman amphora, gold Aurei coins & carnelian beads — tap any relic pin to trace its provenance.',
        hi: 'उत्खनित रोमन एम्फ़ोरा, स्वर्ण सिक्के व कारनेलियन मनके — उत्पत्ति व व्यापार मार्ग जानने हेतु पिन पर टैप करें।',
        spots: [
          { x: 28, y: 56, en: 'Coimbatore Roman Gold Hoard', hi: 'कोयंबटूर रोमन स्वर्ण सिक्के', detail: b('Hoards of Roman coins in the south fit written accounts of trade in pepper and gems.', 'दक्षिण में रोमन सिक्कों के ढेर काली मिर्च व रत्नों के व्यापार के लिखित वर्णनों से मेल खाते हैं।'), set: { art: 'aurei' } },
          { x: 54, y: 62, en: 'Ur Royal Grave Indus Beads', hi: 'उर क़ब्रिस्तान में हड़प्पा मनके', detail: b('Indus-style carnelian beads in Mesopotamian graves (c. 2500 BCE and later) show contact between the regions.', 'मेसोपोटामियाई क़ब्रों में सिंधु-शैली के लाल अकीक मनके (लगभग 2500 ई.पू. और बाद) दोनों क्षेत्रों के संपर्क दिखाते हैं।'), set: { art: 'bead' } },
          { x: 78, y: 52, en: 'Arikamedu Wine Amphora Shards', hi: 'अरिकामेडु मदिरा पात्र अवशेष', detail: b('Mediterranean-style jars beside local bead workshops show that overseas goods reached this port.', 'स्थानीय मनका कार्यशालाओं के पास भूमध्यसागरीय शैली के मटके दिखाते हैं कि इस बंदरगाह तक विदेशी माल पहुँचता था।'), set: { art: 'amphora' } },
        ],
      },
      svg,
      aria: a.en,
      lines: [a.clue, { ...a.conclusion, cls: 'balanced' }],
    };
  },
  discover: [b('Compare the Coimbatore gold coins and the Ur carnelian beads. Notice how trade moved treasures in both directions!', 'कोयंबटूर के स्वर्ण सिक्के और उर के मनकों की तुलना करें। व्यापार दोनों दिशाओं में चलता था!')],
  predictions: [
    {
      id: 'p1',
      stem: b('If double-handled wine amphorae made in Italy turn up beside Tamil bead workshops at Arikamedu, archaeologists conclude…', 'यदि अरिकामेडु की तमिल मनका कार्यशाला के पास इटली में बने मदिरा पात्र मिलें, तो पुरातत्त्वविद् क्या निष्कर्ष निकालते हैं?'),
      options: [opt('port', 'Arikamedu was an active coastal entrepôt trading directly with Mediterranean merchants', 'अरिकामेडु भूमध्यसागरीय व्यापारियों से जुड़ा सक्रिय तटीय बंदरगाह था'), opt('error', 'Romans lived in Puducherry during the Stone Age', 'रोमन पाषाण युग में पुदुचेरी में रहते थे')],
      run: (S) => { S.art = 'amphora'; return 'port'; },
      explain: () => b('Imported pottery containers + local export bead workshops show an international maritime trading hub c. 1st century CE.', 'आयातित मटके व स्थानीय मनका भट्टियाँ 1ली सदी ई. के अंतर्राष्ट्रीय समुद्री बंदरगाह का प्रमाण हैं।'),
    },
  ],
  exit: [
    {
      id: 'e1',
      stem: b('What is the difference between where an artefact was MADE and its PROVENANCE (find-spot & context)?', 'किसी पुरावशेष के निर्माण स्थान और उसके प्राप्ति-संदर्भ (प्रोवेनेंस) में क्या अंतर है?'),
      correct: 'ctx',
      options: [
        { id: 'ctx', ...b('Where it was made shows technology/origin; finding it far away in a dated layer proves trade or travel.', 'निर्माण स्थान तकनीक बताता है; दूर किसी तिथि-परत में मिलना व्यापार या यात्रा सिद्ध करता है।') },
        { id: 'same', ...b('Objects never move after they are made.', 'वस्तुएँ बनने के बाद कभी एक जगह से दूसरी जगह नहीं जातीं।'), why: b('Trade, gifts and migrations carry artefacts thousands of kilometres.', 'व्यापार व यात्राओं से वस्तुएँ हजारों किलोमीटर दूर पहुँचती हैं।') },
      ],
      explain: b('Comparing origin vs find-spot reconstructs ancient trade networks.', 'मूल स्थान और प्राप्ति-स्थल की तुलना प्राचीन व्यापार तंत्र को उजागर करती है।'),
      hint: b('Examine the Ur carnelian bead find.', 'उर में मिले कारनेलियन मनके का विवरण पढ़ें।'),
    },
  ],
  reflect: b('Think of one object in your home (like a spice, fabric or phone part) that was made in one place and used in another—what will future archaeologists infer?', 'अपने घर की एक ऐसी वस्तु सोचें जो कहीं और बनी हो—भविष्य के पुरातत्त्वविद् उससे क्या अनुमान लगाएंगे?'),
};
