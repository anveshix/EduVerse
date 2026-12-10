// T05 Living Cutaways, scene 01: a Vedic-age settlement in section. Reconstruction; people are imagined. Dates are approximate and debated.
import { DEFS, BG, INK, R, BR, P, L, C, E, G, RECON, POT, OX, FLAME, spreadPins } from './cutaway-art.js';
import { b, stop, SK, HID, MG, pin, MAN, NCERT, wiki } from './cutaway-t05-common.js';

const UNESCO_VEDIC = { url: 'https://ich.unesco.org/en/RL/vedic-chanting-00062', label: b('UNESCO: Tradition of Vedic chanting', 'यूनेस्को: वैदिक मंत्रोच्चार की परंपरा') };
const SRC = [NCERT, wiki('Vedic_period', 'The Vedic period', 'वैदिक काल')];
const SRC_TXT = [NCERT, UNESCO_VEDIC, wiki('Vedas', 'The Vedas', 'वेद')];

function hut(x, w = 7) {
  const surv = [R(x + 0.4, MG, 0.4, 1.4, '#2b241c', ''), R(x + w - 0.8, MG, 0.4, 1.4, '#2b241c', '')];          // post-holes below the floor
  const rec = [R(x, 36.6, w, 3.4, '#cdb27c', RECON), P([[x - 0.8, 36.6], [x + w / 2, 33], [x + w + 0.8, 36.6]], '#c9a24a', RECON), R(x + w / 2 - 0.6, 38, 1.2, 2, '#6b4a2a', '')];
  return { surv: surv.join(''), rec: rec.join('') };
}
const crowd = (x0, n, gap) => Array.from({ length: n }, (_, i) => MAN(x0 + i * gap, MG, ['#8b5a2b', '#a24d2b', '#556b2f', '#6b5b95'][i % 4], 0.9)).join('');

