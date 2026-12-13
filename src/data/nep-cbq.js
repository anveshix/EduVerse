// NEP 2020 + NCF-SE 2023 Competency Matrix, Class IX -> Class X (2026-27) Synergy Bridge,
// Guided 3D/VR Field Tour Stops, and CBSE 50% Competency-Based Questions (Assertion-Reason & Case-Based) for T01–T16.

const b = (en, hi) => ({ en, hi });

export const CG_META = {
  CG1: b('Important phases in Indian history', 'भारतीय इतिहास के प्रमुख चरण'),
  CG2: b('Important phases in world history', 'विश्व इतिहास के प्रमुख चरण'),
  CG3: b('Idea of nation & modern India', 'राष्ट्र का विचार व आधुनिक भारत'),
  CG4: b('Human–environment relationship & sustainability', 'मानव–पर्यावरण अंतर्संबंध व संधारणीयता'),
  CG5: b('Indian Constitution & democratic governance', 'भारतीय संविधान व लोकतांत्रिक शासन'),
  CG6: b('Unity in diversity, equity & social justice', 'विविधता में एकता, समता व सामाजिक न्याय'),
  CG7: b('Structure of national economy & sectors', 'राष्ट्रीय अर्थव्यवस्था व क्षेत्रक'),
  CG8: b('Economic development, inclusion & human welfare', 'आर्थिक विकास, समावेशन व जन-कल्याण'),
  CG9: b('India’s contributions to Social Science & IKS', 'सामाजिक विज्ञान व भारतीय ज्ञान परंपरा में योगदान'),
};

