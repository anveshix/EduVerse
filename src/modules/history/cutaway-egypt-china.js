// T04 Living Cutaways, scene 05 (Egypt: the Nile and the Great Pyramid) and scene 06 (China: a Shang city at Anyang). 1 unit = 1 m.
// Labelled reconstructions; dashed ink = reconstruction; every person is imagined. Dates are approximate.
import { DEFS, BG, INK, R, BR, P, L, C, E, G, RECON, FLAME, POT, spreadPins } from './cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const SK = `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`;
const HID = 'style="opacity:0;visibility:hidden"';
const UNESCO_GIZA = [{ url: 'https://whc.unesco.org/en/list/86/', label: b('UNESCO: Memphis and its Necropolis (Giza to Dahshur)', 'यूनेस्को: मेम्फ़िस और उसका क़ब्रिस्तान (गीज़ा से दहशूर)') }];
const UNESCO_YIN = [{ url: 'https://whc.unesco.org/en/list/1114/', label: b('UNESCO: Yin Xu (Anyang)', 'यूनेस्को: यिन शू (अन्यांग)') }];
const palm = (x, gy) => `<path d="M${x} ${gy}Q${x + 0.8} ${gy - 5} ${x + 0.2} ${gy - 10}" stroke="#6b4a2a" stroke-width=".7" fill="none"/>` + [-40, -15, 15, 40].map((a) => `<ellipse cx="${x + 0.2}" cy="${gy - 10}" rx="3" ry=".55" fill="#4f8a3a" transform="rotate(${a} ${x + 0.2} ${gy - 10})" stroke="${INK}" stroke-width=".06"/>`).join('');