function vedicSvg() {
  let s = DEFS + BG(300, 60) + R(0, 0, 300, 60, 'url(#cutSky)') + C(24, 9, 3.2, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, MG, 300, 20, 'url(#cutDeep)', '') + R(0, MG, 300, 0.4, '#8a9a4a', '') + L(`M0 ${MG}H300`, INK);
  s += P([[0, MG], [3, 44], [20, 44], [25, MG]], 'url(#cutWater)', '');                                      // the river
  const surv = [], rec = [], props = [], under = [];
  // pasture and cattle
  const cattle = [OX(38, MG, 1), OX(46, MG, -1), OX(53, MG, 1), OX(60, MG, 1, '#cfc3a8')];
  // settlement (jana): huts, hearth, pots
  [hut(78), hut(90), hut(102)].forEach((q) => { surv.push(q.surv); rec.push(q.rec); });
  props.push(POT(86.5, MG, 1.2), POT(98.4, MG, 1.1, '#a24d2b'), C(110, MG - 0.3, 0.5, '#6b3a1f', SK));
  // painted-grey-ware sherds below ground (documented at later Vedic sites)
  under.push(...[80, 88, 97, 105, 118].map((x, i) => E(x, 42.5 + (i % 2) * 1.2, 0.8, 0.28, '#9a9a96', 'stroke-width=".7"')));
  // yajna altar (vedi) with three fires
  props.push(BR(142, 38.2, 12, 1.8, 'url(#cutMud)'), BR(145, 36.6, 6, 1.6, 'url(#cutBrick)'), MAN(139, MG, '#f1e7d0'), MAN(157, MG, '#f1e7d0'));
  const fires = [FLAME(146.2, 36.6, 1.6), FLAME(148, 36.6, 1.9), FLAME(149.8, 36.6, 1.6)];
  // sabha: open pavilion on posts; samiti: open gathering ground
  rec.push(R(176, 33.6, 28, 0.8, '#8b5a2b', RECON), ...[176.2, 184, 192, 199.5, 203.2].map((x) => R(x, 34.4, 0.8, 5.6, '#6b4a2a', RECON)), R(174.5, 33.2, 31, 0.5, '#c9a24a', RECON));
  props.push(crowd(180, 6, 3.4), BR(176, 39, 28, 1, 'url(#cutMud)'));
  props.push(crowd(218, 9, 1.6), L('M214 40.2H236', INK, 'stroke-dasharray="1 1.2"'), MAN(225, MG - 1.2, '#b8860b', 1.1));
  // later Vedic: Ganga-plain fields and an iron-tipped plough
  s += R(250, MG, 50, 1.2, 'url(#cutField)', '');
  const fieldC = R(252, MG - 2.4, 46, 2.4, 'url(#cutWheat)', '');
  const plough = OX(262, MG, 1) + L('M263.4 38.4L270 39.6', '#6b4a2a', 'stroke-width="1.6"') + P([[270, 39.4], [271.6, 40], [270, 40]], '#6a7078', '');
  s += G('structures', surv.join('')) + G('props', props.join('') + cattle.join('')) + G('tombs', under.join('')) + G('recon', rec.join(''));
  s += G('fires', fires.join(''), HID) + G('crops', fieldC) + G('plough', plough);
  s += G('offer', C(147.6, 35.8, 0.4, '#e6b422', 'stroke-width=".6"'), HID);
  return s;
}
const pins = [
  pin('geo', 1, 150, 18, 300, 'inference', 'T05.C1', ['Land of the seven rivers', 'सात नदियों की भूमि'],
    ['The Rigveda, the oldest Vedic text, names rivers such as the Sindhu (Indus), the Sarasvati and the Ganga, and a region often called Sapta Sindhu, “seven rivers”. Scholars place the early hymns in north-western South Asia and the Punjab plains. Exactly which river was the Sarasvati is still debated.', 'ऋग्वेद, सबसे पुराना वैदिक ग्रंथ, सिंधु, सरस्वती और गंगा जैसी नदियों और “सप्त सिंधु” कहे जाने वाले क्षेत्र का उल्लेख करता है। विद्वान आरंभिक सूक्तों को उत्तर-पश्चिमी दक्षिण एशिया और पंजाब के मैदानों से जोड़ते हैं। सरस्वती कौन-सी नदी थी, इस पर आज भी बहस है।'],
    ['Early Vedic geography: Sapta Sindhu', 'आरंभिक वैदिक भूगोल: सप्त सिंधु'], SRC),
  pin('cattle', 2, 50, 38, 40, 'inference', 'T05.C1', ['Cattle were wealth', 'गाय-बैल थे संपदा'],
    ['Hymns speak again and again of cattle, horses and pastures, and of raids to win cows. Many historians infer that early Vedic life leaned on herding along with some farming. The text is poetry, so it shows what poets valued, not a full count of what people owned.', 'सूक्तों में गायों, घोड़ों और चरागाहों तथा गायें जीतने के लिए छापों का बार-बार उल्लेख है। कई इतिहासकार अनुमान लगाते हैं कि आरंभिक वैदिक जीवन पशुपालन पर टिका था, साथ में कुछ खेती भी थी। ग्रंथ काव्य है, इसलिए यह कवियों के मूल्य दिखाता है, लोगों की संपत्ति की पूरी गिनती नहीं।'],
    ['Pastoral wealth in the early hymns', 'आरंभिक सूक्तों में पशुधन'], SRC),
  pin('jana', 3, 96, 36, 40, 'unknown', 'T05.C1', ['Huts, posts and what is lost', 'झोपड़ियाँ, खंभे और जो खो गया'],
    ['Houses of wood, bamboo and thatch rot away. Archaeologists find post-holes, hearths and pottery, not whole villages, so the huts here are a guess (dashed). The texts name a family (kula), a village (grama), a clan (vis) and a tribe (jana); we do not know how these matched the ground.', 'लकड़ी, बाँस और फूस के घर सड़ जाते हैं। पुरातत्त्वविदों को खंभों के गड्ढे, चूल्हे और बर्तन मिलते हैं, पूरे गाँव नहीं, इसलिए यहाँ की झोपड़ियाँ अनुमान हैं (बिंदीदार)। ग्रंथों में कुल, ग्राम, विश और जन के नाम आते हैं; ये ज़मीन पर कैसे बैठते थे, हम नहीं जानते।'],
    ['Kula → grama → vis → jana', 'कुल → ग्राम → विश → जन'], SRC),
  pin('pgw', 4, 105, 43, 24, 'evidence', 'T05.C1', ['Painted Grey Ware below ground', 'भूमि के नीचे चित्रित धूसर मृद्भांड'],
    ['Thin grey pots painted in black have been dug up at many sites in the upper Ganga plain and nearby, dated broadly to the later Vedic period (about 1200–600 BCE, with dates debated). Whether these pots belonged to the people of the texts is an inference, but it is the best match many archaeologists draw.', 'ऊपरी गंगा मैदान और आसपास के कई स्थलों पर काले रंग से चित्रित पतले धूसर बर्तन मिले हैं, जिनका काल मोटे तौर पर उत्तर वैदिक काल (लगभग 1200–600 ई.पू., तिथियाँ विवादित) माना जाता है। ये बर्तन ग्रंथों के लोगों के थे, यह अनुमान है, पर कई पुरातत्त्वविद इसे सबसे अच्छा मेल मानते हैं।'],
    ['PGW: a pottery clue, not a proof', 'पीजीडब्ल्यू: मिट्टी का सुराग़, प्रमाण नहीं'], SRC),
  pin('yajna', 5, 148, 36, 30, 'evidence', 'T05.C1', ['The yajna fire', 'यज्ञ की अग्नि'],
    ['Evidence: Vedic texts describe rituals (yajna) in which priests offered ghee, grain and milk into fire while chanting. The Brahmana texts give exact rules for altars. Inference: such rituals marked the bond between a ruler, priests and the community. Altars here are drawn from the rules in the texts, not from a dug-up site.', 'प्रमाण: वैदिक ग्रंथों में यज्ञ का वर्णन है जिनमें पुरोहित मंत्र पढ़ते हुए घी, अनाज और दूध अग्नि में अर्पित करते थे। ब्राह्मण ग्रंथ वेदियों के सटीक नियम देते हैं। अनुमान: ऐसे अनुष्ठान शासक, पुरोहितों और समुदाय के बंधन को दर्शाते थे। यहाँ वेदी ग्रंथों के नियमों से बनी है, किसी खुदाई-स्थल से नहीं।'],
    ['Ritual: yajna and the three fires', 'अनुष्ठान: यज्ञ और तीन अग्नियाँ'], SRC_TXT),
  pin('oral', 6, 139, 38.6, 24, 'evidence', 'T05.C2', ['Texts that were spoken first', 'पहले बोले गए ग्रंथ'],
    ['The four Vedas (Rig, Sama, Yajur, Atharva) were learned by heart and handed down by voice for many generations before they were written. Exact rules of pitch and recitation kept the words from changing. The tradition of Vedic chanting continues today. Later texts, the Brahmanas, Aranyakas and Upanishads, grew from the Vedas.', 'चारों वेद (ऋग्, साम, यजुर्, अथर्व) कई पीढ़ियों तक कंठस्थ होकर मौखिक रूप में चले, फिर लिखे गए। स्वर और उच्चारण के सटीक नियमों ने शब्दों को बदलने से बचाया। वैदिक मंत्रोच्चार की परंपरा आज भी जारी है। बाद के ग्रंथ, ब्राह्मण, आरण्यक और उपनिषद, वेदों से विकसित हुए।'],
    ['Four Vedas · oral first, written later', 'चार वेद · पहले मौखिक, बाद में लिखित'], SRC_TXT),
  pin('sabha', 7, 190, 35, 36, 'inference', 'T05.C1', ['Sabha: a council hall', 'सभा: परिषद-स्थल'],
    ['The Rigveda and later texts mention sabha and samiti as bodies that advised or checked a ruler. The sabha is often read as a smaller council of elders and notable people. How they worked, who sat in them and how much power they held is not clear from poetry, so this open hall is imagined.', 'ऋग्वेद और बाद के ग्रंथ सभा और समिति का उल्लेख करते हैं जो शासक को सलाह देती या उस पर अंकुश रखती थीं। सभा को अक्सर बड़ों और प्रतिष्ठित लोगों की छोटी परिषद माना जाता है। ये कैसे काम करती थीं, उनमें कौन बैठता था और कितनी शक्ति थी, यह काव्य से स्पष्ट नहीं, इसलिए यह खुला सभा-स्थल कल्पित है।'],
    ['Political institution: sabha', 'राजनीतिक संस्था: सभा'], SRC),
  pin('samiti', 8, 226, 38, 36, 'inference', 'T05.C1', ['Samiti and the rajan', 'समिति और राजन'],
    ['The samiti is usually read as a wider assembly of the people of a jana, which took part in choosing or backing the rajan (chief). The rajan led in war and was helped by a purohita (priest), a senani (army leader) and a gramani (village head). Rule here was personal and tribal, far from the large empires that came later.', 'समिति को सामान्यतः जन के लोगों की बड़ी सभा माना जाता है जो राजन (मुखिया) के चयन या समर्थन में भाग लेती थी। राजन युद्ध में नेतृत्व करता और पुरोहित, सेनानी और ग्रामणी उसकी सहायता करते थे। यहाँ शासन व्यक्तिगत और कबीलाई था, बाद के बड़े साम्राज्यों से बहुत भिन्न।'],
    ['Rajan + purohita + senani + samiti', 'राजन + पुरोहित + सेनानी + समिति'], SRC),
  pin('varna', 9, 225, 34, 80, 'inference', 'T05.C1', ['Social order: varna', 'सामाजिक व्यवस्था: वर्ण'],
    ['The Purusha Sukta, a late hymn of the Rigveda, speaks of four varnas: Brahmana, Kshatriya, Vaishya and Shudra. Later Vedic texts describe these groups with growing rules. Scholars debate how early or how rigid this order was in daily life, so treat the hymn as how some authors described society, not a photograph of it.', 'ऋग्वेद का परवर्ती सूक्त, पुरुष सूक्त, चार वर्णों का उल्लेख करता है: ब्राह्मण, क्षत्रिय, वैश्य और शूद्र। उत्तर वैदिक ग्रंथ इन समूहों का वर्णन बढ़ते नियमों के साथ करते हैं। विद्वान बहस करते हैं कि यह व्यवस्था कितनी पुरानी और दैनिक जीवन में कितनी कठोर थी, इसलिए सूक्त को कुछ लेखकों का समाज-वर्णन मानें, समाज का चित्र नहीं।'],
    ['Four varnas in the texts: debated in practice', 'ग्रंथों में चार वर्ण: व्यवहार पर बहस'], SRC),
  pin('women', 10, 120, 38, 40, 'evidence', 'T05.C1', ['Voices of women', 'स्त्रियों की आवाज़'],
    ['Some hymns are traditionally credited to women, such as Lopamudra, Ghosha and Apala, and later texts record the debates of Gargi and Maitreyi. These names show that some women took part in learning and argument. They do not tell us how many women could study, which probably changed over time.', 'कुछ सूक्त परंपरा से स्त्रियों के माने जाते हैं, जैसे लोपामुद्रा, घोषा और अपाला, और बाद के ग्रंथों में गार्गी और मैत्रेयी के शास्त्रार्थ दर्ज हैं। ये नाम दिखाते हैं कि कुछ स्त्रियाँ विद्या और तर्क में भाग लेती थीं। ये यह नहीं बताते कि कितनी स्त्रियाँ पढ़ सकती थीं, जो समय के साथ बदलता रहा होगा।'],
    ['Named women in the texts', 'ग्रंथों में नामित स्त्रियाँ'], SRC),
  pin('plough', 11, 266, 38, 40, 'inference', 'T05.C1', ['Iron and the Ganga plain', 'लोहा और गंगा का मैदान'],
    ['Later Vedic texts and sites move east to the upper and middle Ganga plain, where heavy soil and rain favoured rice and wheat. Iron appears at many sites after about 1000 BCE (dates debated). Many scholars link iron tools to clearing forest and bigger fields, and so to larger settlements and states, though this link is still argued.', 'उत्तर वैदिक ग्रंथ और स्थल पूर्व में ऊपरी और मध्य गंगा मैदान की ओर खिसकते हैं, जहाँ भारी मिट्टी और वर्षा चावल और गेहूँ के अनुकूल थी। लगभग 1000 ई.पू. के बाद कई स्थलों पर लोहा मिलता है (तिथियाँ विवादित)। कई विद्वान लोहे के औज़ारों को जंगल साफ़ करने, बड़े खेतों और इसलिए बड़ी बस्तियों व राज्यों से जोड़ते हैं, पर यह संबंध अब भी बहस में है।'],
    ['Early → Later Vedic: pastoral → farming', 'आरंभिक → उत्तर वैदिक: पशुपालन → खेती'], SRC),
  pin('dating', 12, 30, 14, 300, 'unknown', 'T05.C1', ['How old are the texts?', 'ये ग्रंथ कितने पुराने हैं?'],
    ['Because the Vedas were spoken first, nobody can write their date on a stone. Scholars use language change and internal clues to place the Rigveda roughly between 1500 and 1000 BCE and the later Vedic texts after that, with a range of views. Always read Vedic dates as estimates.', 'वेद पहले बोले गए थे, इसलिए उनकी तिथि किसी पत्थर पर नहीं लिखी जा सकती। विद्वान भाषा-परिवर्तन और भीतरी संकेतों से ऋग्वेद को मोटे तौर पर 1500–1000 ई.पू. के बीच और उत्तर वैदिक ग्रंथों को उसके बाद रखते हैं, मत अलग-अलग हैं। वैदिक तिथियाँ हमेशा अनुमान के रूप में पढ़ें।'],
    ['Dates: estimates, not records', 'तिथियाँ: अनुमान, अभिलेख नहीं'], SRC),
];
spreadPins(pins, 300);
const people = [
  { id: 'herder', name: b('Herder (imagined)', 'चरवाहा (काल्पनिक)'), role: b('A young cattle herder of the jana', 'जन का युवा चरवाहा'), color: '#8b5a2b', speed: 6,
    stops: [stop(32, MG, 'Dawn', 'भोर', 'He leads the cattle out to graze near the river. Cattle were wealth in the hymns.', 'वह मवेशियों को नदी के पास चराने ले जाता है। सूक्तों में पशु संपदा थे।', 'T05.C1'),
      stop(95, MG, 'Noon', 'दोपहर', 'He brings milk to the huts. Milk and ghee were offered in rituals and eaten at home.', 'वह झोपड़ियों में दूध लाता है। दूध और घी अनुष्ठान में चढ़ते और घर में खाए जाते थे।', 'T05.C1'),
      stop(228, MG, 'Evening', 'शाम', 'He joins the crowd at the samiti, where the people of the jana met.', 'वह समिति की भीड़ में शामिल होता है, जहाँ जन के लोग मिलते थे।', 'T05.C1')] },
  { id: 'rishi', name: b('Priest-poet (imagined)', 'पुरोहित-कवि (काल्पनिक)'), role: b('A reciter who has learnt the hymns by heart', 'सूक्त कंठस्थ करने वाला पाठक'), color: '#f1e7d0', speed: 5,
    stops: [stop(120, MG, 'Morning', 'सुबह', 'He teaches a pupil to chant, one word and one pitch at a time. No book is used.', 'वह शिष्य को एक-एक शब्द और स्वर के साथ पाठ सिखाता है। कोई पुस्तक नहीं।', 'T05.C2'),
      stop(145, MG, 'Midday', 'मध्याह्न', 'He chants at the altar while an assistant pours ghee into the fire.', 'वह वेदी पर मंत्र पढ़ता है और सहायक अग्नि में घी डालता है।', 'T05.C1'),
      stop(190, MG, 'Afternoon', 'अपराह्न', 'He is invited to the sabha: priests advised rulers in these gatherings.', 'उसे सभा में बुलाया जाता है: ऐसी सभाओं में पुरोहित शासकों को सलाह देते थे।', 'T05.C1')] },
  { id: 'rajan', name: b('Rajan (imagined)', 'राजन (काल्पनिक)'), role: b('Tribal chief, helped by a purohita', 'कबीले का मुखिया, पुरोहित के साथ'), color: '#b8860b', speed: 5,
    stops: [stop(225, MG, 'Morning', 'सुबह', 'At the samiti he asks for the people’s support before a cattle-raid.', 'समिति में वह छापे से पहले लोगों का समर्थन माँगता है।', 'T05.C1'),
      stop(148, MG, 'Noon', 'दोपहर', 'At the yajna he stands beside the purohita. Ruler and priest needed each other.', 'यज्ञ में वह पुरोहित के पास खड़ा होता है। शासक और पुरोहित एक-दूसरे पर निर्भर थे।', 'T05.C1'),
      stop(262, MG, 'Evening', 'शाम', 'In later Vedic times chiefs looked to farmland in the east, a sign of larger states to come.', 'उत्तर वैदिक काल में मुखिया पूर्व की कृषि-भूमि की ओर देखते थे, बड़े राज्यों के आगमन का संकेत।', 'T05.O1')] },
];
const actions = [
  { id: 'yajna', label: b('Light the yajna', 'यज्ञ प्रज्वलित करें'), desc: b('A ritual as the texts describe it.', 'ग्रंथों के अनुसार एक अनुष्ठान।'),
    steps: [
      { hide: ['fires', 'offer'], cam: { cx: 148, cy: 36, w: 40 }, caption: b('1. The altar is prepared following the rules in the Brahmana texts.', '1. ब्राह्मण ग्रंथों के नियमों के अनुसार वेदी तैयार होती है।') },
      { show: ['fires'], caption: b('2. Three fires are lit. The texts name them and give the mantra for each.', '2. तीन अग्नियाँ जलाई जाती हैं। ग्रंथ उनके नाम और हर एक का मंत्र बताते हैं।') },
      { show: ['offer'], caption: b('3. Ghee, grain and milk are offered with chanting. The ritual joined ruler, priest and people.', '3. मंत्रोच्चार के साथ घी, अनाज और दूध अर्पित होते हैं। अनुष्ठान शासक, पुरोहित और लोगों को जोड़ता था।') },
    ] },
  { id: 'age', label: b('Early to Later Vedic', 'आरंभिक से उत्तर वैदिक'), desc: b('From herding to ploughing in the east.', 'पशुपालन से पूर्व में हल-खेती तक।'),
    steps: [
      { hide: ['crops', 'plough'], cam: { cx: 60, cy: 32, w: 120 }, caption: b('Early Vedic poems: herds, grazing and raids dominate, near the Indus plains.', 'आरंभिक वैदिक सूक्त: सिंधु के मैदानों के पास पशु, चराई और छापे हावी हैं।') },
      { show: ['crops', 'plough'], cam: { cx: 265, cy: 34, w: 70 }, caption: b('Later Vedic age: fields on the Ganga plain, ploughs with iron tips (dates debated), larger settlements.', 'उत्तर वैदिक युग: गंगा मैदान में खेत, लोहे की नोक वाले हल (तिथियाँ विवादित), बड़ी बस्तियाँ।') },
    ] },
];
export const VEDIC_SCENE = {
  id: 'vedic', no: '01',
  title: b('The Vedic age in section', 'वैदिक युग का काट-चित्र'),
  kicker: b('Sapta Sindhu to the Ganga plain · about 1500–600 BCE (approximate, debated)', 'सप्त सिंधु से गंगा मैदान · लगभग 1500–600 ई.पू. (अनुमानित, विवादित)'),
  blurb: b('A 300-metre slice from the river and cattle pasture, through huts, a yajna altar, the sabha and samiti, to iron ploughs on the Ganga plain. Learn what the texts say, what the soil shows and what nobody knows.', 'नदी और चरागाह से, झोपड़ियों, यज्ञ-वेदी, सभा और समिति से होकर गंगा मैदान के लोहे के हलों तक 300 मीटर की झलक। जानें ग्रंथ क्या कहते हैं, मिट्टी क्या दिखाती है और क्या कोई नहीं जानता।'),
  note: b('Labelled reconstruction from texts plus a few sites. Dashed ink is imagined; people are imagined; dates and the identity of the Vedic people in the ground are debated.', 'ग्रंथों और कुछ स्थलों से बनी चिह्नित पुनर्रचना। बिंदीदार रेखा कल्पित है; लोग कल्पित हैं; तिथियाँ और भूमि में वैदिक लोगों की पहचान विवादित हैं।'),
  provenance: 'reconstruction', syllabus: ['T05.C1', 'T05.C2', 'T05.O1', 'T05.O4'], world: { w: 300, h: 60 },
  layers: [{ id: 'structures', on: true }, { id: 'props', on: true }, { id: 'recon', on: true, toggle: true, label: b('Imagined parts', 'कल्पित भाग') },
    { id: 'tombs', on: true, toggle: true, label: b('Pottery below ground', 'भूमि के नीचे मृद्भांड') }, { id: 'crops', on: true }, { id: 'plough', on: true }, { id: 'fires', on: false }, { id: 'offer', on: false }],
  svg: vedicSvg, pins, people, actions, tour: pins.map((p) => p.id),
};