export const THEME_NEP = {
  T01: {
    cgs: ['CG4', 'CG5', 'CG8', 'CG9'],
    codes: ['C1.1', 'C4.4', 'C7.1', 'C9.1'],
    skill: b('Multidisciplinary Systems Thinking', 'बहुविषयक प्रणालीगत चिंतन'),
    classX: {
      chapters: b('Class X Bridge: Ch.1 Resources & Development · Ch.1 Power Sharing · Ch.1 Development', 'कक्षा X सेतु: संसाधन व विकास · सत्ता की साझेदारी · विकास'),
      summary: b('Class IX opens by fusing Geography, History, Civics, and Economics around real Indian places; Class X deepens these into sustainable resource planning, federal power sharing, and human development.', 'कक्षा IX एक ही स्थान को चार विषयों से जोड़ती है; कक्षा X इसी नींव को संसाधन नियोजन, संघवाद और मानव विकास तक ले जाती है।'),
    },
    tours: [
      { az: -0.65, pol: 1.05, r: 15, en: 'Step 1 · Geography Lens: Plateau hills & river catchment anchor water and farms.', hi: 'चरण 1 · भूगोल दृष्टि: पठारी पहाड़ियाँ व नदी जलग्रहण खेती और जीवन तय करते हैं।' },
      { az: 0.25, pol: 1.15, r: 14, en: 'Step 2 · Civics & History: Gram Sabha pavilion beside the ancient stone arch.', hi: 'चरण 2 · नागरिक व इतिहास: प्राचीन स्मारक द्वार के पास ग्राम सभा लोकतंत्र।' },
      { az: 1.15, pol: 1.0, r: 15, en: 'Step 3 · Economics Lens: Homes, bazaar stalls & resource decisions interact daily.', hi: 'चरण 3 · अर्थशास्त्र दृष्टि: घर, बाज़ार और दैनिक आर्थिक निर्णय परस्पर जुड़े हैं।' },
    ],
    ar: {
      id: 'cbq-t01-ar',
      assertion: b('Understanding a flood in a town like Ranchi or Varanasi requires Geography, Economics, and Political Science together.', 'राँची या वाराणसी जैसे शहर की बाढ़ को समझने के लिए भूगोल, अर्थशास्त्र और राजनीति विज्ञान तीनों की आवश्यकता होती है।'),
      reason: b('Geography explains slope and rainfall, Economics tracks livelihood damage, and Political Science explains civic drainage and disaster relief.', 'भूगोल ढलान व वर्षा समझाता है, अर्थशास्त्र आजीविका हानि मापता है, और राजनीति विज्ञान स्थानीय निकाय व राहत नीति बताता है।'),
      correct: 'A',
      explain: b('Both A and R are true and R correctly explains why Social Science treats society as an interconnected system (NEP 2020 multidisciplinary goal).', 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या करता है — यही NEP 2020 का बहुविषयक दृष्टिकोण है।'),
    },
    caseQ: {
      id: 'cbq-t01-case',
      passage: b('Source Case: When a river on the Chotanagpur plateau shrinks in May, handpumps dry up, vegetable prices double in the weekly haat, and the Gram Sabha votes to build a check-dam.', 'स्रोत प्रसंग: जब छोटानागपुर पठार की नदी मई में सूखने लगती है, हैंडपंप सूखते हैं, साप्ताहिक हाट में सब्ज़ियाँ महँगी होती हैं और ग्राम सभा चेक-डैम बनाने का प्रस्ताव पारित करती है।'),
      stem: b('Which discipline link best captures "prices doubled in the haat → Gram Sabha check-dam decision"?', '“हाट में दाम दोगुने → ग्राम सभा का चेक-डैम निर्णय” किन दो विषयों का सीधा अंतर्संबंध दिखाता है?'),
      options: [
        { id: 'ec', ...b('Economics (scarcity pricing) + Political Science (local democratic decision)', 'अर्थशास्त्र (दुर्लभता मूल्य) + राजनीति विज्ञान (स्थानीय लोकतांत्रिक निर्णय)') },
        { id: 'only', ...b('Purely Physical Geology with no human role', 'केवल भौतिक भूविज्ञान, बिना मानवीय भूमिका के'), why: b('Markets and elected Gram Sabhas are human economic and civic institutions.', 'हाट और ग्राम सभा मानवीय आर्थिक व लोकतांत्रिक संस्थाएँ हैं।') },
      ],
      correct: 'ec',
      explain: b('Water scarcity triggers price signals (Economics), which citizens resolve collectively through local governance (Political Science).', 'जल की कमी बाज़ार मूल्य (अर्थशास्त्र) बदलती है, जिसका समाधान नागरिक ग्राम सभा (राजनीति विज्ञान) से करते हैं।'),
    },
  },

  T02: {
    cgs: ['CG4'],
    codes: ['C4.1', 'C4.2'],
    skill: b('3D Spatial Geo-Reasoning & Hazard Preparedness', 'त्रि-आयामी भू-स्थानिक तर्क व आपदा तैयारी'),
    classX: {
      chapters: b('Class X Bridge: Ch.1 Resources & Development (Soil/Land) · Ch.5 Minerals & Energy Resources', 'कक्षा X सेतु: संसाधन व विकास (मृदा) · खनिज व ऊर्जा संसाधन'),
      summary: b('Plate tectonics, rock weathering, and river/plateau landforms directly create Class X’s alluvial soils, Deccan black regur soil, and Chotanagpur mineral belts.', 'प्लेट विवर्तनिकी व अपक्षय सीधे कक्षा X की जलोढ़, काली रेगुर मिट्टी तथा छोटानागपुर खनिज पट्टियों का निर्माण करते हैं।'),
    },
    tours: [
      { az: 0.58, pol: 1.15, r: 21, en: 'Step 1 · Lithosphere Overview: Two crustal slabs floating over warm convecting mantle.', hi: 'चरण 1 · स्थलमंडल दृश्य: गर्म संवहनी मैंटल पर तैरती भूपर्पटी प्लेटें।' },
      { az: 0.0, pol: 1.52, r: 17, en: 'Step 2 · Cross-Section View: Watch subduction zones generate deep quakes and volcanoes.', hi: 'चरण 2 · अनुप्रस्थ काट: धँसाव क्षेत्र में गहरे भूकंप और ज्वालामुखी देखें।' },
      { az: 0.3, pol: 0.35, r: 18, en: 'Step 3 · Top Aerial View: Trace ridge crust creation or transform fault offset from orbit.', hi: 'चरण 3 · शीर्ष हवाई दृश्य: ऊपर से दरार व भ्रंश विस्थापन का अवलोकन करें।' },
    ],
    ar: {
      id: 'cbq-t02-ar',
      assertion: b('The Himalaya is seismically more active than the Peninsular Deccan Plateau.', 'प्रायद्वीपीय दक्कन पठार की तुलना में हिमालय भूकंपीय दृष्टि से अधिक सक्रिय है।'),
      reason: b('The Indian plate continues to converge into the Eurasian plate along the Himalayan belt, accumulating tectonic stress.', 'भारतीय प्लेट हिमालयी सीमा पर यूरेशियाई प्लेट से लगातार टकरा रही है, जिससे विवर्तनिक तनाव बढ़ता है।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains A: active continent-continent convergence builds mountains and triggers earthquakes.', 'A और R दोनों सत्य हैं तथा सक्रिय प्लेट अभिसरण भूकंपों व पर्वत निर्माण का मुख्य कारण है।'),
    },
    caseQ: {
      id: 'cbq-t02-case',
      passage: b('Source Case: In Sikkim and Uttarakhand, warming accelerates melting of high-altitude glaciers, swelling moraine-dammed alpine lakes above narrow river valleys.', 'स्रोत प्रसंग: सिक्किम और उत्तराखंड में बढ़ते तापमान से हिमनद तेजी से पिघलते हैं और संकरी घाटियों के ऊपर हिमोढ़-बंध झीलें भरती जाती हैं।'),
      stem: b('Which hazard and mitigation strategy matches this Class IX–X Himalayan scenario?', 'इस हिमालयी परिदृश्य के लिए कौन-सी आपदा और शमन रणनीति उपयुक्त है?'),
      options: [
        { id: 'glof', ...b('GLOF (Glacial Lake Outburst Flood) — install lake-level sensors, drainage channels & valley early warnings', 'GLOF (हिमनद झील विस्फोट बाढ़) — झील स्तर सेंसर, जल-निकासी व घाटी पूर्व चेतावनी') },
        { id: 'tsun', ...b('Coastal Tsunami — build coral reefs inside alpine valleys', 'तटीय सुनामी — पर्वतीय घाटियों में प्रवाल भित्तियाँ लगाना'), why: b('Tsunamis affect coasts; alpine moraine-dam bursts cause GLOFs.', 'सुनामी समुद्र तटों पर आती है; हिमनद झील टूटने से GLOF होता है।') },
      ],
      correct: 'glof',
      explain: b('GLOF monitoring, controlled siphoning, and hazard zoning protect downstream Himalayan communities.', 'झील निगरानी, नियंत्रित जल-निकासी और पूर्व चेतावनी GLOF से जीवन बचाती है।'),
    },
  },

  T03: {
    cgs: ['CG4', 'CG8'],
    codes: ['C4.3', 'C4.4', 'C4.5', 'C8.5'],
    skill: b('Climate Data Interpretation & Sustainability', 'जलवायु आँकड़ा व्याख्या व संधारणीयता'),
    classX: {
      chapters: b('Class X Bridge: Ch.3 Water Resources (Dams/Harvesting) · Ch.4 Agriculture (Kharif/Rabi Cropping)', 'कक्षा X सेतु: जल संसाधन (बाँध/संचयन) · कृषि (खरीफ़/रबी फ़सलें)'),
      summary: b('Class IX atmospheric lapse rate, monsoon winds, and runoff directly govern Class X irrigation dams, cropping seasons, and climate resilience.', 'कक्षा IX का मानसून व वर्षा-अपवाह सीधे कक्षा X की सिंचाई परियोजनाओं और कृषि ऋतुओं को तय करता है।'),
    },
    tours: [
      { az: 0.45, pol: 1.05, r: 16, en: 'Step 1 · Atmospheric Layers: Notice thin air below 12 km holding most weather.', hi: 'चरण 1 · वायुमंडल परतें: 12 किमी के नीचे सबसे सघन हवा में सारा मौसम बनता है।' },
      { az: -0.7, pol: 1.12, r: 17, en: 'Step 2 · Ozone Shield: Stratosphere ozone absorbs ultraviolet solar rays.', hi: 'चरण 2 · ओज़ोन ढाल: समतापमंडल की ओज़ोन पराबैंगनी किरणें रोकती है।' },
      { az: 0.9, pol: 0.85, r: 16, en: 'Step 3 · High Frontier: Thin upper atmosphere where meteors burn & auroras glow.', hi: 'चरण 3 · ऊँचा आकाश: विरल ऊपरी मंडल जहाँ उल्काएँ जलती हैं।' },
    ],
    ar: {
      id: 'cbq-t03-ar',
      assertion: b('Concreting over urban floodplains sharply increases peak flood discharge after heavy monsoon rain.', 'शहरी बाढ़-मैदानों को कंक्रीट से ढकने पर भारी मानसूनी वर्षा के बाद बाढ़ का चरम प्रवाह तेज़ी से बढ़ता है।'),
      reason: b('Impervious surfaces reduce infiltration into soil and send rainwater rapidly into drains as surface runoff.', 'अभेद्य सतहें मिट्टी में जल रिसाव रोकती हैं और वर्षा जल को सीधे तेज़ अपवाह के रूप में नालों में भेजती हैं।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains A: forests, wetlands, and permeable soil buffer storm runoff.', 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या है: वन व कच्ची मिट्टी वर्षा-जल सोखकर बाढ़ रोकते हैं।'),
    },
    caseQ: {
      id: 'cbq-t03-case',
      passage: b('Data Case: Station A (Mumbai, coastal) records 25°C in Jan and 30°C in May; Station B (Delhi, inland) records 14°C in Jan and 40°C in May.', 'आँकड़ा प्रसंग: तटीय मुंबई में जनवरी 25°C व मई 30°C रहता है, जबकि अंतःस्थलीय दिल्ली में जनवरी 14°C व मई 40°C तक पहुँचता है।'),
      stem: b('Why does Mumbai show a much smaller annual temperature range than Delhi?', 'दिल्ली की तुलना में मुंबई का वार्षिक तापांतर बहुत कम क्यों है?'),
      options: [
        { id: 'sea', ...b('Moderating influence of the sea & land–sea breezes keeps coastal air temperature steady', 'समुद्र का समकारी प्रभाव और थल-समुद्र समीर तटीय तापमान को संतुलित रखते हैं') },
        { id: 'alt', ...b('Mumbai is at a much higher Himalayan altitude than Delhi', 'मुंबई दिल्ली से बहुत अधिक हिमालयी ऊँचाई पर है'), why: b('Mumbai sits at sea level; proximity to water moderates temperature.', 'मुंबई समुद्र तल पर है; जल की उच्च ऊष्माधारिता तापमान को स्थिर रखती है।') },
      ],
      correct: 'sea',
      explain: b('Water heats and cools far more slowly than land (continental vs maritime climate).', 'जल भूमि की तुलना में धीमे गर्म व ठंडा होता है, जिससे तटीय जलवायु सम रहती है।'),
    },
  },

  T04: {
    cgs: ['CG1', 'CG2'],
    codes: ['C1.2', 'C2.1', 'C2.2', 'C2.3'],
    skill: b('Archaeological Evidence vs Inference & 3D Urban Heritage', 'पुरातात्विक प्रमाण बनाम निष्कर्ष व 3D नगर विरासत'),
    classX: {
      chapters: b('Class X Bridge: Ch.3 The Making of a Global World (Ancient Trade & Food Crops)', 'कक्षा X सेतु: भूमंडलीकृत विश्व का बनना (प्राचीन व्यापार व खाद्य यात्रा)'),
      summary: b('From Neolithic crop domestication to Harappan seals trading with Mesopotamia, early cities launched the global exchange networks studied in Class X History.', 'नवपाषाण कृषि और हड़प्पा–मेसोपोटामिया व्यापार ने उस प्राचीन वैश्विक संपर्क की नींव रखी जिसे कक्षा X में पढ़ा जाता है।'),
    },
    tours: [
      { az: -0.9, pol: 1.0, r: 15, en: 'Step 1 · Raised sector: a schematic platform inspired by Mohenjo-daro; the large brick structure’s use is uncertain.', hi: 'चरण 1 · ऊँचा भाग: मोहनजोदड़ो से प्रेरित योजनाबद्ध चबूतरा; बड़ी ईंट संरचना का उपयोग अनिश्चित है।' },
      { az: 0.75, pol: 1.05, r: 16, en: 'Step 2 · Lower Town Grid: Right-angle lanes, brick houses & shared courtyard wells.', hi: 'चरण 2 · निचला नगर ग्रिड: समकोण सड़कें, पक्की ईंट के घर और कुएँ।' },
      { az: 0.0, pol: 0.35, r: 17, en: 'Step 3 · Urban Sanitation View: Inspect covered street drains running below city blocks.', hi: 'चरण 3 · स्वच्छता निरीक्षण: नगर की सड़कों के नीचे ढकी हुई नालियाँ देखें।' },
    ],
    ar: {
      id: 'cbq-t04-ar',
      assertion: b('Standardised baked bricks, covered street drains, and right-angle lanes in Harappan cities point to coordinated civic planning.', 'हड़प्पा नगरों में मानक पक्की ईंटें, ढकी नालियाँ और समकोण सड़कें सुसंगठित नगर-नियोजन को दर्शाती हैं।'),
      reason: b('Unlike written chronicles, Harappan script remains undeciphered, so archaeologists rely on material remains to infer governance.', 'हड़प्पा लिपि अभी तक अपठित होने के कारण इतिहासकार भौतिक साक्ष्यों से ही प्रशासनिक व्यवस्था का अनुमान लगाते हैं।'),
      correct: 'B',
      explain: b('Both A and R are true, but R explains HOW archaeologists infer planning rather than WHY bricks were standardised.', 'A और R दोनों सत्य हैं, पर R यह नहीं बताता कि नालियाँ क्यों बनीं — वह पुरातात्विक स्रोत की सीमा बताता है।'),
    },
    caseQ: {
      id: 'cbq-t04-case',
      passage: b('Source Case: At Lothal (Gujarat), excavators uncovered a large brick-lined basin connected by a sluice channel, weights of uniform chert, and round Persian Gulf seals.', 'स्रोत प्रसंग: लोथल (गुजरात) में उत्खननकर्ताओं को पक्की ईंटों का जल-बेसिन, नहर द्वार, एकसमान बाट और फ़ारस की खाड़ी की गोल मुहरें मिलीं।'),
      stem: b('Which cautious inference fits the basin, weights and Gulf seals?', 'बेसिन, बाट और खाड़ी की मुहरों से कौन-सा सावधानी भरा निष्कर्ष मेल खाता है?'),
      options: [
        { id: 'port', ...b('Lothal had exchange connections; the basin may have been a dock, though its use has been debated.', 'लोथल के विनिमय संबंध थे; बेसिन गोदी रहा हो सकता है, हालाँकि उसका उपयोग विवादित रहा है।') },
        { id: 'fort', ...b('Harappans never engaged in overseas exchange', 'हड़प्पावासी कभी समुद्र-पार व्यापार नहीं करते थे'), why: b('The seals and other finds support exchange connections; the basin’s exact function has been debated.', 'मुहरें और अन्य वस्तुएँ विनिमय संबंधों का समर्थन करती हैं; बेसिन का सही उपयोग विवादित रहा है।') },
      ],
      correct: 'port',
      explain: b('Seals and weights support exchange networks. A dock is one interpretation of the basin; a reservoir has also been proposed.', 'मुहरें और बाट विनिमय संबंधों का समर्थन करते हैं। बेसिन की एक व्याख्या गोदी है; जलाशय का प्रस्ताव भी दिया गया है।'),
    },
  },

  T05: {
    cgs: ['CG1', 'CG2', 'CG3', 'CG9'],
    codes: ['C1.3', 'C1.4', 'C2.3', 'C3.1', 'C9.1'],
    skill: b('Primary Source Critique & Knowledge Heritage', 'प्राथमिक स्रोत विश्लेषण व ज्ञान धरोहर'),
    classX: {
      chapters: b('Class X Bridge: Ch.5 Print Culture & Modern World · Ch.2 Nationalism in India (Heritage & Cultural Unity)', 'कक्षा X सेतु: मुद्रण संस्कृति · भारत में राष्ट्रवाद (सांस्कृतिक एकता)'),
      summary: b('From Ashokan edicts and palm-leaf manuscripts to Takshashila, Nalanda, and trade guilds, T05 builds the cultural-institutional root for Class X Print Culture and Nationhood.', 'अशोक के शिलालेखों व ताड़पत्रों से नालंदा और व्यापार श्रेणियों तक, T05 कक्षा X की मुद्रण संस्कृति व राष्ट्र-निर्माण की नींव रखता है।'),
    },
    tours: [
      { az: -0.75, pol: 1.05, r: 15, en: 'Step 1 · Stupa / Sabha / Chola Temple: Compare schematic examples from different periods; they are not one continuous institution.', hi: 'चरण 1 · स्तूप / सभा / चोल मंदिर: अलग कालों के योजनाबद्ध उदाहरणों की तुलना करें; वे एक निरंतर संस्था नहीं हैं।' },
      { az: 0.35, pol: 1.08, r: 14, en: 'Step 2 · Edict & Metallurgy Pillar: Compare a schematic Ashokan inscription with a corrosion-resistant iron pillar.', hi: 'चरण 2 · अभिलेख व धातु स्तंभ: अशोक के योजनाबद्ध अभिलेख और जंग-प्रतिरोधी लौह स्तंभ की तुलना करें।' },
      { az: 1.1, pol: 1.05, r: 15, en: 'Step 3 · Evidence & Shreni Precint: Verify manuscripts, Kudavolai ballot pots, and guild trade along the Uttarapatha.', hi: 'चरण 3 · प्रमाण मेज़ व श्रेणी मार्ग: पांडुलिपि सत्यापन, कुदावोलई चुनाव घड़ा और श्रेणी व्यापार देखें।' },
    ],
    ar: {
      id: 'cbq-t05-ar',
      assertion: b('Many Ashokan inscriptions use Prakrit with Brahmi or Kharoshthi; others use Greek or Aramaic.', 'अशोक के कई अभिलेख ब्राह्मी या खरोष्ठी में प्राकृत हैं; अन्य यूनानी या अरामी में हैं।'),
      reason: b('Using languages familiar in different regions could help communicate royal messages to varied audiences.', 'अलग क्षेत्रों की परिचित भाषाएँ शाही संदेश अलग लोगों तक पहुँचाने में मदद कर सकती थीं।'),
      correct: 'A',
      explain: b('Regional languages and scripts could aid communication, although not everyone could read and inscriptions alone do not show how every message was received.', 'क्षेत्रीय भाषाएँ और लिपियाँ संवाद में मदद कर सकती थीं, पर सभी पढ़ नहीं सकते थे और अभिलेख अकेले हर संदेश की प्रतिक्रिया नहीं बताते।'),
    },
    caseQ: {
      id: 'cbq-t05-case',
      passage: b('Source Case: Inscriptions from ancient India record shrenis (merchant & craft guilds) acting almost like early banks — accepting deposits, paying steady interest, and funding temples or roads.', 'स्रोत प्रसंग: प्राचीन भारतीय अभिलेखों में “श्रेणियों” (व्यापारी व शिल्प संघों) का उल्लेख है जो जमा स्वीकार करती थीं, ब्याज देती थीं और सार्वजनिक कार्यों में धन लगाती थीं।'),
      stem: b('What does this evidence reveal about India’s economy before 1000 CE?', 'यह प्रमाण 1000 ई. से पूर्व भारत की अर्थव्यवस्था के बारे में क्या दर्शाता है?'),
      options: [
        { id: 'guild', ...b('Organised credit, craft specialisation & self-governing trade guilds linked rural and urban markets', 'संगठित ऋण व्यवस्था, शिल्प विशेषज्ञता व स्वायत्त श्रेणियाँ बाज़ारों को जोड़ती थीं') },
        { id: 'barter', ...b('Only isolated subsistence barter existed across the entire subcontinent', 'पूरे उपमहाद्वीप में केवल अलग-थलग वस्तु-विनिमय ही होता था'), why: b('Interest-bearing guild deposits and coin hoards prove monetised credit networks.', 'ब्याज वाले जमा और सिक्के विकसित व्यापार तंत्र सिद्ध करते हैं।') },
      ],
      correct: 'guild',
      explain: b('Shrenis provided trusted institutional rules, quality standards, and capital across long routes like Uttarapatha.', 'श्रेणियों ने उत्तरपथ जैसे मार्गों पर गुणवत्ता, विश्वास और पूंजी की संस्थागत व्यवस्था दी।'),
    },
  },

  T06: {
    cgs: ['CG5'],
    codes: ['C5.1', 'C5.2', 'C5.4'],
    skill: b('Constitutional & Institutional Comparison', 'संवैधानिक व संस्थागत तुलना'),
    classX: {
      chapters: b('Class X Bridge: Ch.1 Power Sharing · Ch.2 Federalism · Ch.5 Outcomes of Democracy', 'कक्षा X सेतु: सत्ता की साझेदारी · संघवाद · लोकतंत्र के परिणाम'),
      summary: b('Evaluating democracies vs non-democracies and parliamentary vs presidential accountability directly prepares students for Class X’s Power Sharing and Outcomes of Democracy.', 'लोकतांत्रिक कसौटी व संसदीय जवाबदेही कक्षा X के सत्ता की साझेदारी और लोकतंत्र के परिणाम अध्यायों की सीधी तैयारी है।'),
    },
    tours: [
      { az: 0.0, pol: 1.02, r: 16, en: 'Step 1 · Parliamentary Rotunda: Colonnade chamber uniting elected representatives.', hi: 'चरण 1 · संसदीय मंडप: निर्वाचित प्रतिनिधियों को जोड़ने वाला स्तंभ-कक्ष।' },
      { az: 0.85, pol: 0.95, r: 15, en: 'Step 2 · Majority vs Opposition Seats: Watch green & red benches shift with confidence support.', hi: 'चरण 2 · बहुमत व विपक्ष: समर्थन प्रतिशत बदलने पर सीटों का संतुलन देखें।' },
      { az: -0.75, pol: 0.55, r: 16, en: 'Step 3 · Speaker & Executive Podium: Executive stays accountable to the legislature daily.', hi: 'चरण 3 · कार्यपालिका मंच: संसदीय प्रणाली में सरकार सदन के प्रति उत्तरदायी है।' },
    ],
    ar: {
      id: 'cbq-t06-ar',
      assertion: b('Holding regular elections alone does not guarantee that a country is truly democratic.', 'केवल नियमित चुनाव करा लेने भर से कोई देश सच्चा लोकतंत्र नहीं बन जाता।'),
      reason: b('A genuine democracy also requires equal voting weight, free opposition/media, protection of rights, and rule of law.', 'सच्चे लोकतंत्र के लिए समान मताधिकार, स्वतंत्र विपक्ष व मीडिया, अधिकारों की सुरक्षा और कानून का शासन भी अनिवार्य है।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains A — elections must offer real choice under fair constitutional rules.', 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या करता है।'),
    },
    caseQ: {
      id: 'cbq-t06-case',
      passage: b('Source Case: The tenth-century Uttaramerur inscriptions describe selection of eligible village committee members by drawing palm-leaf lots, and list qualifications and disqualifications. Eligibility was restricted.', 'स्रोत प्रसंग: दसवीं सदी के उत्तरमेरूर अभिलेख पात्र ग्राम समिति सदस्यों के ताड़पत्र पर्ची से चयन और योग्यता-अयोग्यता के नियम बताते हैं। पात्रता सीमित थी।'),
      stem: b('What can we learn from these rules, and what do they not establish?', 'इन नियमों से क्या पता चलता है और वे क्या सिद्ध नहीं करते?'),
      options: [
        { id: 'rules', ...b('There were written selection and accountability rules for eligible candidates, but not universal adult suffrage.', 'पात्र उम्मीदवारों के चयन और जवाबदेही के लिखित नियम थे, पर सार्वभौमिक वयस्क मताधिकार नहीं।') },
        { id: 'dyn', ...b('Every adult villager could vote on equal terms.', 'हर वयस्क ग्रामीण समान रूप से मतदान कर सकता था।'), why: b('The inscriptions set qualifications that restricted participation; they do not establish universal suffrage.', 'अभिलेखों की योग्यता शर्तें भागीदारी सीमित करती थीं; वे सार्वभौमिक मताधिकार सिद्ध नहीं करतीं।') },
      ],
      correct: 'rules',
      explain: b('The rules provide evidence of local selection and accountability in one place and time; they should not be equated with modern universal voting rights.', 'नियम एक स्थान और समय में स्थानीय चयन और जवाबदेही का प्रमाण हैं; इन्हें आधुनिक सार्वभौमिक मताधिकार के समान नहीं मानना चाहिए।'),
    },
  },

  T07: {
    cgs: ['CG5', 'CG6', 'CG9'],
    codes: ['C5.2', 'C5.3', 'C5.4', 'C5.5', 'C6.2', 'C9.1'],
    skill: b('Electoral Data Literacy & Fair Representation', 'निर्वाचन आँकड़ा साक्षरता व निष्पक्ष प्रतिनिधित्व'),
    classX: {
      chapters: b('Class X Bridge: Ch.4 Political Parties · Ch.1 Power Sharing (Coalitions)', 'कक्षा X सेतु: राजनीतिक दल · सत्ता की साझेदारी (गठबंधन)'),
      summary: b('FPTP vs Proportional Representation, party systems, and coalition dynamics in T07 feed directly into Class X’s Political Parties and Coalition Federalism.', 'निर्वाचन प्रणालियाँ, दलीय व्यवस्था और गठबंधन वार्ता सीधे कक्षा X के राजनीतिक दल अध्याय से जुड़ते हैं।'),
    },
    tours: [
      { az: 0.55, pol: 1.05, r: 16, en: 'Step 1 · Illustrative ten-seat grid: this is not a real map or a live result.', hi: 'चरण 1 · चित्रात्मक दस-सीट ग्रिड: यह असली नक्शा या ताज़ा परिणाम नहीं है।' },
      { az: -0.75, pol: 0.95, r: 15, en: 'Step 2 · Equal towers: compare actual toy seat counts in the 2D result instead.', hi: 'चरण 2 · समान स्तंभ: काल्पनिक सीट गिनती की तुलना 2D परिणाम में करें।' },
      { az: 0.0, pol: 0.3, r: 18, en: 'Step 3 · Top view: use the separate 2D nine-block map to test boundaries.', hi: 'चरण 3 · शीर्ष दृश्य: सीमाएँ परखने के लिए अलग 2D नौ-ब्लॉक मानचित्र देखें।' },
    ],
    ar: {
      id: 'cbq-t07-ar',
      assertion: b('In a First-Past-The-Post (FPTP) system, a party with 40% of total votes can still win over 60% of seats.', 'फर्स्ट-पास्ट-द-पोस्ट (FPTP) प्रणाली में 40% कुल मत पाने वाला दल भी 60% से अधिक सीटें जीत सकता है।'),
      reason: b('FPTP awards each single-member constituency separately to whichever candidate gets the most votes there, not proportionally nationwide.', 'FPTP में हर क्षेत्र अलग विजेता चुनता है; सीटें देशव्यापी मत-प्रतिशत के अनुपात में नहीं बँटतीं।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains A — fragmented opposition votes let a plurality winner sweep seats.', 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या है: मतों के विभाजन से बहुलता विजेता अधिक सीटें पा सकता है।'),
    },
    caseQ: {
      id: 'cbq-t07-case',
      passage: b('Data Case: A 100-seat Assembly has Party A (38 seats), Party B (34 seats), Party C (18 seats), and Party D (10 seats). No single party holds 51 seats.', 'आँकड़ा प्रसंग: 100 सीटों वाली विधानसभा में दल A को 38, दल B को 34, दल C को 18 और दल D को 10 सीटें मिलीं। किसी एक के पास 51 सीटें नहीं हैं।'),
      stem: b('Which minimal winning coalition gives Party A a stable majority without an unnecessary surplus partner?', 'बिना अनावश्यक अतिरिक्त सहयोगी के दल A को न्यूनतम बहुमत गठबंधन कौन देता है?'),
      options: [
        { id: 'ac', ...b('Party A + Party C (38 + 18 = 56 seats)', 'दल A + दल C (38 + 18 = 56 सीटें)') },
        { id: 'ad', ...b('Party A + Party D (38 + 10 = 48 seats)', 'दल A + दल D (38 + 10 = 48 सीटें)'), why: b('48 is still short of the 51-seat majority mark.', '48 सीटें 51 के बहुमत से कम हैं।') },
      ],
      correct: 'ac',
      explain: b('38 + 18 = 56 seats exceeds 51; neither partner alone has a majority. This arithmetic does not guarantee an agreement or stability.', '38 + 18 = 56 सीटें 51 से अधिक हैं; अकेले किसी साझेदार का बहुमत नहीं है। यह गणना समझौते या स्थिरता की गारंटी नहीं देती।'),
    },
  },

  T08: {
    cgs: ['CG8'],
    codes: ['C8.2', 'C8.5'],
    skill: b('Trade-Off Analysis & Welfare Economics', 'विकल्प-लागत विश्लेषण व कल्याण अर्थशास्त्र'),
    classX: {
      chapters: b('Class X Bridge: Ch.1 Development (Income + Human Indicators) · Ch.2 Sectors of Indian Economy', 'कक्षा X सेतु: विकास (आय व मानव सूचकांक) · भारतीय अर्थव्यवस्था के क्षेत्रक'),
      summary: b('Scarcity, opportunity cost, mixed-economy safety nets, and human well-being beyond money lead straight into Class X’s Development (HDI/IMR/literacy) and Sectors.', 'दुर्लभता, अवसर-लागत व कल्याण सुरक्षा-जाल सीधे कक्षा X के विकास व क्षेत्रक अध्यायों की नींव रखते हैं।'),
    },
    tours: [
      { az: -0.6, pol: 1.05, r: 16, en: 'Step 1 · Grain vs Vegetable Plots: Resources shifted to one crop reduce the other (PPF trade-off).', hi: 'चरण 1 · अनाज बनाम सब्ज़ी: एक फसल बढ़ाने पर दूसरी घटती है (अवसर लागत)।' },
      { az: 0.7, pol: 1.0, r: 15, en: 'Step 2 · Solar Tech House: In this toy, technology raises both crop maxima; real changes may differ.', hi: 'चरण 2 · सौर तकनीक घर: मॉडल में तकनीक से दोनों अधिकतम बढ़ते हैं; वास्तविक बदलाव अलग हो सकते हैं।' },
      { az: 0.1, pol: 0.4, r: 18, en: 'Step 3 · Island Frontier View: Spot idle capacity inside vs efficient points along the edge.', hi: 'चरण 3 · सीमांत दृश्य: अप्रयुक्त क्षमता बनाम पूर्ण दक्षता बिंदु देखें।' },
    ],
    ar: {
      id: 'cbq-t08-ar',
      assertion: b('Even a wealthy household or national government faces the economic problem of scarcity.', 'धनी परिवार हो या राष्ट्रीय सरकार, सभी को दुर्लभता की आर्थिक समस्या का सामना करना पड़ता है।'),
      reason: b('Time, land, labour and budgets are limited while households and governments have competing possible uses for them.', 'भूमि, श्रम, समय और बजट सीमित हैं जबकि परिवार और सरकार उनके कई संभावित उपयोगों के बीच चुनते हैं।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains A — scarcity applies whenever resources are finite against competing uses.', 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या है — सीमित संसाधनों के कारण चयन सदैव अनिवार्य है।'),
    },
    caseQ: {
      id: 'cbq-t08-case',
      passage: b('Fictional case: A farm family faces a ₹15,000 hospital bill. Assume a hypothetical support scheme pays 70% of this bill; other expenses and eligibility are not modelled.', 'काल्पनिक प्रसंग: किसान परिवार के सामने ₹15,000 का अस्पताल बिल है। मानें कि काल्पनिक सहायता उसका 70% चुकाती है; अन्य खर्च और पात्रता मॉडल में नहीं हैं।'),
      stem: b('How can the assumed safety net help in this example, and what remains uncertain?', 'इस उदाहरण में मानी गई सुरक्षा सहायता कैसे मदद कर सकती है और क्या अनिश्चित रहता है?'),
      options: [
        { id: 'debt', ...b('₹4,500 remains; support can reduce the burden but does not guarantee the family avoids debt', '₹4,500 बाकी है; सहायता बोझ घटा सकती है पर ऋण से बचने की गारंटी नहीं देती') },
        { id: 'ban', ...b('₹0 remains and every family is guaranteed to avoid poverty', '₹0 बाकी है और हर परिवार की गरीबी से बचने की गारंटी है'), why: b('70% of ₹15,000 is ₹10,500, so ₹4,500 remains. The family may have other expenses and resources.', '₹15,000 का 70% ₹10,500 है, इसलिए ₹4,500 बाकी है। परिवार के अन्य खर्च और संसाधन भी हो सकते हैं।') },
      ],
      correct: 'debt',
      explain: b('₹15,000 − ₹10,500 = ₹4,500. Support may reduce hardship; this example cannot predict debt, asset sales or poverty.', '₹15,000 − ₹10,500 = ₹4,500। सहायता कठिनाई घटा सकती है; यह उदाहरण ऋण, संपत्ति बिक्री या गरीबी का पूर्वानुमान नहीं देता।'),
    },
  },

  T09: {
    cgs: ['CG7'],
    codes: ['C7.1'],
    skill: b('Market Equilibrium Modelling & Policy Impact Analysis', 'बाज़ार संतुलन मॉडलिंग व नीति प्रभाव विश्लेषण'),
    classX: {
      chapters: b('Class X Bridge: Ch.3 Money & Credit · Ch.4 Globalisation & Indian Economy · Ch.5 Consumer Rights', 'कक्षा X सेतु: मुद्रा व साख · वैश्वीकरण · उपभोक्ता अधिकार'),
      summary: b('Supply/demand equilibrium, market failures, information asymmetry, and consumer protection directly prepare students for Class X Credit Markets, Global Competition, and Consumer Rights.', 'माँग-पूर्ति संतुलन, सूचना असमानता व बाज़ार विफलता सीधे कक्षा X के ऋण बाज़ार व उपभोक्ता अधिकारों से जुड़ते हैं।'),
    },
    tours: [
      { az: 0.4, pol: 1.08, r: 15, en: 'Step 1 · Market Balance Scale: Left demand crate vs right supply crate tipping with price.', hi: 'चरण 1 · मंडी संतुलन तराजू: कीमत बदलने पर माँग व पूर्ति पलड़ों का झुकाव देखें।' },
      { az: -0.7, pol: 1.0, r: 15, en: 'Step 2 · Equilibrium Pivot: At P*, buyer willingness matches seller supply cleanly.', hi: 'चरण 2 · संतुलन धुरी: P* पर खरीदार की माँग और विक्रेता की पूर्ति बराबर होती है।' },
      { az: 0.2, pol: 0.65, r: 17, en: 'Step 3 · Streetlight Village View (Public Goods tab): Shared light serves payers & free-riders alike.', hi: 'चरण 3 · सार्वजनिक बत्ती दृश्य: साझे प्रकाश से हर घर लाभ उठाता है।' },
    ],
    ar: {
      id: 'cbq-t09-ar',
      assertion: b('A binding price ceiling set sharply below market equilibrium often creates queues or black-market pressure.', 'संतुलन कीमत से काफी नीचे तय की गई अनिवार्य कीमत सीमा प्रायः कतारें या काला-बाज़ारी का दबाव बनाती है।'),
      reason: b('At the artificially low price, quantity demanded rises while suppliers cut production, leaving an excess demand shortage.', 'कम कीमत पर उपभोक्ता अधिक माँग करते हैं जबकि उत्पादक पूर्ति घटाते हैं, जिससे कमी उत्पन्न होती है।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains A — disequilibrium gaps create rationing problems unless supply expands.', 'A और R दोनों सत्य हैं तथा R, A की सही व्याख्या है — माँग-पूर्ति अंतर से कमी जन्म लेती है।'),
    },
    caseQ: {
      id: 'cbq-t09-case',
      passage: b('Source Case: When a city installs solar streetlights on a public road, one resident walking at night does not reduce light for the next passerby, and non-taxpayers cannot easily be blocked from using the beam.', 'स्रोत प्रसंग: किसी सड़क पर सौर स्ट्रीटलाइट लगने पर एक राहगीर के चलने से दूसरे की रोशनी कम नहीं होती, और कर न देने वाले को भी रोशनी से रोका नहीं जा सकता।'),
      stem: b('Which two economic traits classify this streetlamp as a "Public Good"?', 'कौन-सी दो आर्थिक विशेषताएँ इसे “सार्वजनिक वस्तु” बनाती हैं?'),
      options: [
        { id: 'pub', ...b('Non-excludable and Non-rival → leads to free-riding unless funded collectively', 'अपवर्जन-रहित व प्रतिद्वंद्विता-रहित → सामूहिक कर के बिना फ्री-राइडर समस्या') },
        { id: 'priv', ...b('Excludable and Rival like a mango in a shop', 'दुकान के आम की तरह अपवर्जनीय व प्रतिद्वंद्वी'), why: b('Public road lighting serves everyone simultaneously without exclusion.', 'सड़क का प्रकाश एक साथ सभी को बिना किसी रोक-टोक के मिलता है।') },
      ],
      correct: 'pub',
      explain: b('Because private firms cannot easily charge non-payers, local governments finance public goods via taxes.', 'निजी विक्रेता भुगतान न करने वालों को रोक नहीं सकते, इसलिए सरकार करों से सार्वजनिक वस्तुएँ उपलब्ध कराती है।'),
    },
  },

  T10: {
    cgs: ['CG4'],
    codes: ['C4.1', 'C4.2'],
    skill: b('3D Bathymetry, Blue Economy & Coastal Disaster Readiness', '3D महासागर उच्चावच, नीली अर्थव्यवस्था व तटीय सुरक्षा'),
    classX: {
      chapters: b('Class X Bridge: Ch.7 Lifelines of National Economy (Major Sea Ports) · Ch.5 Offshore Energy (Mumbai High)', 'कक्षा X सेतु: राष्ट्रीय अर्थव्यवस्था की जीवन रेखाएँ (बंदरगाह) · अपतटीय तेल क्षेत्र'),
      summary: b('Continental shelves host Class X’s Mumbai High oilfields and rich fisheries; deep ports like Visakhapatnam, Paradip, Haldia, and Kochi anchor India’s maritime lifelines.', 'महाद्वीपीय मग्नतट मुंबई हाई तेल क्षेत्र व मत्स्यन का आधार हैं; विशाखापत्तनम, पारादीप व कोच्चि भारत के प्रमुख समुद्री बंदरगाह हैं।'),
    },
    tours: [
      { az: -0.8, pol: 1.05, r: 17, en: 'Step 1 · Continental Shelf: Shallow sunlit coastal ledge teeming with fish & ports.', hi: 'चरण 1 · महाद्वीपीय मग्नतट: उथला सूर्य-प्रकाशित तट जहाँ मछलियाँ व बंदरगाह हैं।' },
      { az: 0.35, pol: 1.15, r: 16, en: 'Step 2 · Deep Ocean Trench: Abyssal subduction drop thousands of metres below sea level.', hi: 'चरण 2 · गहरा समुद्री गर्त: प्लेट धँसाव से बना हजारों मीटर गहरा गर्त।' },
      { az: 0.95, pol: 0.85, r: 17, en: 'Step 3 · Mid-Ocean Ridge: Divergent volcanic spine forming fresh ocean crust.', hi: 'चरण 3 · मध्य-महासागरीय कटक: अपसारी सीमा जहाँ नई समुद्री पर्पटी बनती है।' },
    ],
    ar: {
      id: 'cbq-t10-ar',
      assertion: b('A tsunami may be hard to notice offshore yet become dangerous near a coast.', 'सुनामी खुले समुद्र में पहचानना कठिन हो सकती है, फिर भी तट के पास खतरनाक बन सकती है।'),
      reason: b('As depth decreases, long waves slow and shoaling can increase their height; local coastal conditions also matter.', 'गहराई घटने पर लंबी लहरें धीमी होती हैं और उथले जल में ऊँची हो सकती हैं; स्थानीय तटीय परिस्थितियाँ भी महत्त्वपूर्ण हैं।'),
      correct: 'A',
      explain: b('Both statements describe shoaling. Wave height and timing vary; a nearby tsunami may arrive before an official alert, so follow natural warnings immediately.', 'दोनों कथन उथले जल का प्रभाव बताते हैं। ऊँचाई व समय बदलते हैं; पास की सुनामी आधिकारिक चेतावनी से पहले आ सकती है, इसलिए प्राकृतिक संकेत पर तुरंत कार्रवाई करें।'),
    },
    caseQ: {
      id: 'cbq-t10-case',
      passage: b('Fictional case: a coastal fishery catches heavily for several seasons, including young fish, while habitat is under pressure. No local stock survey or income data are provided.', 'काल्पनिक प्रसंग: तटीय मत्स्य क्षेत्र में कई मौसमों से अधिक मछली, छोटी मछलियाँ भी, पकड़ी जा रही हैं और आवास पर दबाव है। स्थानीय भंडार या आय के आँकड़े नहीं दिए गए।'),
      stem: b('What is a reasonable concern and next step?', 'क्या उचित चिंता और अगला कदम है?'),
      options: [
        { id: 'coll', ...b('Stocks and future livelihoods could be at risk; assess evidence and discuss management with affected communities.', 'भंडार और भविष्य की आजीविका खतरे में हो सकती है; साक्ष्य जाँचें और प्रभावित समुदायों से प्रबंधन पर चर्चा करें।') },
        { id: 'inf', ...b('Marine fish stocks multiply infinitely regardless of catch size.', 'पकड़ चाहे जितनी हो, मछलियाँ असीमित रूप से बढ़ती रहती हैं।'), why: b('Fish populations can be depleted, though actual outcomes need evidence.', 'मत्स्य आबादी घट सकती है, पर वास्तविक परिणाम के लिए साक्ष्य चाहिए।') },
      ],
      correct: 'coll',
      explain: b('Overfishing and habitat loss can threaten reproduction and livelihoods. Closures or gear rules can have benefits and costs; their success and access to support are not guaranteed.', 'अति-मत्स्यन और आवास हानि प्रजनन व आजीविका को खतरे में डाल सकते हैं। बंद अवधि या जाल नियमों के लाभ और लागत हो सकते हैं; सफलता और सहायता की गारंटी नहीं।'),
    },
  },

  T11: {
    cgs: ['CG4', 'CG6', 'CG9'],
    codes: ['C4.3', 'C4.4', 'C4.5', 'C4.6', 'C9.1'],
    skill: b('Biodiversity Conservation & Indigenous Ecological Knowledge', 'जैव-विविधता संरक्षण व पारंपरिक पारिस्थितिक ज्ञान'),
    classX: {
      chapters: b('Class X Bridge: Ch.2 Forest and Wildlife Resources (Sacred Groves, JFM, Project Tiger, Reserves)', 'कक्षा X सेतु: वन एवं वन्य जीव संसाधन (पवित्र उपवन, प्रोजेक्ट टाइगर, JFM)'),
      summary: b('Class IX biomes, biosphere reserves, and Sarna/sacred groves map almost 1-to-1 into Class X’s Forest & Wildlife Resources and Joint Forest Management (JFM).', 'कक्षा IX के बायोम, जैवमंडल क्षेत्र और सरना/पवित्र उपवन सीधे कक्षा X के वन व वन्यजीव संरक्षण अध्याय से जुड़ते हैं।'),
    },
    tours: [
      { az: 0.0, pol: 1.02, r: 15, en: 'Step 1 · Sacred Sal Grove: Community-protected stone ring & ancient trees.', hi: 'चरण 1 · पवित्र साल उपवन: समुदाय द्वारा संरक्षित देव-कुंज व पुराने वृक्ष।' },
      { az: 0.85, pol: 1.0, r: 16, en: 'Step 2 · Forest Watchtower: Fire-risk prevention & wildlife corridor monitoring.', hi: 'चरण 2 · वन निरीक्षण मीनार: वनाग्नि रोकथाम व वन्यजीव गलियारे की निगरानी।' },
      { az: -0.75, pol: 0.55, r: 17, en: 'Step 3 · Canopy & Stream Overview: Healthy forest cover protects soil moisture and biodiversity.', hi: 'चरण 3 · कैनोपी व धारा: घना वन आवरण नमी और जैव-विविधता बचाता है।' },
    ],
    ar: {
      id: 'cbq-t11-ar',
      assertion: b('Some community-protected sacred groves provide habitat for native plants and animals.', 'समुदाय द्वारा संरक्षित कुछ पवित्र उपवन स्थानीय पौधों और जीवों को आवास देते हैं।'),
      reason: b('In some groves, shared customary restrictions can reduce damaging use of the habitat.', 'कुछ उपवनों में साझा पारंपरिक सीमाएँ आवास के हानिकारक उपयोग को घटा सकती हैं।'),
      correct: 'A',
      explain: b('Both statements describe how customary protection can help habitat persist. Rules and outcomes vary between groves.', 'दोनों कथन बताते हैं कि पारंपरिक संरक्षण आवास बचाने में कैसे मदद कर सकता है। उपवनों में नियम और परिणाम अलग हैं।'),
    },
    caseQ: {
      id: 'cbq-t11-case',
      passage: b('Fictional case: Residents of a forest-edge village propose guided visits and habitat monitoring. Some depend on forest produce, and people want decisions to respect their rights and livelihoods.', 'काल्पनिक प्रसंग: वन किनारे के गाँव के निवासी निर्देशित भ्रमण और आवास निगरानी का प्रस्ताव रखते हैं। कुछ वनोपज पर निर्भर हैं और लोग चाहते हैं कि निर्णय उनके अधिकारों व आजीविका का सम्मान करें।'),
      stem: b('Why consider meaningful participation by forest-dwelling communities?', 'वनवासी समुदायों की सार्थक भागीदारी पर विचार क्यों करें?'),
      options: [
        { id: 'jfm', ...b('Local knowledge, rights and livelihoods can inform conservation decisions.', 'स्थानीय ज्ञान, अधिकार और आजीविका संरक्षण निर्णयों में मदद कर सकते हैं।') },
        { id: 'clear', ...b('Because every tourism project automatically protects every species.', 'क्योंकि हर पर्यटन परियोजना हर प्रजाति को अपने आप बचाती है।'), why: b('Tourism can also disturb habitats or distribute costs and benefits unevenly.', 'पर्यटन आवास को परेशान कर सकता है या लागत व लाभ असमान बाँट सकता है।') },
      ],
      correct: 'jfm',
      explain: b('Participation can improve decisions, but benefits and conservation outcomes are not guaranteed. Applicable forest rights and local rules matter.', 'भागीदारी निर्णयों में सुधार कर सकती है, पर लाभ और संरक्षण की गारंटी नहीं है। लागू वन अधिकार और स्थानीय नियम महत्त्वपूर्ण हैं।'),
    },
  },

  T12: {
    cgs: ['CG1', 'CG3', 'CG9'],
    codes: ['C1.3', 'C1.4', 'C3.1'],
    skill: b('Architectural Analysis & Regional Synthesis (1000–1700 CE)', 'स्थापत्य विश्लेषण व क्षेत्रीय संश्लेषण'),
    classX: {
      chapters: b('Class X Bridge: Ch.2 Nationalism in India · Ch.5 Print Culture (Bhakti & Regional Languages)', 'कक्षा X सेतु: भारत में राष्ट्रवाद · मुद्रण संस्कृति (भक्ति साहित्य व क्षेत्रीय भाषाएँ)'),
      summary: b('Regional-language devotional literature is one thread you can follow into Class X, where vernacular texts and print appear. The link is thematic, not a claim that Bhakti caused later nationalism.', 'क्षेत्रीय भाषाओं का भक्ति साहित्य एक सूत्र है जिसे कक्षा X में लोकभाषा ग्रंथों व मुद्रण तक जोड़ा जा सकता है। यह विषयगत जुड़ाव है, यह दावा नहीं कि भक्ति ने बाद के राष्ट्रवाद को जन्म दिया।'),
    },
    tours: [
      { az: 0.2, pol: 1.05, r: 16, en: 'Step 1 · Bent Defensive Gate (Hatipol): Forces charging attackers to turn sharply under watch.', hi: 'चरण 1 · टेढ़ा प्रवेश द्वार: हमलावरों की गति तोड़ने वाली रणनीतिक सुरक्षा रचना।' },
      { az: 1.15, pol: 0.95, r: 15, en: 'Step 2 · Round Corner Bastions: Rounded stone burj give defenders wide field of view.', hi: 'चरण 2 · गोल बुर्ज व प्राचीर: चारों दिशाओं में निगरानी और सुरक्षा देने वाले स्तंभ।' },
      { az: -0.45, pol: 0.38, r: 16, en: 'Step 3 · Rock-Cut Water Cisterns: Rainwater harvesting inside hill forts sustained long sieges.', hi: 'चरण 3 · चट्टानी जल कुंड: पहाड़ी किलों में वर्षा जल संचयन से लंबी घेराबंदी झेली जाती थी।' },
    ],
    ar: {
      id: 'cbq-t12-ar',
      assertion: b('Indian hill forts from Chittorgarh and Raigad to Golconda placed rock-cut water tanks and granaries high inside the ramparts.', 'चित्तौड़गढ़ व रायगढ़ से गोलकुंडा तक भारतीय पहाड़ी दुर्गों में प्राचीरों के भीतर ही जल-कुंड व अन्नागार बनाए जाते थे।'),
      reason: b('Stored water and grain could help defenders hold out for months without descending to the plains.', 'संचित जल व अनाज रक्षकों को बिना मैदान में उतरे महीनों तक टिके रहने में मदद कर सकता था।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains why such reserves mattered. Sieges could still end by assault, talks or betrayal, so reserves did not guarantee survival.', 'A और R दोनों सत्य हैं तथा R बताता है कि ऐसे भंडार क्यों महत्त्वपूर्ण थे। फिर भी घेराबंदी आक्रमण, वार्ता या विश्वासघात से भी समाप्त हो सकती थी, इसलिए भंडार बचाव की गारंटी नहीं थे।'),
    },
    caseQ: {
      id: 'cbq-t12-case',
      passage: b('Source Case: Saints and poets such as Kabir, Mirabai, Ravidas, Guru Nanak and Tukaram composed verses (for example dohas and abhangs) in the spoken languages of their regions, not only in courtly or scholarly languages.', 'स्रोत प्रसंग: कबीर, मीराबाई, रविदास, गुरु नानक और तुकाराम जैसे संतों-कवियों ने केवल दरबारी या विद्वत-भाषाओं में नहीं, अपने क्षेत्र की बोलचाल की भाषाओं में पद (जैसे दोहे व अभंग) रचे।'),
      stem: b('What social and historical effect did composing in vernacular languages achieve across 1000–1700 CE?', '1000–1700 ई. में लोकभाषाओं में रचना करने का क्या सामाजिक व ऐतिहासिक प्रभाव पड़ा?'),
      options: [
        { id: 'bhakti', ...b('Helped widen who could listen and take part, including many ordinary people and some women, and enriched regional literature', 'किसे सुनने व भाग लेने का अवसर मिले, इसका दायरा बढ़ाने में मदद की, जिसमें अनेक आम लोग व कुछ महिलाएँ थीं, और क्षेत्रीय साहित्य समृद्ध हुआ') },
        { id: 'isol', ...b('Stopped all trade and travel across Indian kingdoms', 'भारतीय राज्यों के बीच सारा व्यापार व यात्रा बंद हो गई'), why: b('Pilgrimage, song and travel connected many regions; they did not stop movement.', 'तीर्थ, गीत व यात्रा ने अनेक क्षेत्रों को जोड़ा; इन्होंने आवागमन नहीं रोका।') },
      ],
      correct: 'bhakti',
      explain: b('Writing in spoken languages helped ideas reach wider audiences and strengthened regional literatures; each tradition’s message and reach differed.', 'बोलचाल की भाषाओं में रचना से विचार व्यापक श्रोताओं तक पहुँचे और क्षेत्रीय साहित्य सशक्त हुआ; हर परंपरा का संदेश व प्रसार भिन्न था।'),
    },
  },

  T13: {
    cgs: ['CG1', 'CG2', 'CG6', 'CG9'],
    codes: ['C1.2', 'C1.4', 'C2.3', 'C6.1', 'C9.1'],
    skill: b('Global Network Mapping & IKS Provenance Analysis', 'वैश्विक नेटवर्क मानचित्रण व भारतीय ज्ञान परंपरा विश्लेषण'),
    classX: {
      chapters: b('Class X Bridge (IDP Core): Ch.3 Making of a Global World · Ch.4 Globalisation · Ch.7 Lifelines', 'कक्षा X सेतु (IDP केंद्र): भूमंडलीकृत विश्व · वैश्वीकरण · अर्थव्यवस्था की जीवन रेखाएँ'),
      summary: b('A starting point for Class X themes on a global world and lifelines of the economy: compare how Indian Ocean spice and cotton routes of the past differ from, and connect to, modern ports and supply chains. Check the current Class X syllabus for what is required.', 'कक्षा X के वैश्विक विश्व व अर्थव्यवस्था की जीवन-रेखाओं के विषयों का आरंभ-बिंदु: अतीत के हिंद महासागर के मसाला-कपास मार्ग आधुनिक बंदरगाहों व आपूर्ति-शृंखलाओं से कैसे भिन्न व जुड़े हैं, इसकी तुलना करें। आवश्यकता हेतु वर्तमान कक्षा X पाठ्यक्रम देखें।'),
    },
    tours: [
      { az: 0.1, pol: 1.15, r: 14, en: 'Step 1 · Indian Port Crossroads: Lothal, Muziris & Tamralipti anchoring monsoon trade.', hi: 'चरण 1 · भारतीय बंदरगाह संगम: लोथल, मुज़िरिस व ताम्रलिप्ति मानसून व्यापार के केंद्र।' },
      { az: -0.75, pol: 1.05, r: 15, en: 'Step 2 · Westward Spice Arc: Pepper, textiles & Indian numerals travelling to Red Sea & Rome.', hi: 'चरण 2 · पश्चिमी मसाला मार्ग: काली मिर्च, वस्त्र व भारतीय अंक लाल सागर व रोम तक गए।' },
      { az: 0.85, pol: 1.05, r: 15, en: 'Step 3 · Suvarnabhumi Arc: Cultural, script & architectural ties across Southeast Asia.', hi: 'चरण 3 · सुवर्णभूमि मार्ग: दक्षिण-पूर्व एशिया के साथ लिपि, कला व सांस्कृतिक आदान-प्रदान।' },
    ],
    ar: {
      id: 'cbq-t13-ar',
      assertion: b('Knowledge of the seasonally reversing monsoon winds helped sailors cross the Indian Ocean long before steamships.', 'मौसम के साथ पलटने वाली मानसूनी हवाओं की समझ ने भाप-जहाज़ों से बहुत पहले नाविकों को हिंद महासागर पार करने में मदद की।'),
      reason: b('Sailors could ride Southwest monsoon winds eastward to India in summer and catch Northeast monsoon winds westward in winter.', 'नाविक गर्मियों में दक्षिण-पश्चिम मानसून से भारत की ओर और सर्दियों में उत्तर-पूर्व मानसून से पश्चिम की ओर लौट सकते थे।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains A: predictable seasonal winds shaped when ships sailed between the Red Sea, India and Southeast Asia. Local sailors knew the winds long before Greek and Roman writers described them.', 'A और R दोनों सत्य हैं तथा R, A की व्याख्या करता है: नियमित मौसमी हवाओं ने तय किया कि लाल सागर, भारत व दक्षिण-पूर्व एशिया के बीच जहाज़ कब चलें। स्थानीय नाविक इन हवाओं को यूनानी-रोमन लेखकों के वर्णन से बहुत पहले जानते थे।'),
    },
    caseQ: {
      id: 'cbq-t13-case',
      passage: b('Source Case: Excavations at Arikamedu (Puducherry) yielded Roman amphora jars and Arretine pottery alongside Indian beads and fine cotton goods.', 'स्रोत प्रसंग: अरिकमेडु (पुदुचेरी) की खुदाई में भारतीय मनकों व सूती कपड़ों के साथ रोमन सुराहियाँ (एम्फोरा) और मिट्टी के बर्तन मिले हैं।'),
      stem: b('What does this mix of Roman and Indian artefacts at one coastal port best support?', 'एक ही तटीय बंदरगाह पर रोमन और भारतीय वस्तुओं का साथ मिलना किस निष्कर्ष का सबसे अच्छा समर्थन करता है?'),
      options: [
        { id: 'twoway', ...b('Active two-way maritime commerce linking South Indian ports with the Mediterranean world', 'दक्षिण भारतीय बंदरगाहों और भूमध्यसागरीय विश्व के बीच सक्रिय दोतरफ़ा समुद्री व्यापार') },
        { id: 'oneway', ...b('No ships ever crossed the Arabian Sea before 1800 CE', '1800 ई. से पहले कोई जहाज़ अरब सागर पार नहीं करता था'), why: b('Roman-style amphorae and Sangam poems both point to sea trade in the early centuries CE, so this option contradicts the evidence.', 'रोमन शैली के एम्फोरा और संगम कविताएँ दोनों ईसा की आरंभिक सदियों में समुद्री व्यापार की ओर संकेत करते हैं, इसलिए यह विकल्प प्रमाण के विपरीत है।') },
      ],
      correct: 'twoway',
      explain: b('Physical imports and Sangam poetry together support lively sea trade between southern India and the Mediterranean world. Scholars still debate its scale and who ran it.', 'आयातित वस्तुएँ और संगम काव्य मिलकर दक्षिण भारत व भूमध्यसागरीय जगत के बीच सक्रिय समुद्री व्यापार का समर्थन करते हैं। इसके पैमाने व संचालकों पर विद्वान अब भी बहस करते हैं।'),
    },
  },

  T14: {
    cgs: ['CG5'],
    codes: ['C5.1', 'C5.2', 'C5.3'],
    skill: b('Constitutional Accountability & Ethical Civic Reasoning', 'संवैधानिक जवाबदेही व नैतिक नागरिक तर्क'),
    classX: {
      chapters: b('Class X Bridge: Ch.1 Power Sharing · Ch.2 Federalism · Ch.5 Outcomes of Democracy', 'कक्षा X सेतु: सत्ता की साझेदारी · संघवाद · लोकतंत्र के परिणाम'),
      summary: b('Ideas of authority, justice and citizen participation lead naturally into Class X themes of power sharing, federalism and the outcomes of democracy. The link is thematic; check the current Class X syllabus.', 'प्राधिकार, न्याय व नागरिक भागीदारी के विचार कक्षा X के सत्ता-साझेदारी, संघवाद व लोकतंत्र के परिणाम जैसे विषयों तक स्वाभाविक रूप से ले जाते हैं। यह विषयगत जुड़ाव है; वर्तमान कक्षा X पाठ्यक्रम देखें।'),
    },
    tours: [
      { az: 0.45, pol: 1.05, r: 16, en: 'Step 1 · Citizens & Local Sabha Base: Authority begins with accountable local public desks.', hi: 'चरण 1 · नागरिक व ग्राम सभा आधार: वैध प्राधिकार की नींव जवाबदेह स्थानीय सभा से शुरू होती है।' },
      { az: -0.5, pol: 1.0, r: 15, en: 'Step 2 · Appeal & Judicial Tiers: Escalating checks protect fundamental rights.', hi: 'चरण 2 · अपीलीय न्यायालय स्तर: उच्च स्तर नागरिक अधिकारों की संवैधानिक रक्षा करते हैं।' },
      { az: 0.0, pol: 0.8, r: 14, en: 'Step 3 · Golden Scales of Nyaya: Force without justice loses legitimacy.', hi: 'चरण 3 · न्याय की तुला: न्याय के बिना बल अपनी वैधता खो देता है।' },
    ],
    ar: {
      id: 'cbq-t14-ar',
      assertion: b('Kautilya’s Arthashastra and India’s Constitution both link rightful authority to justice (Nyaya), though in different frameworks: a ruler’s duty in one, the rights of a sovereign people in the other.', 'कौटिल्य का अर्थशास्त्र और भारत का संविधान दोनों वैध प्राधिकार को न्याय से जोड़ते हैं, यद्यपि अलग ढाँचों में: एक में शासक का कर्तव्य, दूसरे में संप्रभु जनता के अधिकार।'),
      reason: b('Unchecked coercive power breeds fear and instability, whereas fair, welfare-oriented law earns voluntary citizen trust.', 'नियंत्रण-रहित बल भय व अस्थिरता फैलाता है, जबकि न्यायपूर्ण व कल्याणकारी कानून नागरिकों का विश्वास जीतता है।'),
      correct: 'A',
      explain: b('Both A and R are true and R helps explain A. Do not equate the two: the Arthashastra is about a king’s statecraft, while the Constitution rests on popular sovereignty and enforceable rights.', 'A और R दोनों सत्य हैं तथा R, A को समझाने में सहायक है। दोनों को एक न मानें: अर्थशास्त्र राजा की राजनीति पर है, जबकि संविधान जन-संप्रभुता व प्रवर्तनीय अधिकारों पर टिका है।'),
    },
    caseQ: {
      id: 'cbq-t14-case',
      passage: b('Source Case: A municipal clinic denies free essential medicine listed on the Citizen Charter. Residents file a transparent grievance first at the ward office and escalate to the district helpline.', 'स्रोत प्रसंग: एक नगर चिकित्सालय नागरिक चार्टर में दर्ज मुफ़्त दवा देने से इनकार करता है। नागरिक पहले वार्ड कार्यालय में लिखित शिकायत दर्ज कराते हैं और समाधान न होने पर ज़िला हेल्पलाइन तक जाते हैं।'),
      stem: b('Which concept best describes citizens using lawful channels to hold public offices accountable?', 'नागरिकों द्वारा वैधानिक माध्यमों से सार्वजनिक कार्यालय को जवाबदेह ठहराना क्या दर्शाता है?'),
      options: [
        { id: 'const', ...b('Welfare-oriented authority + active constitutional citizenship', 'कल्याणकारी प्राधिकार व सक्रिय संवैधानिक नागरिकता') },
        { id: 'force', ...b('Arbitrary rule without public checks', 'बिना किसी जवाबदेही के मनमाना शासन'), why: b('Lawful escalation and Citizen Charters exemplify democratic accountability.', 'नागरिक चार्टर और अपीलीय प्रक्रिया लोकतांत्रिक जवाबदेही के स्तंभ हैं।') },
      ],
      correct: 'const',
      explain: b('Rights thrive when citizens know institutional escalation paths and fulfil civic duties responsibly.', 'अधिकार तब सशक्त होते हैं जब नागरिक वैध संस्थागत मार्गों का उपयोग व कर्तव्यों का पालन करते हैं।'),
    },
  },

  T15: {
    cgs: ['CG7'],
    codes: ['C7.3'],
    skill: b('Entrepreneurial Unit Economics & Innovation Analysis', 'उद्यमिता इकाई-अर्थशास्त्र व नवाचार विश्लेषण'),
    classX: {
      chapters: b('Class X Bridge: Ch.2 Sectors of Indian Economy (Organised/Unorganised) · Ch.4 Globalisation (MSME Competition)', 'कक्षा X सेतु: भारतीय अर्थव्यवस्था के क्षेत्रक (संगठित/असंगठित) · वैश्वीकरण'),
      summary: b('Startups, MSMEs, unorganised artisans, and break-even economics in T15 feed directly into Class X’s analysis of employment sectors, formal credit, and MSME resilience in global markets.', 'स्टार्टअप, MSME व असंगठित क्षेत्र की इकाई-अर्थशास्त्र समझ सीधे कक्षा X के क्षेत्रक व वैश्वीकरण अध्यायों से जुड़ती है।'),
    },
    tours: [
      { az: -0.6, pol: 1.05, r: 15, en: 'Step 1 · Solar Craft Workshop: Prototype using clean solar energy & local skills.', hi: 'चरण 1 · सौर शिल्प कार्यशाला: स्वच्छ ऊर्जा और स्थानीय कौशल से उद्यम।' },
      { az: 0.55, pol: 1.05, r: 15, en: 'Step 2 · Revenue vs Cost Towers: Profit emerges only once the green Revenue tower passes red Cost.', hi: 'चरण 2 · आय बनाम लागत स्तंभ: जब हरा आय स्तंभ लाल लागत से ऊपर निकले तभी लाभ होता है।' },
      { az: 0.0, pol: 0.45, r: 17, en: 'Step 3 · Break-Even Overview: Scale units or lower unit cost to cross break-even.', hi: 'चरण 3 · सम-विच्छेद दृश्य: बिक्री बढ़ाने या इकाई लागत घटाने से उद्यम लाभ में आता है।' },
    ],
    ar: {
      id: 'cbq-t15-ar',
      assertion: b('Supporting MSMEs and unorganised-sector artisans with low-cost credit and digital payments strengthens inclusive economic growth.', 'सस्ते ऋण और डिजिटल भुगतान से MSME तथा असंगठित क्षेत्र के कारीगरों को सहारा देने से समावेशी विकास मज़बूत होता है।'),
      reason: b('Small enterprises are often more labour-intensive, so they can employ more workers per rupee of capital than highly automated factories, though this varies by sector.', 'छोटे उद्यम प्रायः अधिक श्रम-गहन होते हैं, इसलिए अत्यधिक स्वचालित कारखानों की तुलना में प्रति रुपया पूँजी अधिक लोगों को रोज़गार दे सकते हैं, यद्यपि यह क्षेत्र पर निर्भर है।'),
      correct: 'A',
      explain: b('Both A and R are true and R helps explain A. Credit and payments are not enough alone: markets, skills and fair wages matter too. A thematic link to Class X Sectors of the Economy.', 'A और R दोनों सत्य हैं तथा R, A को समझाने में सहायक है। केवल ऋण व भुगतान पर्याप्त नहीं: बाज़ार, कौशल व उचित मज़दूरी भी मायने रखते हैं। कक्षा X के अर्थव्यवस्था के क्षेत्रक से विषयगत जुड़ाव।'),
    },
    caseQ: {
      id: 'cbq-t15-case',
      passage: b('Data Case: A student craft co-op has ₹2,000 fixed rent/month, ₹30 variable material cost per notebook, and sells notebooks at ₹50 each.', 'आँकड़ा प्रसंग: एक छात्र शिल्प सहकारी का मासिक स्थायी किराया ₹2,000 है, प्रति कॉपी सामग्री लागत ₹30 है और बिक्री मूल्य ₹50 है।'),
      stem: b('How many notebooks must the co-op sell in a month simply to break even (Profit = ₹0)?', 'केवल सम-विच्छेद (लाभ = ₹0) तक पहुँचने के लिए माह में कितनी कॉपियाँ बेचनी होंगी?'),
      options: [
        { id: '100', ...b('100 notebooks (₹2,000 ÷ (₹50 − ₹30 contribution margin))', '100 कॉपियाँ (₹2,000 ÷ ₹20 प्रति इकाई अंशदान)') },
        { id: '40', ...b('40 notebooks (₹2,000 ÷ ₹50)', '40 कॉपियाँ (₹2,000 ÷ ₹50)'), why: b('Each unit also costs ₹30 to make, so it contributes ₹20 toward fixed rent, not ₹50.', 'हर कॉपी पर ₹30 सामग्री लागत भी आती है, इसलिए किराये के लिए केवल ₹20 बचते हैं।') },
      ],
      correct: '100',
      explain: b('Break-even = Fixed Cost ÷ (Price − Variable Cost) = 2000 ÷ 20 = 100 units.', 'सम-विच्छेद बिंदु = स्थायी लागत ÷ (मूल्य − परिवर्ती लागत) = 2000 ÷ 20 = 100 इकाइयाँ।'),
    },
  },

  T16: {
    cgs: ['CG8'],
    codes: ['CG8', 'C8.1'],
    skill: b('Personal Financial Literacy & Compounding Maths', 'व्यक्तिगत वित्तीय साक्षरता व चक्रवृद्धि गणित'),
    classX: {
      chapters: b('Class X Bridge: Ch.3 Money & Credit (Formal vs Informal Interest) · Ch.5 Consumer Rights', 'कक्षा X सेतु: मुद्रा व साख (औपचारिक बनाम अनौपचारिक ब्याज) · उपभोक्ता अधिकार'),
      summary: b('Budgeting, inflation, compound interest and risk-pooling insurance in T16 prepare you for Class X Money & Credit, such as comparing formal and informal loans. Rates differ widely, so compare real offers carefully.', 'T16 के बजट, मुद्रास्फीति, चक्रवृद्धि ब्याज व बीमा कक्षा X के मुद्रा व साख की तैयारी कराते हैं, जैसे औपचारिक व अनौपचारिक ऋण की तुलना। दरें बहुत भिन्न होती हैं, इसलिए वास्तविक प्रस्तावों की सावधानी से तुलना करें।'),
    },
    tours: [
      { az: -0.5, pol: 1.05, r: 16, en: 'Step 1 · Needs vs Wants Jars: Watch essential needs & discretionary wants fill their cylinders.', hi: 'चरण 1 · आवश्यकता बनाम इच्छा जार: आय में से खर्च के अनुपात देखें।' },
      { az: 0.75, pol: 1.05, r: 15, en: 'Step 2 · Savings Jar & Compound Tree: Regular saving grows exponentially over decades.', hi: 'चरण 2 · बचत जार व चक्रवृद्धि वृक्ष: समय के साथ बचत तेज़ी से बढ़ती है।' },
      { az: 0.0, pol: 0.5, r: 18, en: 'Step 3 · Overview Balance: Keep savings resilient against inflation & surprise shocks.', hi: 'चरण 3 · समग्र संतुलन: मुद्रास्फीति व आकस्मिक संकट के विरुद्ध बचत मजबूत रखें।' },
    ],
    ar: {
      id: 'cbq-t16-ar',
      assertion: b('Keeping all long-term savings as cash locked in a cupboard loses real purchasing power over 15 years.', '15 वर्षों तक सारी बचत नकद अलमारी में बंद रखने से उसकी वास्तविक क्रय-शक्ति घट जाती है।'),
      reason: b('Inflation steadily raises everyday goods prices, so cash earning 0% interest buys fewer goods each passing year.', 'मुद्रास्फीति से दैनिक वस्तुओं के दाम बढ़ते हैं, इसलिए 0% ब्याज वाली नकदी से हर साल कम सामान आता है।'),
      correct: 'A',
      explain: b('Both A and R are true and R explains A. Real return is approximately the interest rate minus inflation.', 'A और R दोनों सत्य हैं तथा R, A को समझाता है। वास्तविक प्रतिफल लगभग ब्याज दर − मुद्रास्फीति होता है।'),
    },
    caseQ: {
      id: 'cbq-t16-case',
      passage: b('Data Case: Using the Rule of 72 (approx. doubling years ≈ 72 ÷ rate%), compare Bank FD at 6% p.a. vs informal moneylender debt compounding at 24% p.a.', 'आँकड़ा प्रसंग: 72 के नियम (दोगुना होने के वर्ष ≈ 72 ÷ ब्याज दर%) से 6% वार्षिक बैंक FD बनाम 24% वार्षिक अनौपचारिक सूदखोर कर्ज़ की तुलना करें।'),
      stem: b('How fast does a 24% informal loan double if unpaid compared with 6% savings?', '6% बचत की तुलना में 24% वाला अनौपचारिक कर्ज़ बिना चुकाए कितने समय में दोगुना हो जाता है?'),
      options: [
        { id: '3yr', ...b('Loan doubles in ~3 years (72 ÷ 24), vs ~12 years for 6% savings — explaining why high-rate debt traps families', 'कर्ज़ मात्र ~3 वर्ष (72 ÷ 24) में दोगुना होता है, जबकि 6% बचत ~12 वर्ष में — यही कर्ज़-जाल का कारण है') },
        { id: '24yr', ...b('Loan takes 24 years to double while 6% takes 6 years', 'कर्ज़ 24 वर्ष में दोगुना होता है और 6% बचत 6 वर्ष में'), why: b('Higher rate means faster doubling: divide 72 by the interest rate.', 'ब्याज दर जितनी ऊँची, दोगुना होने का समय उतना कम (72 ÷ दर)।') },
      ],
      correct: '3yr',
      explain: b('Understanding compounding helps you see why very high-rate loans can grow fast if unpaid. The 24% figure is an example; real rates vary and lenders may charge simple or compound interest.', 'चक्रवृद्धि की समझ बताती है कि बहुत ऊँची दर का ऋण न चुकाने पर तेज़ी से क्यों बढ़ सकता है। 24% एक उदाहरण है; वास्तविक दरें भिन्न होती हैं और ऋणदाता साधारण या चक्रवृद्धि ब्याज ले सकते हैं।'),
    },
  },
};