// ============================================================ scene 05 — Egypt
const EG = 150, XL = (y) => 185 + ((EG - y) * 115) / 146.6; // left face x at height y
function egyptSvg() {
  let s = DEFS + BG(480, 185) + R(0, 0, 480, 185, 'url(#cutSky)') + C(448, 22, 8, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, EG, 480, 35, 'url(#cutDeep)', '') + R(0, EG, 480, 0.5, '#c9a56b', '') + L('M0 150H480', INK);
  s += P([[0, EG], [6, 155], [52, 155], [58, EG]], 'url(#cutWater)', '') + R(60, EG, 62, 1.4, 'url(#cutField)', '') + palm(64, EG) + palm(116, EG);
  s += G('crops', R(66, EG - 2.4, 46, 2.4, 'url(#cutWheat)', ''));
  const surv = [], rec = [], props = [], inner = [];
  // pyramid body (now ~139 m high) and its lost top (reconstructed to ~147 m)
  surv.push(P([[185, EG], [293.7, 11.5], [306.3, 11.5], [415, EG]], 'url(#cutStone)'));
  // light from the upper left: darker toward the right-hand face, plus smooth Tura-limestone casing surviving low on both faces
  surv.push(`<defs><linearGradient id="cutPyr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff6d8" stop-opacity=".35"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#3a2a14" stop-opacity=".42"/></linearGradient></defs>`, P([[185, EG], [293.7, 11.5], [306.3, 11.5], [415, EG]], 'url(#cutPyr)', 'stroke="none"'),
    P([[185, EG], [188.2, 141.5], [411.8, 141.5], [415, EG]], '#f3e9c8', 'fill-opacity=".55"'), L('M185 150L293.7 11.5L306.3 11.5L415 150', INK, 'stroke-width="1.6"'));
  // the two small queens' pyramids beside it, and a rock-cut boat pit
  surv.push(P([[424, EG], [446, 134], [468, EG]], 'url(#cutStone)'), P([[424, EG], [446, 134], [468, EG]], 'url(#cutPyr)', 'stroke="none"'));
  for (let y = 144; y > 14; y -= 24) { const xl = XL(y), xr = 600 - xl; surv.push(`<path d="M${xl.toFixed(1)} ${y}H${xr.toFixed(1)}" stroke="#a89560" stroke-width=".5" opacity=".6"/>`); }
  rec.push(P([[293.7, 11.5], [300, 3.4], [306.3, 11.5]], '#efe4bd', RECON));
  // internal passages and chambers (positions approximate; drawn from standard section plans)
  const pass = (d, w = 1.5) => `<path d="${d}" stroke="#2b241c" stroke-width="${w}" fill="none" stroke-linecap="butt"/>`;
  inner.push(pass('M196.8 135L285 178.5'), pass('M221 146.4L252 131'), R(284, 177, 18, 4.5, '#2b241c', ''), P([[252, 131], [294, 110], [294, 107], [252, 128]], '#2b241c', 'stroke="none"'), R(252, 130.2, 43, 1.6, '#2b241c', ''), R(295, 129, 10, 5.5, '#2b241c', ''), R(294.8, 101.2, 10.4, 5.8, '#2b241c', ''));
  // workers' town: low mud-brick rows, bakery ovens and brewing vats
  surv.push(...[0, 1, 2, 3].map((i) => BR(130 + i * 6.5, EG - 2.4, 5.4, 2.4, 'url(#cutMud)')), BR(158, EG - 2.4, 12, 2.4, 'url(#cutMud)'));
  rec.push(...[0, 1, 2, 3].map((i) => BR(129.4 + i * 6.5, EG - 3.2, 6.6, 0.8, '#8b5a2b', RECON)), BR(157.4, EG - 3.2, 13.2, 0.8, '#8b5a2b', RECON));
  props.push(...[0, 1, 2].map((i) => E(160.4 + i * 2.8, EG - 1.1, 0.8, 0.8, '#c98a55')), ...[0, 1, 2].map((i) => POT(168.5 + i * 0.5 - 0.5, EG, 1.3, '#a24d2b')));
  // limestone block on a sledge near the base
  props.push(R(172, EG - 1.3, 2.2, 1.3, '#efe4bd', SK), R(171.5, EG - 0.2, 3.2, 0.2, '#8b5a2b', ''), L('M171.5 149.4L168 149.6', INK, 'stroke-width="1.4"'));
  s += G('structures', surv.join('')) + G('chambers', inner.join('')) + G('props', props.join('')) + G('recon', rec.join(''));
  s += G('flood', R(0, EG - 2.6, 126, 2.6, 'url(#cutWater)', 'opacity=".65"'), HID);
  s += G('silt', R(60, EG - 0.5, 62, 0.5, '#4a3b28', ''), HID);
  s += G('barge', `<path d="M10 155.6q8 1.8 18 0l2 -3.4H8z" fill="#8b5a2b" ${SK}/>${R(14, 149.2, 7, 3, '#bdb4a0', SK)}`);
  return s;
}
const SRC_E = UNESCO_GIZA;
const egPins = [
  { id: 'nile', n: 1, x: 30, y: 152, zoom: 120, tag: 'evidence', lo: 'T04.C8', title: b('The gift of the Nile', 'नील का उपहार'),
    body: b('Egypt is a long, narrow green valley (the “Black Land”, from its dark silt) running through desert (the “Red Land”). Each year the Nile flooded from about July to October, soaking the land and leaving fertile silt. The river was also the main road: boats carried people, grain and stone up and down it.',
      'मिस्र रेगिस्तान (“लाल भूमि”) से गुज़रती लंबी, संकरी हरी घाटी है (“काली भूमि”, जिसका नाम उसकी काली गाद से पड़ा)। नील हर साल लगभग जुलाई से अक्तूबर तक बाढ़ में आती, भूमि को भिगोती और उपजाऊ गाद छोड़ जाती थी। नदी मुख्य मार्ग भी थी: नावें लोगों, अनाज और पत्थर को ऊपर-नीचे ले जाती थीं।'),
    fact: b('Annual flood: July–October', 'वार्षिक बाढ़: जुलाई–अक्तूबर'), src: SRC_E },
  { id: 'season', n: 2, x: 90, y: 147, zoom: 60, tag: 'evidence', lo: 'T04.O3', title: b('Three seasons of farming', 'खेती के तीन मौसम'),
    body: b('Egyptians divided the year into the flood season, the growing season and the harvest. Tomb paintings and texts show farmers sowing, harvesting and counting emmer wheat, barley, flax and vegetables such as onions. Reliable harvests gave a surplus that could feed officials, priests, craftspeople and builders.',
      'मिस्रवासी वर्ष को बाढ़-ऋतु, बुवाई-ऋतु और कटाई-ऋतु में बाँटते थे। मक़बरों के चित्र और लेख किसानों को एमर गेहूँ, जौ, अलसी और प्याज़ जैसी सब्ज़ियाँ बोते, काटते और गिनते दिखाते हैं। भरोसेमंद फ़सल से अतिरिक्त अन्न मिलता था जो अधिकारियों, पुरोहितों, शिल्पियों और निर्माताओं का पेट भर सके।'),
    fact: b('Flood → sow → harvest', 'बाढ़ → बुवाई → कटाई'), src: SRC_E },
  { id: 'pharaoh', n: 3, x: 300, y: 8, zoom: 160, tag: 'inference', lo: 'T04.O7', title: b('The pharaoh and the state', 'फ़राओ और राज्य'),
    body: b('Upper and Lower Egypt were joined into one kingdom about 3100 BCE (traditionally under a king called Narmer or Menes). The ruler, the pharaoh, was seen as a god on earth, linked to the sky-god Horus. Inscriptions and monuments show him controlling land, grain stores, building and an army, helped by a vizier and officials. A strong central state is why such huge tombs could be built.',
      'ऊपरी और निचला मिस्र लगभग 3100 ई.पू. में एक राज्य में जुड़े (परंपरा से नार्मर या मेनेस नामक राजा के अधीन)। शासक फ़राओ को पृथ्वी पर देवता माना जाता था, जो आकाश-देवता होरस से जुड़ा था। अभिलेख और स्मारक उसे भूमि, अन्न-भंडार, निर्माण और सेना पर नियंत्रण रखते दिखाते हैं, जिसमें वज़ीर और अधिकारी सहायक थे। मज़बूत केंद्रीय राज्य के कारण ही ऐसे विशाल मक़बरे बन सके।'),
    fact: b('Political structure: one kingdom, a god-king', 'राजनीतिक ढाँचा: एक राज्य, देव-राजा'), src: SRC_E },
  { id: 'society', n: 4, x: 150, y: 142, zoom: 130, tag: 'inference', lo: 'T04.O7', title: b('Ranks in society', 'समाज के स्तर'),
    body: b('A simplified picture from tomb inscriptions: the pharaoh at the top; then the vizier, nobles and priests; scribes and officials; soldiers and craftspeople; and, forming most of the population, farmers. Farmers owed labour and a share of the crop to the state. Ranks were not fixed in the same way in every period.',
      'मक़बरों के अभिलेखों से बना सरल चित्र: शीर्ष पर फ़राओ; फिर वज़ीर, सामंत और पुरोहित; लिपिक और अधिकारी; सैनिक और शिल्पी; और अधिकांश जनसंख्या के रूप में किसान। किसानों को राज्य को श्रम और फ़सल का हिस्सा देना पड़ता था। सभी कालों में श्रेणियाँ एक-सी तय नहीं थीं।'),
    fact: b('Farmers were the large majority', 'किसान अधिकांश थे'), src: SRC_E },
  { id: 'scribe', n: 5, x: 128, y: 148, zoom: 40, tag: 'evidence', lo: 'T04.O7', title: b('Hieroglyphs and papyrus', 'चित्रलिपि और पपाइरस'),
    body: b('Egyptian scribes wrote in hieroglyphs (picture signs) on stone walls and in a quicker script on papyrus, a paper-like sheet made from a Nile reed. They recorded taxes, letters, medical and religious texts. Unlike the Indus script, Egyptian hieroglyphs were deciphered: the Rosetta Stone (196 BCE), with the same text in three scripts, gave scholars the key in the 1820s.',
      'मिस्र के लिपिक पत्थर की दीवारों पर चित्रलिपि और पपाइरस पर तेज़ लिपि में लिखते थे; पपाइरस नील के सरकंडे से बनी काग़ज़-जैसी चादर थी। वे कर, पत्र, चिकित्सा और धार्मिक ग्रंथ दर्ज करते थे। सिंधु लिपि के विपरीत मिस्र की चित्रलिपि पढ़ी जा चुकी है: तीन लिपियों में एक ही लेख वाले रोज़ेटा पत्थर (196 ई.पू.) ने 1820 के दशक में विद्वानों को कुंजी दी।'),
    fact: b('Hieroglyphs: deciphered via the Rosetta Stone', 'चित्रलिपि: रोज़ेटा पत्थर से पढ़ी गई'), src: SRC_E },
  { id: 'religion', n: 6, x: 235, y: 100, zoom: 130, tag: 'evidence', lo: 'T04.O7', title: b('Many gods and the afterlife', 'अनेक देवता और परलोक'),
    body: b('Egyptians honoured many gods, such as Ra the sun god, Osiris, Isis and Horus, and believed in an ordered world (ma’at) and in life after death. Temples, priests and festivals served the gods. Tombs were filled with food, tools and images because the dead were thought to need them. The pyramid expressed this belief and the king’s special place in it.',
      'मिस्रवासी सूर्य-देवता रा, ओसिरिस, आइसिस और होरस जैसे अनेक देवताओं को पूजते थे और व्यवस्थित जगत (मा’अत) तथा मृत्यु के बाद के जीवन में विश्वास रखते थे। मंदिर, पुरोहित और उत्सव देवताओं की सेवा करते थे। मक़बरों में भोजन, औज़ार और चित्र रखे जाते थे क्योंकि माना जाता था कि मृतकों को इनकी ज़रूरत होगी। पिरामिड इस विश्वास और उसमें राजा के विशेष स्थान को व्यक्त करता था।'),
    fact: b('Religion: many gods + belief in afterlife', 'धर्म: अनेक देवता + परलोक में विश्वास'), src: SRC_E },
  { id: 'mummy', n: 7, x: 350, y: 122, zoom: 40, tag: 'evidence', lo: 'T04.O7', title: b('Mummification', 'ममीकरण'),
    body: b('To keep the body for the afterlife, embalmers removed organs, dried the body with natron salt and wrapped it in linen, a process said to take about seventy days. Organs were kept in jars. Preserved bodies, tools and later written accounts tell us this; wealth decided how elaborate the process was.',
      'परलोक के लिए शरीर सुरक्षित रखने हेतु शव-लेपक अंग निकालते, शरीर को नैट्रॉन नमक से सुखाते और लिनन में लपेटते थे; कहा जाता है कि इसमें लगभग सत्तर दिन लगते थे। अंग घड़ों में रखे जाते थे। सुरक्षित शव, औज़ार और बाद के लिखित वर्णन हमें यह बताते हैं; प्रक्रिया कितनी विस्तृत होगी, यह संपदा तय करती थी।'),
    fact: b('Embalming ≈ 70 days', 'शव-लेपन ≈ 70 दिन'), src: SRC_E },
  { id: 'pyramid', n: 8, x: 262, y: 70, zoom: 260, tag: 'evidence', lo: 'T04.O4', title: b('The Great Pyramid', 'विशाल पिरामिड'),
    body: b('Built for King Khufu about 2600–2560 BCE at Giza, the Great Pyramid had a square base about 230 m on each side and stood about 147 m high; today, without its smooth outer casing and top, it is about 139 m. It holds an estimated 2.3 million blocks of limestone. This section is drawn at true scale: compare the people at its foot.',
      'लगभग 2600–2560 ई.पू. में गीज़ा में राजा ख़ूफ़ू के लिए बना विशाल पिरामिड हर भुजा पर लगभग 230 मी. चौड़े वर्गाकार आधार वाला और लगभग 147 मी. ऊँचा था; आज चिकनी बाहरी परत और शिखर के बिना यह लगभग 139 मी. है। इसमें अनुमानतः 23 लाख चूना-पत्थर के खंड हैं। यह काट वास्तविक पैमाने पर है: इसके नीचे के लोगों से तुलना करें।'),
    fact: b('≈230 m base · ≈147 m originally · ≈139 m now', '≈230 मी. आधार · मूलतः ≈147 मी. · अब ≈139 मी.'), src: SRC_E },
  { id: 'inside', n: 9, x: 300, y: 104, zoom: 90, tag: 'unknown', lo: 'T04.O4', title: b('Passages, chambers and a hidden void', 'गलियारे, कक्ष और छिपा रिक्त स्थान'),
    body: b('The pyramid has a long descending passage to an unfinished chamber under the ground, a rising passage and a tall Grand Gallery leading to the King’s Chamber, about 43 m above the base, and a lower so-called Queen’s Chamber. Positions here are drawn from standard plans. In 2017 cosmic-ray scanning found a large empty space above the Grand Gallery; what it is for is not known.',
      'पिरामिड में भूमि के नीचे एक अधूरे कक्ष तक लंबा ढलवाँ गलियारा, ऊपर चढ़ता गलियारा और ऊँची “ग्रैंड गैलरी” है जो आधार से लगभग 43 मी. ऊपर राजा के कक्ष तक जाती है, तथा नीचे तथाकथित रानी का कक्ष है। यहाँ की स्थितियाँ मानक योजनाओं से बनी हैं। 2017 में कॉस्मिक-किरण स्कैन ने ग्रैंड गैलरी के ऊपर एक बड़े रिक्त स्थान का पता लगाया; उसका उपयोग ज्ञात नहीं।'),
    fact: b('King’s Chamber ≈43 m above base', 'राजा का कक्ष आधार से ≈43 मी. ऊपर'), src: SRC_E },
  { id: 'town', n: 10, x: 150, y: 148, zoom: 50, tag: 'inference', lo: 'T04.O7', title: b('The workers’ town', 'श्रमिकों की बस्ती'),
    body: b('Excavations near the pyramids found bakeries, breweries, houses, storerooms and the burial ground of the people who built them, with simple tombs placed close to the pharaoh’s. Most scholars read this as a community of organised Egyptian labour teams, fed and housed by the state, not as hundreds of thousands of slaves. How far workers were paid or bound by duty to the king is still discussed.',
      'पिरामिडों के पास की खुदाई में उन्हें बनाने वालों की बेकरियाँ, शराब-भट्ठियाँ, घर, भंडार और क़ब्रिस्तान मिले, जिनकी सादी क़ब्रें फ़राओ की क़ब्र के पास थीं। अधिकांश विद्वान इसे राज्य द्वारा खिलाए-बसाए गए संगठित मिस्री श्रम-दलों की बस्ती मानते हैं, लाखों दासों की नहीं। श्रमिकों को कितना वेतन मिलता था या वे राजा के प्रति कितने कर्तव्य-बद्ध थे, इस पर अब भी चर्चा है।'),
    fact: b('Bakeries and breweries found at Giza', 'गीज़ा में बेकरियाँ और शराब-भट्ठियाँ मिलीं'), src: SRC_E },
  { id: 'build', n: 11, x: 172, y: 149, zoom: 28, tag: 'unknown', lo: 'T04.O5', title: b('How were the blocks moved?', 'खंड कैसे ढोए गए?'),
    body: b('Evidence: copper tools, wooden sledges, ropes, and a tomb painting about 1900 BCE showing water being poured in front of a sledge to ease its drag. In 2013 a logbook of a man named Merer, about 2560 BCE, was found at Wadi al-Jarf: it records boats carrying limestone along the Nile to Giza. Unknown: the exact ramps used; straight, zigzag and internal ramps are all debated.',
      'प्रमाण: ताँबे के औज़ार, लकड़ी की स्लेज, रस्सियाँ और लगभग 1900 ई.पू. का एक मक़बरा-चित्र जिसमें स्लेज के आगे पानी डाला जा रहा है ताकि वह आसानी से खिसके। 2013 में वादी अल-जर्फ़ से लगभग 2560 ई.पू. के मेरर नामक व्यक्ति की लॉगबुक मिली, जो नील से गीज़ा तक चूना-पत्थर ढोती नावों का ब्योरा देती है। अज्ञात: प्रयुक्त ढलानें ठीक कैसी थीं; सीधी, टेढ़ी-मेढ़ी और भीतरी ढलानों पर बहस है।'),
    fact: b('Merer’s logbook · ramps debated', 'मेरर की लॉगबुक · ढलानों पर बहस'), src: SRC_E },
  { id: 'food', n: 12, x: 164, y: 148, zoom: 30, tag: 'evidence', lo: 'T04.O6', title: b('Bread, beer, onions and meat', 'रोटी, बियर, प्याज़ और मांस'),
    body: b('Evidence: ovens and bread moulds, brewing vats, animal bones of cattle, sheep, goats and pigs, fish bones, and texts and paintings of onions, lentils, dates and figs. Bread and beer were the staples of ordinary people and part of workers’ rations; meat was more common for those with higher rank. Food habits again followed rank and the river.',
      'प्रमाण: तंदूर और रोटी के साँचे, बियर बनाने के बड़े पात्र, गाय-बैल, भेड़, बकरी और सूअर की हड्डियाँ, मछली की हड्डियाँ, तथा प्याज़, मसूर, खजूर और अंजीर के लेख और चित्र। रोटी और बियर आम लोगों का मुख्य आहार और श्रमिकों के राशन का हिस्सा थे; मांस ऊँचे पद वालों में अधिक आम था। भोजन फिर पद और नदी के अनुसार बदलता था।'),
    fact: b('Staples: bread and beer', 'मुख्य आहार: रोटी और बियर'), src: SRC_E },
  { id: 'trade', n: 13, x: 20, y: 152, zoom: 60, tag: 'inference', lo: 'T04.O5', title: b('Stone and wood from afar', 'दूर से पत्थर और लकड़ी'),
    body: b('Limestone came from nearby quarries, but fine granite for chambers was brought by river from Aswan, hundreds of kilometres to the south, and cedar wood came by sea from Lebanon. Gold came from Nubia. The Nile made moving heavy stone possible; this is why the barge here carries a block.',
      'चूना-पत्थर पास की खदानों से आता था, पर कक्षों का बढ़िया ग्रेनाइट सैकड़ों किलोमीटर दक्षिण के असवान से नदी द्वारा लाया गया, और देवदार की लकड़ी लेबनान से समुद्र द्वारा आई। सोना नूबिया से आता था। नील ने भारी पत्थर ढोना संभव किया; इसीलिए यहाँ नाव पर एक खंड रखा है।'),
    fact: b('Aswan granite · Lebanese cedar · Nubian gold', 'असवान का ग्रेनाइट · लेबनान का देवदार · नूबिया का सोना'), src: SRC_E },
];
spreadPins(egPins, 480, [8, 22]);
const egPeople = [
  { id: 'eg-farmer', name: b('Farmer (imagined)', 'किसान (काल्पनिक)'), role: b('A farmer on the Black Land', 'काली भूमि का किसान'), color: '#8a5a00', speed: 4,
    stops: [stop(70, EG, 'After the flood', 'बाढ़ के बाद', 'The water has gone, leaving dark silt. Sowing begins at once.', 'पानी उतर गया है और काली गाद छोड़ गया है। तुरंत बुवाई शुरू होती है।', 'T04.O3'),
      stop(104, EG, 'Harvest', 'कटाई', 'Part of the grain goes to the state as tax. We know this from tomb paintings and texts.', 'अनाज का एक भाग कर के रूप में राज्य को जाता है। यह हम मक़बरा-चित्रों और लेखों से जानते हैं।', 'T04.O7')] },
  { id: 'eg-scribe', name: b('Scribe (imagined)', 'लिपिक (काल्पनिक)'), role: b('An official who counts grain and workers', 'अनाज और श्रमिक गिनने वाला अधिकारी'), color: '#2f78a8', speed: 4,
    stops: [stop(126, EG, 'Morning', 'सुबह', 'He lists the loaves and jars of beer for each work gang.', 'वह हर श्रम-दल के लिए रोटियों और बियर के घड़ों की सूची बनाता है।', 'T04.O7'),
      stop(176, EG, 'Noon', 'दोपहर', 'At the pyramid foot he records the blocks delivered that day.', 'पिरामिड के नीचे वह उस दिन आए खंडों का हिसाब दर्ज करता है।', 'T04.O7')] },
  { id: 'eg-hauler', name: b('Block hauler (imagined)', 'खंड ढोने वाला (काल्पनिक)'), role: b('A member of a labour gang', 'श्रम-दल का सदस्य'), color: '#b5603a', speed: 3,
    stops: [stop(168, EG, 'Early', 'सुबह', 'The gang drags a sledge. Water poured in front reduces the drag on sand, as a tomb painting shows.', 'दल स्लेज खींचता है। आगे डाला गया पानी रेत पर घर्षण घटाता है, जैसा एक मक़बरा-चित्र दिखाता है।', 'T04.O5'),
      stop(182, EG, 'Late', 'देर से', 'At the base the block waits for the unknown method of being raised.', 'आधार पर खंड को ऊपर चढ़ाए जाने की अज्ञात विधि की प्रतीक्षा है।', 'T04.O5')] },
  { id: 'eg-priest', name: b('Embalmer (imagined)', 'शव-लेपक (काल्पनिक)'), role: b('A priest preparing a body', 'शव तैयार करने वाला पुरोहित'), color: '#7b3fa0', speed: 3,
    stops: [stop(196.8, 135, 'Day 1', 'पहला दिन', 'Embalmers worked in special workshops. Here we only mark the entrance to a tomb.', 'शव-लेपक विशेष कार्यशालाओं में काम करते थे। यहाँ हम केवल मक़बरे के प्रवेश का स्थान दिखाते हैं।', 'T04.O7'),
      stop(198, EG, 'Day 70', 'सत्तरवाँ दिन', 'The wrapped body is carried to its tomb with food and tools for the afterlife.', 'लिपटा हुआ शव परलोक के लिए भोजन और औज़ारों सहित मक़बरे में ले जाया जाता है।', 'T04.O7')] },
];
const egActions = [
  { id: 'inundation', label: b('The Nile’s year', 'नील का वर्ष'), desc: b('Flood, silt and harvest.', 'बाढ़, गाद और कटाई।'),
    steps: [
      { hide: ['flood', 'silt'], caption: b('The land before the flood: dry and cracked beside the river.', 'बाढ़ से पहले की भूमि: नदी के पास सूखी और फटी।'), cam: { cx: 70, cy: 148, w: 120 } },
      { show: ['flood'], hide: ['crops'], caption: b('The Nile rises and spreads over the fields from about July. Farmers could not work the land, so many were free for state work.', 'लगभग जुलाई से नील चढ़कर खेतों में फैल जाती है। किसान खेती नहीं कर सकते थे, इसलिए अनेक राज्य के काम के लिए खाली थे।'), cam: { cx: 70, cy: 148, w: 120 } },
      { hide: ['flood'], show: ['silt'], caption: b('The water retreats and leaves rich black silt.', 'पानी लौटता है और उपजाऊ काली गाद छोड़ जाता है।'), cam: { cx: 90, cy: 149, w: 70 } },
      { show: ['crops'], caption: b('Wheat and barley grow in the silt and are harvested in the dry season.', 'गाद में गेहूँ-जौ उगते हैं और सूखे मौसम में काटे जाते हैं।'), cam: { cx: 90, cy: 148, w: 80 } },
    ] },
  { id: 'granite', label: b('A block comes to Giza', 'गीज़ा में एक खंड आता है'), desc: b('River, sledge and the unanswered question.', 'नदी, स्लेज और अनुत्तरित प्रश्न।'),
    steps: [
      { caption: b('Blocks travel by river on barges. Merer’s logbook is a rare written record of such trips.', 'खंड नदी में बजरों पर चलते हैं। मेरर की लॉगबुक ऐसी यात्राओं का दुर्लभ लिखित अभिलेख है।'), cam: { cx: 30, cy: 152, w: 70 } },
      { move: { barge: [118, 0] }, caption: b('The barge reaches the harbour near the pyramid, still in the flood season.', 'बजरा पिरामिड के पास के घाट पहुँचता है, बाढ़ के मौसम में ही।'), cam: { cx: 90, cy: 150, w: 130 } },
      { caption: b('The block goes onto a sledge. Workers drag it while water is poured on the sand. Evidence: a tomb painting and copper tools.', 'खंड स्लेज पर चढ़ता है। श्रमिक उसे खींचते हैं और रेत पर पानी डाला जाता है। प्रमाण: एक मक़बरा-चित्र और ताँबे के औज़ार।'), cam: { cx: 172, cy: 149, w: 30 } },
      { caption: b('How it was lifted up the pyramid is not known. Scholars compare several ramp designs against what survives.', 'उसे पिरामिड पर कैसे चढ़ाया गया, यह ज्ञात नहीं। विद्वान बचे अवशेषों से कई ढलान-योजनाओं की तुलना करते हैं।'), cam: { cx: 300, cy: 80, w: 300 } },
    ] },
];
export const EGYPT_SCENE = {
  id: 'egypt', no: '05',
  title: b('Egypt: the Nile and the Great Pyramid', 'मिस्र: नील और विशाल पिरामिड'),
  kicker: b('Giza and the Nile valley · Old Kingdom · about 2600 BCE (approximate)', 'गीज़ा और नील घाटी · प्राचीन राज्य · लगभग 2600 ई.पू. (अनुमानित)'),
  blurb: b('A 480-metre slice, drawn at true scale from the Nile to the Great Pyramid: flood-fed fields, the workers’ town with its bakeries, and the pyramid cut open to its chambers. Compare the tiny people with the 139-metre monument.', 'नील से विशाल पिरामिड तक वास्तविक पैमाने पर 480 मीटर की काट: बाढ़ से सिंचित खेत, बेकरियों वाली श्रमिक-बस्ती और कक्षों तक कटा पिरामिड। नन्हे लोगों की तुलना 139 मीटर के स्मारक से करें।'),
  note: b('Labelled reconstruction. Passage positions are approximate; the lost top and workers’ buildings are reconstructed (dashed); people are imagined.', 'नामांकित पुनर्निर्माण। गलियारों की स्थितियाँ अनुमानित हैं; लुप्त शिखर और श्रमिकों के भवन पुनर्निर्मित (धराशायी) हैं; लोग काल्पनिक हैं।'),
  provenance: 'reconstruction', syllabus: ['T04.C8', 'T04.O7', 'T04.O3', 'T04.O5', 'T04.O6'], world: { w: 480, h: 185 },
  layers: [{ id: 'structures', on: true }, { id: 'props', on: true }, { id: 'recon', on: true, toggle: true, label: b('Reconstructed parts', 'पुनर्निर्मित भाग') },
    { id: 'chambers', on: true, toggle: true, label: b('Passages and chambers', 'गलियारे और कक्ष') }, { id: 'crops', on: true }, { id: 'barge', on: true }, { id: 'flood', on: false }, { id: 'silt', on: false }],
  svg: egyptSvg, pins: egPins, people: egPeople, actions: egActions, tour: egPins.map((p) => p.id),
};

