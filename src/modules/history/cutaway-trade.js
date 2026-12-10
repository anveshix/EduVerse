// T05 Living Cutaways, scene 04: traders, guilds and crafts (south-Indian port, workshops, guild hall, caravan). Reconstruction; people are imagined.
import { DEFS, BG, INK, R, BR, P, L, C, E, G, RECON, POT, OX, CART, spreadPins } from './cutaway-art.js';
import { b, stop, SK, HID, MG, pin, MAN, NCERT, wiki } from './cutaway-t05-common.js';

const S_PORT = [NCERT, wiki('Periplus_of_the_Erythraean_Sea', 'Periplus of the Erythraean Sea', 'पेरिप्लस ऑफ़ द एरिथ्रियन सी'), wiki('Arikamedu', 'Arikamedu', 'अरिकमेडु')];
const S_GUILD = [NCERT, wiki('Shreni', 'Shrenis (guilds)', 'श्रेणी (संघ)'), wiki('Mandasor_inscription_of_Kumaragupta_and_Bandhuvarman', 'Mandasor inscription', 'मंदसौर अभिलेख')];
const S_CRAFT = [NCERT, wiki('Wootz_steel', 'Wootz steel', 'वूट्ज़ इस्पात')];

function ship(x, y, dir = 1) {
  return `<g transform="translate(${x} ${y}) scale(${dir} 1)">` + P([[-5, -1.2], [5, -1.2], [3.5, 1.2], [-3.5, 1.2]], '#8b5a2b', '') + R(-0.2, -7, 0.4, 6, '#6b4a2a', '') + P([[0.4, -6.6], [4.4, -2], [0.4, -2]], '#f1e7d0', '') + `</g>`;
}
function tradeSvg() {
  let s = DEFS + BG(300, 60) + R(0, 0, 300, 60, 'url(#cutSky)') + C(286, 9, 3, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, MG, 300, 20, 'url(#cutDeep)', '') + R(0, MG, 300, 0.4, '#c9b27a', '') + L(`M0 ${MG}H300`, INK);
  s += R(-400, 39.4, 430, 21, 'url(#cutWater)', '') + L('M0 39.4H30', '#2f78a8');                                // sea at left, shore at x≈30
  const surv = [], rec = [], props = [], under = [];
  const sea = ship(8, 39, 1) + ship(22, 39.4, -1);
  // dock and warehouse (Arikamedu-type brick), with amphora and wine jars; roof reconstructed
  surv.push(BR(34, 34.8, 14, 5.2, 'url(#cutBrick)'), R(30, 38.6, 6, 0.8, '#8b5a2b', SK));
  rec.push(BR(34, 30.4, 14, 4.4, 'url(#cutMud)', RECON), P([[33, 30.4], [41, 27], [49, 30.4]], '#a8743c', RECON));
  props.push(...[0, 1, 2, 3].map((i) => `<path d="M${52 + i * 1.7} ${MG}q-.7-1 0-2.4h.9q.7 1.4 0 2.4z" fill="#c78f5e" stroke="${INK}" stroke-width=".7" vector-effect="non-scaling-stroke"/>`), MAN(55, MG, '#556b2f', 0.9), MAN(58, MG, '#b8860b', 1));
  // bead and pottery workshops (workshop floors, kilns)
  surv.push(BR(70, 36.6, 14, 3.4, 'url(#cutBrick)'), BR(94, 36.6, 14, 3.4, 'url(#cutMud)'));
  rec.push(P([[69, 36.6], [77, 33], [85, 36.6]], '#a8743c', RECON), P([[93, 36.6], [101, 33], [109, 36.6]], '#a8743c', RECON));
  props.push(...[72, 75, 78, 81].map((x, i) => C(x, 39.2, 0.45, ['#c0392b', '#2f78a8', '#e6b422', '#8a4b9a'][i], 'stroke-width=".6"')), POT(98, MG, 1.4), POT(100.4, MG, 1.4, '#a24d2b'), POT(103, MG, 1.4), MAN(90, MG, '#8b5a2b', 0.9));
  // blacksmith and furnace (wootz crucible)
  props.push(P([[116, MG], [117.4, 36.8], [119.2, 36.8], [120.6, MG]], '#6b4a2a', SK), R(116.8, 38.4, 3, 1, '#d35400', 'opacity=".7"'), MAN(123, MG, '#6a7078', 1), R(125.2, 38.8, 2, 1.2, '#4a4f55', SK));
  // weaver with loom
  props.push(R(140, 33.6, 0.5, 6.4, '#6b4a2a', ''), R(146, 33.6, 0.5, 6.4, '#6b4a2a', ''), R(139.8, 33.2, 7, 0.6, '#6b4a2a', ''), ...Array.from({ length: 8 }, (_, i) => L(`M${141 + i * 0.7} 33.8v5`, '#f1e7d0', 'stroke-width=".5"')), MAN(143, MG, '#a24d2b', 0.9));
  // guild hall (shreni) with seal, platform and inscribed stone: surviving plinth + reconstructed hall
  surv.push(BR(166, 38.4, 26, 1.6, 'url(#cutBrick)'), R(188, 34, 2.4, 6, '#9b9585', SK), L('M188.6 35.4h1.2M188.6 36.4h1.2M188.6 37.4h1.2', INK, 'stroke-width=".7"'));
  rec.push(...[168, 175, 182].map((x) => R(x, 32, 1, 6.4, '#6b4a2a', RECON)), R(166, 31.2, 22, 1, '#8b5a2b', RECON), P([[165, 31.2], [177, 27], [189, 31.2]], '#c9a24a', RECON));
  props.push(MAN(170, MG - 1.6, '#b8860b', 1), MAN(174, MG - 1.6, '#556b2f', 0.9), MAN(178, MG - 1.6, '#6b5b95', 0.9));
  // coins: punch-marked silver + Roman gold below ground
  under.push(...[0, 1, 2, 3].map((i) => C(208 + i * 1.3, 43.4, 0.5, '#d8d8dc', 'stroke-width=".6"')), ...[0, 1, 2, 3, 4].map((i) => C(218 + i * 1.2, 43.7 - (i % 2) * 0.3, 0.5, '#e6b422', 'stroke-width=".6"')), R(206, 42.4, 22, 2.6, '#2b241c', 'fill-opacity=".25"'));
  // caravan on the inland road: carts and bullocks, caravan leader
  props.push(R(200, 39.6, 100, 0.9, '#b79b62', ''), CART(236, MG, 1, ''), OX(240.5, MG, 1), CART(256, MG, 1, ''), OX(260.5, MG, 1), MAN(270, MG, '#556b2f', 1.1));
  props.push(R(234.6, 37.3, 2.4, 1.4, '#cdb27c', SK), R(254.6, 37.3, 2.4, 1.4, '#c78f5e', SK));
  s += G('sea', sea) + G('structures', surv.join('')) + G('props', props.join('')) + G('tombs', under.join('')) + G('recon', rec.join(''));
  s += G('cargo', R(36, 37.4, 1.8, 1.6, '#c78f5e', SK) + R(38.4, 37.4, 1.8, 1.6, '#cdb27c', SK) + R(40.8, 37.4, 1.8, 1.6, '#c78f5e', SK), HID) + G('wind', L('M2 22q10-3 20 0t20 0M2 28q10-3 20 0t20 0', '#2f78a8', 'stroke-width="1.4" stroke-dasharray="3 2"'), HID);
  return s;
}
const pins = [
  pin('monsoon', 1, 4, 24, 80, 'inference', 'T05.C4', ['Monsoon winds and the sea route', 'मानसून पवनें और समुद्री मार्ग'],
    ['Sailors learnt to use the seasonal monsoon winds: sailing from the Red Sea to India with the south-west winds and returning with the north-east winds. A Greek-language merchant’s handbook, the Periplus of the Erythraean Sea (written around the 1st century CE; date debated), lists ports, goods and winds. It is a guide for traders, not a history.', 'नाविकों ने मौसमी मानसून पवनों का उपयोग सीखा: दक्षिण-पश्चिमी पवनों के साथ लाल सागर से भारत आना और उत्तर-पूर्वी पवनों के साथ लौटना। यूनानी भाषा की एक व्यापारी-पुस्तिका, पेरिप्लस ऑफ़ द एरिथ्रियन सी (लगभग पहली शताब्दी ई.; तिथि पर बहस), बंदरगाहों, माल और पवनों की सूची देती है। यह व्यापारियों की मार्गदर्शिका है, इतिहास नहीं।'],
    ['Monsoon sailing · Periplus', 'मानसून नौवहन · पेरिप्लस'], S_PORT),
  pin('port', 2, 40, 34, 60, 'evidence', 'T05.C4', ['A port warehouse', 'बंदरगाह का गोदाम'],
    ['Evidence: at south-Indian ports such as Arikamedu (near Puducherry) and Muziris (Kerala; its exact site is still debated), excavations and records show brick warehouses, Mediterranean wine jars (amphorae), Roman-style pottery and local beads. Muziris is described in Tamil poems and in the Periplus.', 'प्रमाण: दक्षिण भारत के अरिकमेडु (पुदुच्चेरी के पास) और मुज़िरिस (केरल; सटीक स्थल पर अब भी बहस) जैसे बंदरगाहों पर खुदाई और अभिलेख ईंट के गोदाम, भूमध्यसागरीय मदिरा-पात्र (एम्फ़ोरा), रोमन शैली के बर्तन और स्थानीय मनके दिखाते हैं। मुज़िरिस का वर्णन तमिल कविताओं और पेरिप्लस में है।'],
    ['Arikamedu · Muziris · Roman links', 'अरिकमेडु · मुज़िरिस · रोमन संबंध'], S_PORT),
  pin('goods', 3, 55, 38, 36, 'inference', 'T05.C4', ['What moved by sea', 'समुद्र से क्या गया'],
    ['From the Periplus and finds: pepper, pearls, cotton cloth, ivory, gems and spices went west; gold and silver coins, wine, glassware and metals came east. Many Roman gold coin hoards are found in south India. Historians infer large profits and busy trade, though exact volumes are guesses.', 'पेरिप्लस और खोजों से: काली मिर्च, मोती, सूती कपड़ा, हाथीदाँत, रत्न और मसाले पश्चिम गए; सोने-चाँदी के सिक्के, मदिरा, काँच और धातुएँ पूर्व आईं। दक्षिण भारत में रोमन स्वर्ण-सिक्कों के कई भंडार मिले हैं। इतिहासकार बड़े लाभ और व्यस्त व्यापार का अनुमान लगाते हैं, पर सटीक मात्रा अनुमान है।'],
    ['Exports: pepper, cloth, ivory, gems', 'निर्यात: काली मिर्च, वस्त्र, हाथीदाँत, रत्न'], S_PORT),
  pin('beads', 4, 77, 39, 30, 'evidence', 'T05.C4', ['Bead makers', 'मनका-शिल्पी'],
    ['Evidence: Arikamedu and other sites have bead workshops with unfinished beads, waste and tools, which show that local craftspeople made goods for sale as well as for use. Craft workshops stood close to markets and ports, where buyers were.', 'प्रमाण: अरिकमेडु और अन्य स्थलों पर अधूरे मनकों, कचरे और औज़ारों वाली मनका-कार्यशालाएँ मिली हैं, जो दिखाती हैं कि स्थानीय शिल्पी उपयोग के साथ बिक्री के लिए भी माल बनाते थे। शिल्प-कार्यशालाएँ बाज़ारों और बंदरगाहों के पास थीं, जहाँ ख़रीदार थे।'],
    ['Workshops near ports and markets', 'बंदरगाहों और बाज़ारों के पास कार्यशालाएँ'], S_PORT),
  pin('pottery', 5, 100, 38, 32, 'evidence', 'T05.C4', ['Potters and kilns', 'कुम्हार और भट्टियाँ'],
    ['Pottery is among the commonest finds because it does not rot. Types such as fine black polished ware and rouletted ware (with ring-like stamped patterns) help archaeologists date layers and trace trade. Craft knowledge passed in families and in guilds.', 'मृद्भांड सबसे आम खोजों में हैं क्योंकि वे सड़ते नहीं। उत्तरी काली पॉलिशदार और रूलेटेड बर्तन (चक्र जैसी छापों वाले) जैसे प्रकार पुरातत्त्वविदों को परतों की तिथि तय करने और व्यापार खोजने में मदद करते हैं। शिल्प-ज्ञान परिवारों और श्रेणियों में आगे बढ़ता था।'],
    ['Pottery types date the layers', 'मृद्भांड के प्रकार परतों की तिथि बताते हैं'], S_CRAFT),
  pin('iron', 6, 119, 38, 24, 'evidence', 'T05.C4', ['Smiths and wootz steel', 'लोहार और वूट्ज़ इस्पात'],
    ['Evidence: south India and Sri Lanka made crucible steel (wootz) by heating iron with carbon in sealed pots, and it was prized abroad for blades. Iron tools also helped farming and war. How early and how widely wootz was traded is still studied; the details here are simplified.', 'प्रमाण: दक्षिण भारत और श्रीलंका में लोहे को कार्बन के साथ बंद मूषाओं में गर्म कर क्रूसिबल इस्पात (वूट्ज़) बनता था, जिसे विदेशों में तलवारों के लिए सराहा गया। लोहे के औज़ार खेती और युद्ध में भी काम आते थे। वूट्ज़ का व्यापार कितना पुराना और व्यापक था, यह अब भी अध्ययन का विषय है; यहाँ विवरण सरल किए गए हैं।'],
    ['Crucible steel from south India', 'दक्षिण भारत का क्रूसिबल इस्पात'], S_CRAFT),
  pin('loom', 7, 143, 36, 30, 'inference', 'T05.C4', ['Weavers and fine cloth', 'बुनकर और बारीक कपड़ा'],
    ['Indian cotton and silk cloth was famous. Texts and the Periplus mention fine muslins exported from the east and west coasts. Looms are made of wood and rarely survive, so we know cloth mainly from texts, pictures in art and fragments found at dry sites abroad.', 'भारतीय सूती और रेशमी कपड़ा प्रसिद्ध था। ग्रंथ और पेरिप्लस पूर्वी और पश्चिमी तटों से निर्यात होने वाली बारीक मलमल का उल्लेख करते हैं। करघे लकड़ी के बने होते हैं और कम बचते हैं, इसलिए कपड़े को हम मुख्यतः ग्रंथों, कला के चित्रों और विदेशों के शुष्क स्थलों के टुकड़ों से जानते हैं।'],
    ['Textiles: known from texts and art', 'वस्त्र: ग्रंथों और कला से ज्ञात'], S_CRAFT),
  pin('shreni', 8, 178, 34, 40, 'inference', 'T05.C4', ['The guild (shreni) hall', 'श्रेणी (शिल्प-संघ) का सभागृह'],
    ['Texts and inscriptions describe shrenis, associations of craftspeople or merchants of one trade. They had leaders, rules, a common fund and sometimes seals; they took loans, held deposits and gave donations to temples and monasteries. Because inscriptions record these gifts, we hear most about the guilds that were rich enough to give. The hall here is imagined.', 'ग्रंथ और अभिलेख श्रेणियों का वर्णन करते हैं, जो एक ही व्यवसाय के शिल्पियों या व्यापारियों के संघ थे। उनके मुखिया, नियम, साझा निधि और कभी-कभी मुहरें होती थीं; वे ऋण लेते, जमा रखते और मंदिरों व विहारों को दान देते थे। अभिलेख इन दानों को दर्ज करते हैं, इसलिए हम दान दे सकने वाली धनी श्रेणियों के बारे में ही सबसे अधिक सुनते हैं। यहाँ का सभागृह कल्पित है।'],
    ['Shrenis: rules, funds, leaders', 'श्रेणियाँ: नियम, निधि, मुखिया'], S_GUILD),
  pin('mandasor', 9, 189, 36, 24, 'evidence', 'T05.C4', ['A guild’s own inscription', 'एक श्रेणी का अपना अभिलेख'],
    ['Evidence: a stone inscription at Mandasor (Madhya Pradesh), dated by its own era to 436 and 473 CE, records that a guild of silk-weavers who had migrated there built a sun temple and later repaired it. It shows a guild acting as a patron, with its own money, and it is a famous example of the guilds’ civic role.', 'प्रमाण: मंदसौर (मध्य प्रदेश) का एक शिलालेख, अपने संवत् के अनुसार 436 और 473 ई. का, दर्ज करता है कि वहाँ आकर बसे रेशम-बुनकरों की एक श्रेणी ने सूर्य-मंदिर बनवाया और बाद में उसकी मरम्मत कराई। यह श्रेणी को अपने धन से संरक्षक के रूप में दिखाता है, और श्रेणियों की नागरिक भूमिका का प्रसिद्ध उदाहरण है।'],
    ['Silk weavers’ guild · 436/473 CE', 'रेशम-बुनकरों की श्रेणी · 436/473 ई.'], S_GUILD),
  pin('coins', 10, 218, 43, 40, 'evidence', 'T05.C4', ['Coins, silver and gold', 'सिक्के: चाँदी और सोना'],
    ['Evidence: from about the 6th century BCE, punch-marked silver coins were used across the Ganga plain; later rulers such as the Kushanas and Guptas issued gold coins, and Roman gold coins also reached India. Coins made payment and credit easier and carried rulers’ symbols, so they are evidence of both trade and power.', 'प्रमाण: लगभग छठी शताब्दी ई.पू. से गंगा मैदान में आहत (पंच-मार्क) चाँदी के सिक्के चलते थे; बाद के शासकों जैसे कुषाणों और गुप्तों ने स्वर्ण-सिक्के चलाए, और रोमन सोने के सिक्के भी भारत पहुँचे। सिक्कों ने भुगतान और उधार आसान किया और शासकों के चिह्न धारण किए, इसलिए ये व्यापार और सत्ता दोनों का प्रमाण हैं।'],
    ['Punch-marked → Kushana/Gupta gold', 'आहत सिक्के → कुषाण/गुप्त स्वर्ण'], [NCERT, wiki('Punch-marked_coins', 'Punch-marked coins', 'आहत (पंच-मार्क) सिक्के')]),
  pin('caravan', 11, 248, 36, 70, 'inference', 'T05.C4', ['Caravans and trade routes', 'कारवाँ और व्यापार-मार्ग'],
    ['Inland roads, such as the northern route across the plains (the Uttarapatha) and routes linking to the Silk Roads, carried bullock carts and caravans led by a sarthavaha (caravan leader). Traders paid tolls and sometimes hired guards. Route maps are inferred from texts, finds of goods and inscriptions, not from a surviving map.', 'मैदानों के उत्तरी मार्ग (उत्तरापथ) जैसी अंतर्देशीय सड़कें और रेशम-मार्गों से जुड़ने वाले रास्ते बैलगाड़ियों और सार्थवाह (कारवाँ-नायक) की अगुवाई वाले कारवाँओं को ढोते थे। व्यापारी शुल्क देते और कभी-कभी रक्षक रखते थे। मार्गों का नक़्शा ग्रंथों, माल की खोजों और अभिलेखों से अनुमानित है, किसी बचे नक़्शे से नहीं।'],
    ['Sarthavaha: caravan leader', 'सार्थवाह: कारवाँ-नायक'], [NCERT, wiki('Silk_Road', 'Silk Road', 'रेशम मार्ग')]),
  pin('why', 12, 150, 17, 300, 'inference', 'T05.C4', ['Trade shaped society', 'व्यापार ने समाज को गढ़ा'],
    ['Trade created towns, a class of merchants and artisans, money use and guilds, and carried religions and ideas such as Buddhism along routes. Kings gained taxes from trade, so rulers often protected roads and ports. Trade with Rome, China and South-East Asia is studied further in the Class IX chapter “India and the World”.', 'व्यापार ने नगर, व्यापारियों और शिल्पियों का वर्ग, मुद्रा का प्रयोग और श्रेणियाँ बनाईं, और बौद्ध धर्म जैसे धर्मों और विचारों को मार्गों पर पहुँचाया। राजाओं को व्यापार से कर मिलता था, इसलिए शासक प्रायः सड़कों और बंदरगाहों की रक्षा करते थे। रोम, चीन और दक्षिण-पूर्व एशिया से व्यापार का अध्ययन कक्षा IX के अध्याय “भारत और विश्व” में आगे होता है।'],
    ['Trade → towns, money, guilds', 'व्यापार → नगर, मुद्रा, श्रेणियाँ'], [NCERT, wiki('Indian_Ocean_trade', 'Indian Ocean trade', 'हिंद महासागर व्यापार')]),
];
spreadPins(pins, 300);
const people = [
  { id: 'sailor', name: b('Sailor (imagined)', 'नाविक (काल्पनिक)'), role: b('A trader’s sailor waiting for the wind', 'पवन की प्रतीक्षा करता व्यापारी का नाविक'), color: '#2f78a8', speed: 6,
    stops: [stop(31, MG, 'Arrival', 'आगमन', 'He steps ashore. The monsoon winds brought his ship; he must wait months for the winds to turn.', 'वह किनारे उतरता है। मानसून पवनें उसका जहाज़ लाईं; लौटने के लिए उसे पवनों के बदलने की महीनों प्रतीक्षा करनी है।', 'T05.C4'),
      stop(56, MG, 'Midday', 'मध्याह्न', 'He watches jars and cloth being loaded for the voyage home.', 'वह घर के सफ़र के लिए जार और कपड़ा लदते देखता है।', 'T05.C4'),
      stop(79, MG, 'Evening', 'शाम', 'He buys beads at a workshop, a gift to take back.', 'वह कार्यशाला से मनके ख़रीदता है, घर ले जाने का उपहार।', 'T05.C4')] },
  { id: 'master', name: b('Guild master (imagined)', 'श्रेणी-प्रमुख (काल्पनिक)'), role: b('Head of a weavers’ guild', 'बुनकर-श्रेणी का प्रमुख'), color: '#b8860b', speed: 5,
    stops: [stop(143, MG, 'Morning', 'सुबह', 'He inspects a loom and the quality of the cloth. Guilds had rules on quality and prices.', 'वह करघे और कपड़े की गुणवत्ता जाँचता है। श्रेणियों के गुणवत्ता और मूल्य के नियम थे।', 'T05.C4'),
      stop(174, MG - 1.6, 'Noon', 'दोपहर', 'In the hall he settles a dispute among members under the guild’s rules.', 'सभागृह में वह श्रेणी के नियमों से सदस्यों का विवाद सुलझाता है।', 'T05.C4'),
      stop(189, MG, 'Afternoon', 'अपराह्न', 'He reads the stone recording the guild’s gift to the temple.', 'वह उस शिला को पढ़ता है जिसमें श्रेणी का मंदिर को दान दर्ज है।', 'T05.C4')] },
  { id: 'sarthavaha', name: b('Caravan leader (imagined)', 'सार्थवाह (काल्पनिक)'), role: b('A sarthavaha leading carts inland', 'गाड़ियों को भीतर ले जाता सार्थवाह'), color: '#556b2f', speed: 7,
    stops: [stop(205, MG, 'Dawn', 'भोर', 'He gathers carts and guards before the journey inland.', 'वह यात्रा से पहले गाड़ियाँ और रक्षक जुटाता है।', 'T05.C4'),
      stop(250, MG, 'Midday', 'मध्याह्न', 'The caravan moves along the road; tolls are due at the next town.', 'कारवाँ सड़क पर चलता है; अगले नगर में शुल्क देना है।', 'T05.C4'),
      stop(290, MG, 'Evening', 'शाम', 'He sells cloth and beads and buys local goods to bring back. Profit paid for the next trip.', 'वह कपड़ा और मनके बेचता है और लौटने के लिए स्थानीय माल ख़रीदता है। मुनाफ़े से अगली यात्रा होती थी।', 'T05.C4')] },
];
const actions = [
  { id: 'voyage', label: b('A season of trade', 'व्यापार का एक मौसम'), desc: b('Cargo, wind and the turning monsoon.', 'माल, हवा और बदलता मानसून।'),
    steps: [
      { hide: ['cargo', 'wind'], cam: { cx: 30, cy: 30, w: 80 }, caption: b('1. A ship reaches the port on the south-west monsoon.', '1. दक्षिण-पश्चिमी मानसून पर जहाज़ बंदरगाह पहुँचता है।') },
      { show: ['cargo'], cam: { cx: 42, cy: 35, w: 40 }, caption: b('2. Goods are unloaded and Indian goods are loaded: pepper, cloth, beads.', '2. माल उतरता है और भारतीय माल लदता है: काली मिर्च, कपड़ा, मनके।') },
      { show: ['wind'], cam: { cx: 10, cy: 28, w: 90 }, caption: b('3. When the winds turn to the north-east, the ship sails home. The monsoon set the calendar of the trade.', '3. जब पवनें उत्तर-पूर्व की ओर मुड़ती हैं, जहाज़ घर लौटता है। मानसून व्यापार का कैलेंडर तय करता था।') },
    ] },
  { id: 'caravan', label: b('Follow the caravan', 'कारवाँ के साथ चलें'), desc: b('Goods moving inland by road.', 'सड़क से भीतर जाता माल।'),
    steps: [
      { cam: { cx: 150, cy: 34, w: 70 }, caption: b('Craftspeople in a guild produce the goods.', 'श्रेणी के शिल्पी माल बनाते हैं।') },
      { cam: { cx: 250, cy: 36, w: 80 }, caption: b('Carts carry the goods inland. Bullock carts and caravans moved goods before railways.', 'गाड़ियाँ माल को भीतर ले जाती हैं। रेल से पहले बैलगाड़ियाँ और कारवाँ माल ढोते थे।') },
    ] },
];
export const TRADE_SCENE = {
  id: 'trade', no: '04',
  title: b('Traders, guilds and crafts', 'व्यापारी, श्रेणियाँ और शिल्प'),
  kicker: b('A south-Indian port to an inland road · about 200 BCE–600 CE (approximate)', 'दक्षिण भारतीय बंदरगाह से अंतर्देशीय मार्ग तक · लगभग 200 ई.पू.–600 ई. (अनुमानित)'),
  blurb: b('A 300-metre slice from monsoon ships and a port warehouse, through bead, pottery, iron and weaving workshops and a guild hall, to buried coins and a caravan on the road.', 'मानसून जहाज़ों और बंदरगाह के गोदाम से, मनका, मृद्भांड, लोहा और बुनाई की कार्यशालाओं और श्रेणी-सभागृह से होकर, दबे सिक्कों और सड़क के कारवाँ तक 300 मीटर की झलक।'),
  note: b('Labelled reconstruction compressed from several ports and centuries. Dashed ink is imagined; people are imagined; routes and volumes of trade are inferences.', 'कई बंदरगाहों और सदियों से संपीड़ित चिह्नित पुनर्रचना। बिंदीदार रेखा कल्पित है; लोग कल्पित हैं; व्यापार के मार्ग और मात्रा अनुमान हैं।'),
  provenance: 'reconstruction', syllabus: ['T05.C4', 'T05.O3', 'T05.O4'], world: { w: 300, h: 60 },
  layers: [{ id: 'sea', on: true }, { id: 'structures', on: true }, { id: 'props', on: true }, { id: 'recon', on: true, toggle: true, label: b('Imagined parts', 'कल्पित भाग') },
    { id: 'tombs', on: true, toggle: true, label: b('Coin hoards below ground', 'भूमि के नीचे सिक्कों के भंडार') }, { id: 'cargo', on: false }, { id: 'wind', on: false }],
  svg: tradeSvg, pins, people, actions, tour: pins.map((p) => p.id),
};