// ============================================================ scene 06 — China (Shang, Anyang)
const CG = 40;
const mulberry = (x) => `<path d="M${x} ${CG}V35" stroke="#6b4a2a" stroke-width=".6"/><ellipse cx="${x}" cy="33.2" rx="2.4" ry="2.3" fill="#5f9a46" stroke="${INK}" stroke-width=".06"/>`;
function chinaSvg() {
  let s = DEFS + BG(300, 60) + R(0, 0, 300, 60, 'url(#cutSky)') + C(30, 8, 3.2, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, CG, 300, 20, 'url(#cutDeep)', '') + R(0, CG, 300, 0.4, '#d9b76a', '') + L('M0 40H300', INK) + L('M0 51H300', '#2f78a8', 'stroke-dasharray="5 4"');
  s += P([[0, CG], [4, 44], [20, 44], [24, CG]], 'url(#cutWater)', '') + R(30, CG, 60, 1.2, 'url(#cutField)', '') + mulberry(94) + mulberry(99);
  s += G('crops', R(32, CG - 2.4, 54, 2.4, 'url(#cutWheat)', 'opacity=".85"'));
  const surv = [], rec = [], props = [], under = [];
  // pit-houses of ordinary people: dug 1.6 m into the ground, steps down, thatched roof reconstructed
  for (const x of [106, 122]) { surv.push(R(x, CG, 10, 1.8, '#f1e0b8', SK), R(x - 0.8, CG, 0.8, 1.8, '#b98a55', ''), R(x + 10, CG, 0.8, 1.8, '#b98a55', ''), P([[x + 7, CG], [x + 9, CG + 1.8], [x + 7, CG + 1.8]], '#b98a55')); rec.push(P([[x - 1.2, CG - 0.1], [x + 5, 35.4], [x + 11.2, CG - 0.1]], '#c9a86a', RECON)); props.push(POT(x + 2.5, CG + 1.8, 1.2), POT(x + 3.7, CG + 1.8, 1, '#a24d2b')); }
  // rammed-earth platform (layers pounded flat), column bases, timber hall reconstructed
  surv.push(R(145, 38, 56, 2, '#c9a56b', SK), ...Array.from({ length: 18 }, (_, i) => `<path d="M145 ${38.1 + i * 0.1}H201" stroke="#a8895a" stroke-width=".4" opacity=".5"/>`));
  surv.push(...[0, 1, 2, 3, 4, 5, 6].map((i) => E(150 + i * 8, 37.9, 0.7, 0.28, '#8d8a85')));
  rec.push(...[0, 1, 2, 3, 4, 5, 6].map((i) => R(149.6 + i * 8, 29.5, 0.8, 8.2, '#8b5a2b', `${SK} ${RECON}`)), P([[144, 29.6], [173, 24.6], [202, 29.6]], '#a8743c', RECON));
  // bronze foundry: clay mould pieces, crucible, furnace, finished vessel (ding)
  const ding = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-.55 -.6h1.1v-.45h-1.1z" fill="#6b8f5a" ${SK} stroke-width=".8"/><path d="M-.62 -1.05v-.45M.62 -1.05v-.45" stroke="${INK}" stroke-width=".18"/><path d="M-.5 -.6v.6M0 -.6v.6M.5 -.6v.6" stroke="#6b8f5a" stroke-width=".22"/></g>`;
  props.push(BR(208, 37.6, 4.2, 2.4, 'url(#cutBrick)'), R(209, 38.4, 2.2, 1.6, '#2b1f18', ''), FLAME(210.1, 40, 0.8), ...[0, 1, 2].map((i) => R(216 + i * 1.4, 38.8, 1.2, 1.2, '#b9552f', `${SK} stroke-width=".8"`)), POT(224, CG, 1.2, '#7a5a30'), ding(231, CG, 1.4));
  s += G('structures', surv.join('')) + G('props', props.join('')) + G('recon', rec.join(''));
  // oracle-bone storage pit and a royal tomb with ramp, coffin, bronzes and attendants
  under.push(R(243, CG, 14, 4.5, '#2b241c', ''), ...Array.from({ length: 16 }, (_, i) => E(244.4 + (i % 8) * 1.6, 43.5 - Math.floor(i / 8) * 1.1, 0.62, 0.3, '#e8dcc0', 'stroke-width=".5"')));
  under.push(P([[262, CG], [270, 49], [290, 49], [290, CG]], '#2b241c', 'stroke="none"'), P([[262, CG], [270, 49], [262, 49]], '#d6bb88', ''), BR(276, 47, 6, 2, '#a8743c'), ...[0, 1, 2, 3, 4].map((i) => C(272 + i * 3.6, 48.6, 0.32, '#e8dcc0', 'stroke-width=".5"')), ding(286, 49, 1.3));
  s += G('tomb', under.join(''));
  s += G('shell', E(228.6, 38.7, 0.9, 0.5, '#e8dcc0', ''), HID) + G('crack', `<path d="M228 38.7l.5 -.3l.4 .4l.6 -.3" stroke="#3b2b1d" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/>`, HID);
  s += G('pour', `<path d="M214 37.7q-1 1 -1.6 2" stroke="#e8923a" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/>`, HID);
  return s;
}
const SRC_C = UNESCO_YIN;
const cnPins = [
  { id: 'river', n: 1, x: 12, y: 41, zoom: 80, tag: 'evidence', lo: 'T04.C8', title: b('The Yellow River and its soil', 'पीली नदी और उसकी मिट्टी'),
    body: b('Chinese civilisation began along the Yellow River (Huang He) in the north and the Yangtze in the south. The Yellow River carries and spreads fine yellow loess soil, which is easy to dig and farm, but its floods could be destructive. Chinese tradition also remembers rulers as flood-controllers. The scene here is the Shang city at Anyang, which flourished about 1300–1046 BCE, after the Harappan cities had faded.',
      'चीनी सभ्यता उत्तर में पीली नदी (ह्वांग हो) और दक्षिण में यांग्त्सी के किनारे शुरू हुई। पीली नदी बारीक पीली लोएस मिट्टी लाती और फैलाती है, जिसे खोदना और जोतना आसान है, पर उसकी बाढ़ विनाशकारी भी हो सकती थी। चीनी परंपरा शासकों को बाढ़-नियंत्रक के रूप में भी याद करती है। यहाँ का दृश्य अन्यांग का शांग नगर है, जो हड़प्पा नगरों के क्षीण होने के बाद लगभग 1300–1046 ई.पू. में फला-फूला।'),
    fact: b('Shang Anyang: about 1300–1046 BCE', 'शांग अन्यांग: लगभग 1300–1046 ई.पू.'), src: SRC_C },
  { id: 'millet', n: 2, x: 60, y: 38.5, zoom: 50, tag: 'evidence', lo: 'T04.O6', title: b('Millet, rice and pigs', 'बाजरा-जैसे अनाज, चावल और सूअर'),
    body: b('In the dry north the main crop was millet, in the wetter south rice. Pigs and dogs were kept from early times, and sheep and cattle were also raised. The 4,000-year-old noodles found at Lajia on the upper Yellow River were made of millet. Food habits followed the land: porridge and noodles in the north, rice in the south.',
      'सूखे उत्तर की मुख्य फ़सल बाजरा-जैसे अनाज (मिलेट) थी, अधिक नमी वाले दक्षिण में चावल। सूअर और कुत्ते प्रारंभ से पाले जाते थे, और भेड़ तथा गाय-बैल भी। ऊपरी पीली नदी के लाजिया में मिली 4,000 वर्ष पुरानी सेवइयाँ (नूडल्स) मिलेट से बनी थीं। भोजन-आदतें भूमि के अनुसार थीं: उत्तर में दलिया और नूडल्स, दक्षिण में चावल।'),
    fact: b('North: millet · South: rice', 'उत्तर: मिलेट · दक्षिण: चावल'), src: SRC_C },
  { id: 'silk', n: 3, x: 96, y: 36, zoom: 40, tag: 'evidence', lo: 'T04.O5', title: b('Silk from the mulberry tree', 'शहतूत से रेशम'),
    body: b('Silkworms feed on mulberry leaves and spin cocoons that can be unwound into thread. Silk fragments and tools show silk-making in China for several thousand years, and traces of silk have been found stuck on Shang bronzes. Silk was a valued luxury cloth. The idea that the secret was kept inside China for long is a later story.',
      'रेशम के कीड़े शहतूत की पत्तियाँ खाते और कोया बुनते हैं जिससे धागा निकाला जा सकता है। रेशम के टुकड़े और औज़ार चीन में कई हज़ार वर्षों से रेशम-निर्माण दिखाते हैं, और शांग काँस्य-वस्तुओं पर चिपके रेशम के निशान मिले हैं। रेशम बहुमूल्य विलास-वस्त्र था। इसका रहस्य चीन के भीतर लंबे समय तक रखे जाने की बात बाद की कहानी है।'),
    fact: b('Silk traces on Shang bronzes', 'शांग काँस्य-वस्तुओं पर रेशम के निशान'), src: SRC_C },
  { id: 'pit', n: 4, x: 114, y: 41, zoom: 30, tag: 'evidence', lo: 'T04.O4', title: b('Ordinary homes: pit-houses', 'साधारण घर: गड्ढा-घर'),
    body: b('Most people lived in houses dug partly into the earth, with steps down and a thatched roof held on wooden posts. Archaeologists find only the floor and holes in the ground; the roof here is reconstructed. Elite buildings stood on raised platforms. The difference in housing is a clue to differences in rank.',
      'अधिकांश लोग आंशिक रूप से ज़मीन में खुदे घरों में रहते थे, जिनमें नीचे उतरने की सीढ़ियाँ और लकड़ी के खंभों पर टिकी फूस की छत होती थी। पुरातत्वविदों को केवल फ़र्श और ज़मीन के गड्ढे मिलते हैं; यहाँ की छत पुनर्निर्मित है। अभिजात-भवन ऊँचे चबूतरों पर खड़े थे। आवास का यह अंतर पद के अंतर का सुराग है।'),
    fact: b('Houses of the many vs platforms of the few', 'अनेक के घर बनाम कुछ के चबूतरे'), src: SRC_C },
  { id: 'hangtu', n: 5, x: 173, y: 38.4, zoom: 60, tag: 'evidence', lo: 'T04.O4', title: b('Rammed earth: a palace platform', 'पिटी हुई मिट्टी: महल का चबूतरा'),
    body: b('Builders made walls and platforms by pounding thin layers of earth hard between wooden frames, a method called rammed earth. A great hall with a timber frame stood on such a platform, on stone column bases; the timber and roof are reconstructed. Building these needed many workers, which shows that the king could command labour.',
      'निर्माता लकड़ी के ढाँचों के बीच मिट्टी की पतली परतें कसकर कूटकर दीवारें और चबूतरे बनाते थे, जिसे रैम्ड अर्थ कहते हैं। लकड़ी के ढाँचे वाला बड़ा सभागार पत्थर के स्तंभ-आधारों पर ऐसे चबूतरे पर खड़ा था; लकड़ी और छत पुनर्निर्मित हैं। इन्हें बनाने में बहुत-से श्रमिक लगे, जो दिखाता है कि राजा श्रम का आदेश दे सकता था।'),
    fact: b('Rammed earth · layer by layer', 'पिटी मिट्टी · परत-दर-परत'), src: SRC_C },
  { id: 'king', n: 6, x: 160, y: 34, zoom: 60, tag: 'inference', lo: 'T04.C8', title: b('King, nobles and ancestors', 'राजा, सामंत और पूर्वज'),
    body: b('The Shang king led armies and rituals and spoke to his royal ancestors, whom he believed could help or harm the living. Below him were nobles and warriors, diviners and scribes, craftspeople, and the farming majority. Inscriptions and tombs support this picture; the details of rank are inferred.',
      'शांग राजा सेनाओं और अनुष्ठानों का नेतृत्व करता और अपने राजकीय पूर्वजों से बात करता था, जिन्हें वह जीवितों की मदद या हानि करने में सक्षम मानता था। उसके नीचे सामंत और योद्धा, भविष्यवक्ता और लिपिक, शिल्पी और किसानों का बहुमत था। अभिलेख और क़ब्रें इस चित्र का समर्थन करती हैं; श्रेणियों के ब्योरे अनुमान हैं।'),
    fact: b('Ancestor worship + king as intermediary', 'पूर्वज-पूजा + राजा माध्यम के रूप में'), src: SRC_C },
  { id: 'oracle', n: 7, x: 229, y: 38.4, zoom: 24, tag: 'evidence', lo: 'T04.C8', title: b('Oracle bones: early Chinese writing', 'भविष्यवाणी की हड्डियाँ: प्रारंभिक चीनी लेखन'),
    body: b('Diviners carved a question for the ancestors on an ox bone or turtle shell, heated it until it cracked, and read the cracks as an answer. Many of these inscribed pieces survive, the earliest well-established Chinese writing, about 1250–1050 BCE. Many characters are the ancestors of modern Chinese characters, so the script was never lost the way the Indus script was.',
      'भविष्यवक्ता बैल की हड्डी या कछुए के खोल पर पूर्वजों के लिए प्रश्न खोदते, उसे चटकने तक तपाते और दरारों को उत्तर के रूप में पढ़ते थे। ऐसे अनेक अंकित टुकड़े बचे हैं, जो लगभग 1250–1050 ई.पू. का सबसे पुराना सुस्थापित चीनी लेखन हैं। कई चिह्न आधुनिक चीनी अक्षरों के पूर्वज हैं, इसलिए यह लिपि सिंधु लिपि की तरह लुप्त नहीं हुई।'),
    fact: b('Oracle-bone script: c. 1250–1050 BCE', 'भविष्यवाणी-अस्थि लिपि: लगभग 1250–1050 ई.पू.'), src: SRC_C },
  { id: 'cache', n: 8, x: 250, y: 43, zoom: 24, tag: 'evidence', lo: 'T04.O5', title: b('A pit full of shells', 'सीपियों से भरा गड्ढा'),
    body: b('Evidence: a storage pit at Anyang was found filled with about seventeen thousand turtle shells and bones, many inscribed. This archive shows how often the king consulted his ancestors and how organised the record-keeping was. The diviners and keepers of such records were a specialist group.',
      'प्रमाण: अन्यांग में एक भंडारण-गड्ढा लगभग सत्रह हज़ार कछुए के खोलों और हड्डियों से भरा मिला, जिनमें बहुत-से अंकित थे। यह संग्रह दिखाता है कि राजा कितनी बार पूर्वजों से पूछता था और अभिलेख-रखरखाव कितना संगठित था। ऐसे अभिलेखों के भविष्यवक्ता और रखवाले एक विशेषज्ञ समूह थे।'),
    fact: b('≈17,000 shells and bones in one pit', 'एक गड्ढे में ≈17,000 खोल और हड्डियाँ'), src: SRC_C },
  { id: 'bronze', n: 9, x: 218, y: 38.6, zoom: 30, tag: 'evidence', lo: 'T04.O5', title: b('Casting bronze vessels', 'काँसे के पात्र ढालना'),
    body: b('Shang bronze-workers made a clay model, pressed clay mould pieces round it, fitted the pieces together and poured molten bronze into the gap. This piece-mould method made large ritual vessels, such as a cauldron weighing more than 800 kg, used for offerings to ancestors. Copper and tin came from far away, so bronze signalled wealth and royal control.',
      'शांग काँसा-कारीगर मिट्टी का नमूना बनाते, उसके चारों ओर मिट्टी के साँचे के टुकड़े दबाते, उन्हें जोड़ते और खाली स्थान में पिघला काँसा डालते थे। इस साँचा-विधि से 800 किग्रा से भारी कड़ाह जैसे बड़े अनुष्ठानिक पात्र बने, जो पूर्वजों को भेंट के काम आते थे। ताँबा और रांगा दूर से आते थे, इसलिए काँसा संपदा और राजकीय नियंत्रण का संकेत था।'),
    fact: b('Piece-mould casting · ritual vessels', 'साँचा-विधि ढलाई · अनुष्ठानिक पात्र'), src: SRC_C },
  { id: 'tomb', n: 10, x: 278, y: 46, zoom: 40, tag: 'inference', lo: 'T04.O7', title: b('A royal tomb', 'राजकीय क़ब्र'),
    body: b('Evidence: large Shang royal tombs at Anyang had ramps, wooden chambers, bronzes, jade and many human and animal remains, including chariot teams. Inference: such burials show the king’s power over people’s lives and a belief in serving the ruler after death. The fate of the attendants, and why, are matters of interpretation.',
      'प्रमाण: अन्यांग की बड़ी शांग राजकीय क़ब्रों में ढलानें, लकड़ी के कक्ष, काँसे, जेड और अनेक मानव व पशु-अवशेष मिले, जिनमें रथ-दल भी थे। निष्कर्ष: ऐसे अंतिम संस्कार लोगों के जीवन पर राजा की शक्ति और मृत्यु के बाद भी शासक की सेवा के विश्वास को दिखाते हैं। सेवकों का भाग्य और उसके कारण व्याख्या के विषय हैं।'),
    fact: b('Tombs show power and belief', 'क़ब्रें शक्ति और विश्वास दिखाती हैं'), src: SRC_C },
  { id: 'compare', n: 11, x: 150, y: 20, zoom: 300, tag: 'inference', lo: 'T04.C8', title: b('Four early civilisations compared', 'चार प्रारंभिक सभ्यताओं की तुलना'),
    body: b('All four grew on river land with farming surplus: Harappa on the Indus, Mesopotamia on the Tigris and Euphrates, Egypt on the Nile and China on the Yellow River. All had cities or large centres, specialist crafts, rulers and gods. They differ in how they were governed (city-states, a god-king, a king with ancestors; unclear for Harappa) and in writing: Mesopotamian, Egyptian and Chinese scripts are read, the Indus script is not.',
      'चारों नदी-भूमि पर अतिरिक्त कृषि-उपज के साथ बढ़ीं: सिंधु पर हड़प्पा, दजला-फ़रात पर मेसोपोटामिया, नील पर मिस्र और पीली नदी पर चीन। सभी में नगर या बड़े केंद्र, विशेषज्ञ शिल्प, शासक और देवता थे। वे शासन-पद्धति (नगर-राज्य, देव-राजा, पूर्वजों वाला राजा; हड़प्पा के लिए अस्पष्ट) और लेखन में भिन्न हैं: मेसोपोटामिया, मिस्र और चीन की लिपियाँ पढ़ी जाती हैं, सिंधु लिपि नहीं।'),
    fact: b('Same river-and-surplus pattern; different governments and scripts', 'एक-सा नदी-और-अतिरिक्त-उपज पैटर्न; अलग शासन और लिपियाँ'), src: SRC_C },
];
spreadPins(cnPins, 300);
const cnPeople = [
  { id: 'diviner', name: b('Diviner (imagined)', 'भविष्यवक्ता (काल्पनिक)'), role: b('Someone who reads cracks for the king', 'राजा के लिए दरारें पढ़ने वाला'), color: '#7b3fa0', speed: 3,
    stops: [stop(230, CG, 'Morning', 'सुबह', 'A question is carved on a shell: will the harvest be good?', 'खोल पर प्रश्न खोदा जाता है: क्या फ़सल अच्छी होगी?', 'T04.C8'),
      stop(228.6, CG, 'Midday', 'दोपहर', 'He heats the shell until it cracks and reads the cracks as the ancestors’ answer.', 'वह खोल को चटकने तक तपाता और दरारों को पूर्वजों का उत्तर मानकर पढ़ता है।', 'T04.C8'),
      stop(250, CG, 'Evening', 'शाम', 'The shell, with its question and result, is stored in a pit. That is why the writing survives.', 'खोल, प्रश्न और परिणाम सहित, गड्ढे में रखा जाता है। इसीलिए लेखन बचा है।', 'T04.O5')] },
  { id: 'caster', name: b('Bronze-caster (imagined)', 'काँसा-ढालक (काल्पनिक)'), role: b('A craftsperson in the foundry', 'ढलाईघर का शिल्पकार'), color: '#b5603a', speed: 3,
    stops: [stop(215, CG, 'Dawn', 'भोर', 'Mould pieces are fitted round the clay model and baked.', 'साँचे के टुकड़े मिट्टी के नमूने के चारों ओर जोड़कर पकाए जाते हैं।', 'T04.O5'),
      stop(211, CG, 'Midday', 'दोपहर', 'Copper and tin are melted in the furnace.', 'ताँबा और रांगा भट्ठी में पिघलाए जाते हैं।', 'T04.O5'),
      stop(231, CG, 'Evening', 'शाम', 'The cooled vessel is broken out of its mould and finished.', 'ठंडा हुआ पात्र साँचे से निकालकर तैयार किया जाता है।', 'T04.O5')] },
  { id: 'cn-farmer', name: b('Millet farmer (imagined)', 'मिलेट किसान (काल्पनिक)'), role: b('A farmer who lives in a pit-house', 'गड्ढा-घर में रहने वाला किसान'), color: '#8a5a00', speed: 4,
    stops: [stop(60, CG, 'Spring', 'वसंत', 'He sows millet in the loess soil.', 'वह लोएस मिट्टी में मिलेट बोता है।', 'T04.O3'),
      stop(110, CG, 'Evening', 'शाम', 'He returns to a pit-house. Archaeologists find these floors but not the roofs.', 'वह गड्ढा-घर लौटता है। पुरातत्वविदों को ये फ़र्श मिलते हैं, छतें नहीं।', 'T04.O4')] },
];
const cnActions = [
  { id: 'oracle', label: b('Ask the ancestors', 'पूर्वजों से पूछें'), desc: b('How an oracle bone was made and read.', 'भविष्यवाणी-अस्थि कैसे बनती और पढ़ी जाती थी।'),
    steps: [
      { hide: ['shell', 'crack'], caption: b('The king wants to know about the harvest. A diviner prepares a turtle shell.', 'राजा फ़सल के बारे में जानना चाहता है। भविष्यवक्ता कछुए का खोल तैयार करता है।'), cam: { cx: 229, cy: 39, w: 24 } },
      { show: ['shell'], caption: b('The question is carved into the shell.', 'प्रश्न खोल पर खोदा जाता है।'), cam: { cx: 229, cy: 38.8, w: 12 } },
      { show: ['crack'], caption: b('A hot point makes it crack. The cracks are read as the ancestors’ reply. The record is then kept: this is why we can read it today.', 'गर्म बिंदु उसे चटकाता है। दरारें पूर्वजों का उत्तर मानी जाती हैं। फिर अभिलेख रखा जाता है: इसीलिए हम आज इसे पढ़ सकते हैं।'), cam: { cx: 229, cy: 38.8, w: 10 } },
    ] },
  { id: 'cast', label: b('Cast a bronze vessel', 'काँसे का पात्र ढालें'), desc: b('Piece-mould casting, step by step.', 'साँचा-विधि से ढलाई, चरण-दर-चरण।'),
    steps: [
      { hide: ['pour'], caption: b('1. A clay model of the vessel is made, with its designs.', '1. पात्र का मिट्टी का नमूना डिज़ाइन सहित बनाया जाता है।'), cam: { cx: 220, cy: 38.8, w: 26 } },
      { caption: b('2. Clay pressed on the model makes mould pieces. They are baked, then fitted around a clay core.', '2. नमूने पर दबी मिट्टी साँचे के टुकड़े बनाती है। उन्हें पकाकर मिट्टी की कोर के चारों ओर जोड़ा जाता है।'), cam: { cx: 218, cy: 38.8, w: 14 } },
      { show: ['pour'], caption: b('3. Molten bronze, copper with tin, is poured into the gap. When cooled the pieces are broken away.', '3. पिघला काँसा, यानी ताँबा और रांगा, खाली स्थान में डाला जाता है। ठंडा होने पर टुकड़े तोड़े जाते हैं।'), cam: { cx: 213, cy: 38.8, w: 12 } },
    ] },
];
export const CHINA_SCENE = {
  id: 'china', no: '06',
  title: b('China: a Shang city on the Yellow River', 'चीन: पीली नदी पर शांग नगर'),
  kicker: b('Anyang · Shang dynasty · about 1300–1046 BCE (approximate)', 'अन्यांग · शांग राजवंश · लगभग 1300–1046 ई.पू. (अनुमानित)'),
  blurb: b('A 300-metre slice from the Yellow River past millet fields and mulberry trees, pit-houses, a rammed-earth palace platform, a bronze foundry and an oracle-bone pit, to a royal tomb. See how writing, bronze and ancestor worship were linked.', 'पीली नदी से मिलेट के खेतों और शहतूत के पेड़ों, गड्ढा-घरों, पिटी मिट्टी के महल-चबूतरे, काँसा-ढलाईघर और भविष्यवाणी-अस्थि गड्ढे से होते हुए राजकीय क़ब्र तक 300 मीटर की काट। देखें कि लेखन, काँसा और पूर्वज-पूजा कैसे जुड़े थे।'),
  note: b('Labelled reconstruction. Dashed ink is reconstruction; people are imagined; rank details are inferred.', 'नामांकित पुनर्निर्माण। धराशायी रेखाएँ पुनर्निर्माण हैं; लोग काल्पनिक हैं; श्रेणियों के ब्योरे अनुमान हैं।'),
  provenance: 'reconstruction', syllabus: ['T04.C8', 'T04.O3', 'T04.O5', 'T04.O6'], world: { w: 300, h: 60 },
  layers: [{ id: 'structures', on: true }, { id: 'props', on: true }, { id: 'recon', on: true, toggle: true, label: b('Reconstructed parts', 'पुनर्निर्मित भाग') },
    { id: 'tomb', on: true, toggle: true, label: b('Pit and tomb below ground', 'भूमि के नीचे गड्ढा और क़ब्र') }, { id: 'crops', on: true }, { id: 'shell', on: false }, { id: 'crack', on: false }, { id: 'pour', on: false }],
  svg: chinaSvg, pins: cnPins, people: cnPeople, actions: cnActions, tour: cnPins.map((p) => p.id),
};
