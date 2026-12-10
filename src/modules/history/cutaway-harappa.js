// T04 Living Cutaways, scene 01: a composite Mature-Harappan city in section A–A (1 unit = 1 m).
// Provenance: LABELLED RECONSTRUCTION. Features are drawn from Mohenjo-daro, Harappa, Chanhudaro, Kalibangan and Dholavira and
// compressed into one 320 m slice; solid ink = what excavation recovered, dashed ink = what is reconstructed. All named people are imagined.
import { DEFS, BG, INK, R, BR, P, L, C, E, G, RECON, FLAME, OX, CART, POT, spreadPins } from './cutaway-art.js';

const b = (en, hi) => ({ en, hi });
const SRC = {
  ncert: { url: 'https://ncert.nic.in/textbook/pdf/lehs101.pdf', label: b('NCERT: Bricks, Beads and Bones', 'NCERT: ईंटें, मनके और अस्थियाँ') },
  unesco: { url: 'https://whc.unesco.org/en/list/138/', label: b('UNESCO: Archaeological Ruins at Moenjodaro', 'यूनेस्को: मोहनजोदड़ो के पुरातात्विक अवशेष') },
  bath: { url: 'https://www.harappa.com/slide/great-bath-mohenjo-daro-0', label: b('Harappa.com: the Great Bath', 'Harappa.com: विशाल स्नानागार') },
  granary: { url: 'https://www.harappa.com/category/slide-subject/granary', label: b('Harappa.com: the so-called granary', 'Harappa.com: तथाकथित अन्नागार') },
  dholavira: { url: 'https://whc.unesco.org/en/list/1645/', label: b('UNESCO: Dholavira, a Harappan city', 'यूनेस्को: धोलावीरा, एक हड़प्पा नगर') },
};
export const HSRC = SRC;
const GY = 40; // street level (m)

function house(x, w, o = {}) {
  const wt = 0.8, rw = 5, part = 0.5, cx0 = x + wt + rw + part, cx1 = x + w - wt - rw - part;
  const surv = [], rec = [], svc = [], props = [];
  // footings and floors survive
  surv.push(BR(x, GY, w, 1.3, 'url(#cutBrick)'), R(x + wt, GY, w - 2 * wt, 0.25, '#b98a55', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`));
  // outer walls: base survives, upper is reconstruction
  for (const wx of [x, x + w - wt]) { surv.push(BR(wx, 38.2, wt, 1.8)); rec.push(BR(wx, 34, wt, 4.2, 'url(#cutMud)', RECON)); }
  // partitions: threshold survives, lintel and upper wall reconstructed (the section passes through the doorway)
  for (const px of [x + wt + rw, x + w - wt - rw - part]) { surv.push(BR(px, 39.75, part, 0.25)); rec.push(BR(px, 34, part, 3.9, 'url(#cutMud)', RECON)); }
  // rooms (cream interior), upper floor over left room, roof slabs and parapet
  rec.unshift(R(x + wt, 34.5, rw, 5.5, '#f1e0b8'), R(cx1 + part, 34.5, rw, 5.5, '#f1e0b8'), R(cx0, 34.5, cx1 - cx0, 5.5, '#ead6a6', 'opacity=".55"'));
  rec.push(R(x + wt, 36.9, rw, 0.45, '#8b5a2b', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke" ${RECON}`));
  rec.push(R(x - 0.2, 33.6, rw + wt + 0.4 + part, 0.5, '#8b5a2b', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke" ${RECON}`), R(cx1 + part - 0.2, 33.6, rw + wt + 0.6, 0.5, '#8b5a2b', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke" ${RECON}`));
  rec.push(P([[x + w - wt - rw, GY], [x + w - wt - 0.4, 37.2], [x + w - wt - 0.4, GY]], 'url(#cutBrick)', RECON)); // stair to the roof
  // bathing platform + house drain through the street wall (services)
  surv.push(P([[x + wt, GY], [x + wt + 2.6, GY], [x + wt + 2.6, 39.55], [x + wt, 39.75]], '#a86a45'));
  svc.push(R(x - 1.5, 39.45, 1.5 + wt, 0.35, '#7fb7d6', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`), BR(x + wt + 0.2, GY + 0.1, 1.2, 1.6, '#7a3b20'));
  if (o.well) {
    const wx = cx0 + (cx1 - cx0) / 2 - 0.5;
    svc.push(BR(wx - 0.3, 39.3, 0.3, 0.7), BR(wx + 1, 39.3, 0.3, 0.7), R(wx, GY, 1, 8.6, '#3f3a35', ''), BR(wx - 0.3, GY, 0.3, 9.4), BR(wx + 1, GY, 0.3, 9.4), R(wx, 48, 1, 1.6, 'url(#cutWater)', ''), R(wx - 0.3, GY + 9.4, 1.6, 0.3, '#7a3b20', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`));
  }
  // courtyard hearth/oven
  if (o.oven) props.push(E(cx0 + 0.9, 39.4, 0.85, 0.85, '#c98a55'), R(cx0 + 0.6, 39.1, 0.6, 0.3, '#2b1f18', ''), POT(cx0 + 4.4, GY, 1.2), POT(cx0 + 5.0, GY, 0.9, '#9c4a2a'));
  if (o.store) props.push(POT(x + wt + 3.9, GY, 1.5), POT(x + wt + 3.1, GY, 1.2, '#a24d2b'), POT(x + wt + 4.5, GY, 1));
  return { surv: surv.join(''), rec: rec.join(''), svc: svc.join(''), props: props.join('') + (o.extra || '') };
}

function citySvg() {
  const surv = [], rec = [], svc = [], props = [];
  // ---- sky, sun, ground and strata
  let s = DEFS + BG(320, 70) + R(0, 0, 320, 70, 'url(#cutSky)') + C(288, 8, 3.4, '#f4bf46', 'stroke="none" opacity=".9"');
  s += R(0, GY, 320, 30, 'url(#cutDeep)', '') + R(0, GY, 320, 0.4, '#c9a56b', '');
  for (const [y, c] of [[43.5, '#cbb07a'], [47, '#b9985f'], [53, '#a6864f'], [60, '#8d7447']]) s += `<path d="M0 ${y}q30 -1.4 60 0t60 0t60 0t60 0t60 0t20 0V${y + 8}H0z" fill="${c}" opacity=".55"/>`;
  s += L('M0 48H320', '#2f78a8', 'stroke-dasharray="5 4" opacity=".9"') + L('M0 40H320', INK);
  // ---- river (west) and its flood plain
  s += P([[0, GY], [5, 44.5], [32, 44.5], [38, GY]], 'url(#cutWater)', '') + R(0, 39.2, 38, 0.8, 'url(#cutWater)', 'opacity=".9"');
  // ---- citadel mound (raised sector): successive mud-brick platforms, fired-brick facing
  s += P([[44, GY], [48, 30], [148, 30], [152, GY]], 'url(#cutMud)');
  for (const y of [33, 36, 38.3]) s += L(`M${44 + (GY - y) * 0.4} ${y}H${152 - (GY - y) * 0.4}`, '#7a5a30', 'stroke-dasharray="6 3"');
  s += P([[44, GY], [48, 30], [49.5, 30], [46, GY]], 'url(#cutBrick)') + P([[152, GY], [148, 30], [146.5, 30], [150, GY]], 'url(#cutBrick)');
  // corner tower + wall top (recon)
  surv.push(BR(46.5, 26, 5.5, 4, 'url(#cutBrick)'));
  rec.push(BR(46.5, 22.5, 5.5, 3.5, 'url(#cutMud)', RECON), BR(46, 22, 6.5, 0.7, '#8b5a2b', RECON));
  // ---- Great Bath: 12 m x 2.4 m tank in section, bitumen lining, steps, outlet drain
  const bx = 66;
  surv.push(R(bx, 30, 12, 2.4, '#a8683f', ''));
  surv.push(BR(bx - 1.2, 30, 1.2, 4.6), BR(bx + 12, 30, 1.2, 4.6), BR(bx - 1.2, 32.4, 14.4, 2.2), L(`M${bx} 30V32.4H${bx + 12}V30`, '#111', 'stroke-width="2.2"'));
  surv.push(P([[bx, 30], [bx + 3.2, 32.4], [bx, 32.4]], '#b5603a'), L(`M${bx + 0.8} 30.6l2.4 1.8`, INK));
  svc.push(R(bx + 12.2, 32.2, 8, 0.55, '#7fb7d6', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`), R(bx + 12.2, 31.6, 8, 0.6, '#3f3a35', ''), BR(bx + 12.2, 32.75, 8, 0.4));
  rec.push(R(bx + 0.1, 30.55, 11.8, 1.85, '#7fb9d8', 'opacity=".0" data-fill="water"'));
  for (let i = 0; i < 4; i++) { rec.push(BR(bx - 5.4 + i * 1.5, 26, 0.9, 4, 'url(#cutBrick)', RECON)); rec.push(BR(bx + 13.7 + i * 1.5, 26, 0.9, 4, 'url(#cutBrick)', RECON)); }
  rec.push(BR(bx - 6, 24.9, 9.2, 1.1, '#8b5a2b', RECON), BR(bx + 13.2, 24.9, 9.2, 1.1, '#8b5a2b', RECON));
  // well beside the bath (documented) and a changing room
  svc.push(BR(bx - 10, 29.2, 0.3, 0.8), BR(bx - 8.7, 29.2, 0.3, 0.8), R(bx - 9.7, 30, 1, 8.5, '#3f3a35', ''));
  // ---- "granary" platform (disputed): brick blocks separated by air channels; timber superstructure is imagined
  for (let i = 0; i < 5; i++) surv.push(BR(97 + i * 5.2, 26.6, 4, 3.4, 'url(#cutBrick)'));
  rec.push(BR(97, 21.4, 25.2, 5.2, 'url(#cutMud)', RECON), BR(96, 20.6, 27.2, 0.9, '#8b5a2b', RECON));
  // ---- pillared hall: brick pillar bases survive; timber pillars and roof are imagined
  for (let i = 0; i < 5; i++) { surv.push(BR(128 + i * 4.2, 29.3, 1.6, 0.7, 'url(#cutBrick)')); rec.push(R(128.3 + i * 4.2, 24.5, 1, 4.8, '#8b5a2b', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke" ${RECON}`)); }
  rec.push(BR(127, 23.6, 18.6, 0.9, '#8b5a2b', RECON));
  // ---- First Street (cart road) with a covered drain on each edge (services)
  for (const dx of [153.2, 162.4]) svc.push(R(dx, 39.1, 1.1, 0.9, '#7fb7d6', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`), BR(dx - 0.15, 38.9, 1.4, 0.2, '#9a9288'));
  svc.push(R(153.2, 39.5, 10.3, 0.3, '#7fb7d6', ''));
  // ---- lower-town houses
  const H = [
    house(164, 18, { well: true, oven: true, store: true }),
    house(182, 18, { oven: false, extra: workshopBeads(182) }),
    house(203, 18, { extra: potterWheel(203) }),
    house(221, 18, { extra: bronzeBench(221) }),
    house(256, 22, { oven: true, store: true, well: true }),
  ];
  H.forEach((q) => { surv.push(q.surv); rec.push(q.rec); svc.push(q.svc); props.push(q.props); });
  // lane drains with inspection sumps
  for (const lx of [201.5, 240.5]) svc.push(R(lx - 0.55, 39.1, 1.1, 0.9, '#7fb7d6', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`), BR(lx - 0.7, 38.9, 1.4, 0.2, '#9a9288'), BR(lx - 0.8, 40.6, 1.6, 1.5, '#7a3b20'));
  // market stalls (recon awnings), weights and seals on the counter
  rec.push(P([[243, 35.4], [255.5, 35.4], [257, 36.7], [241.8, 36.7]], '#d89a4a', RECON), R(243.2, 36.7, 0.3, 3.3, '#8b5a2b', ''), R(255, 36.7, 0.3, 3.3, '#8b5a2b', ''));
  props.push(BR(243.8, 38.4, 10.4, 1.6, 'url(#cutMud)'), ...[0, 1, 2, 3, 4].map((i) => R(245 + i * 0.7, 38.05, 0.3 + i * 0.07, 0.35, '#8d8a85', `stroke="${INK}" stroke-width=".8" vector-effect="non-scaling-stroke"`)), L('M250 37.2h2.6M251.3 37.2V38', INK, 'stroke-width="1.4"'), R(252.8, 37.9, 1, 0.5, '#e8d9a8', `stroke="${INK}" stroke-width=".8" vector-effect="non-scaling-stroke"`));
  // outskirts: brick stacks, updraught kiln with smoke (recon), road to the fields
  props.push(BR(292, 38.2, 4.2, 1.8, 'url(#cutBrick)'), BR(292.4, 36.6, 3.4, 1.6, 'url(#cutBrick)'), BR(298, 37, 5, 3, 'url(#cutBrick)'), R(299, 38.3, 3, 1.7, '#2b1f18', ''), FLAME(300.5, 40, 0.9), P([[298, 37], [303, 37], [302, 35.4], [299, 35.4]], '#b5603a', RECON), ...[0, 1, 2].map((i) => POT(306 + i * 1.5, GY, 1.2, '#b9552f')));
  svc.push(`<path d="M300.5 35q-1.5 -3 .5 -6t-.5 -6" stroke="#8a8780" stroke-width="1.6" fill="none" opacity=".5" vector-effect="non-scaling-stroke"/>`);
  // layers that actions switch on
  s += G('siltbank', R(0, 39.4, 38, 0.6, '#c9b17a', '')) ;
  s += `<g data-layer="structures">${surv.join('')}</g>${G('props', props.join(''))}${G('services', svc.join(''))}${G('recon', rec.join(''))}`;
  s += G('bathwater', R(bx + 0.1, 30.55, 11.8, 1.85, 'url(#cutWater)', 'opacity=".85"') , 'style="opacity:0;visibility:hidden"');
  s += G('bathflow', `<path d="M${bx + 12.4} 32.5H${bx + 20}" stroke="#1f6fb2" stroke-width="3" fill="none" stroke-dasharray="2 1.6" vector-effect="non-scaling-stroke"/>`, 'style="opacity:0;visibility:hidden"');
  s += G('drainflow', `<path d="M153.7 39.5H201M163 39.5H240" stroke="#1f6fb2" stroke-width="3" fill="none" stroke-dasharray="2 1.6" vector-effect="non-scaling-stroke"/>`, 'style="opacity:0;visibility:hidden"');
  s += G('bead1', C(190.2, 39.6, 0.22, '#9a6a3a', '') + C(190.8, 39.6, 0.22, '#9a6a3a', ''), 'style="opacity:0;visibility:hidden"');
  s += G('bead2', FLAME(192.7, 40, 1.2) + C(192.7, 39.45, 0.24, '#c4421f', ''), 'style="opacity:0;visibility:hidden"');
  s += G('bead3', C(194.5, 39.3, 0.24, '#d4562a', '') + C(195.1, 39.3, 0.24, '#d4562a', '') + C(195.7, 39.3, 0.24, '#d4562a', '') + L('M194.3 38.9q.8 -.6 1.9 0', '#d4562a', 'stroke-width="2"'), 'style="opacity:0;visibility:hidden"');
  s += G('silt', `<path d="M153 39.7q4 -.9 9 0M200 39.7q2 -.8 4 0M239 39.7q2 -.8 4 0M278 39.7q6 -.9 12 0" stroke="#bfa56e" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/>`, 'style="opacity:0;visibility:hidden"');
  s += G('flood', `<rect x="0" y="36.6" width="320" height="3.4" fill="url(#cutWater)" opacity=".62"/><path d="M0 36.6q10 -1 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" stroke="#1f6fb2" stroke-width="1.2" fill="none" vector-effect="non-scaling-stroke"/>`, 'style="opacity:0;visibility:hidden"');
  s += G('cart', CART(298, GY, -1, `${POT(296.8, 38.65, 1.2)}${POT(298.1, 38.65, 1.1, '#a24d2b')}`) + OX(293.2, GY, -1));
  s += G('boat', `<path d="M8 40.6q10 2 22 0l-2.6 -1.6H10.6z" fill="#8b5a2b" stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M19.5 39V31.8" stroke="${INK}" stroke-width=".25"/><path d="M19.7 32.2l5 4.4h-5z" fill="#efe4c8" stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"/>`);
  return s;
}

function workshopBeads(x) {
  // bench, drill, kiln and trays of carnelian beads (Chanhudaro / Lothal type workshop)
  const k = x + 9.6;
  return BR(x + 5.2, 38.9, 3.4, 1.1, 'url(#cutMud)') + L(`M${x + 6} 38.9l1.2 -1.6M${x + 7.6} 38.9l-.4 -1.5`, INK, 'stroke-width="1.6"') + BR(k, 38.7, 2.2, 1.3, 'url(#cutBrick)') + R(k + .5, 39.2, 1.2, .8, '#2b1f18', '') + FLAME(k + 1.1, 40, .7)
    + [0, 1, 2, 3, 4].map((i) => C(x + 5.6 + i * 0.5, 38.7, 0.17, '#d4562a', 'stroke-width=".6"')).join('') + POT(x + 4.6, 40, 1.1, '#8c6a3d');
}
function potterWheel(x) {
  const w = x + 9;
  return E(w, 39.6, 1.1, 0.28, '#a8743c') + R(w - 0.12, 39.6, 0.24, 0.4, '#8b5a2b', '') + POT(w, 39.35, 1, '#c46a43') + POT(w + 2.5, GY, 1.3) + POT(w + 3.6, GY, 1.1, '#a24d2b') + POT(w - 2.8, GY, 1.2, '#9c4a2a') + E(w - 3.6, 39.78, 0.7, 0.2, '#b98a55');
}
function bronzeBench(x) {
  const f = x + 9.4;
  return BR(f, 38.9, 2.2, 1.1, 'url(#cutBrick)') + FLAME(f + 1.1, 38.9, 0.75) + R(f + .6, 38.5, 1, .3, '#c46a1f', '') + R(x + 4.2, 39.2, 2.4, .8, '#7a5a30', `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`) + R(x + 4.6, 38.95, .5, .25, '#b87333', '') + R(x + 5.4, 38.95, .8, .25, '#b87333', '') + C(x + 7.4, 39.7, .3, '#b87333', 'stroke-width=".6"');
}

const pins = [
  { id: 'region', n: 1, x: 12, y: 38, zoom: 60, tag: 'evidence', lo: 'T04.C7', title: b('The Indus plain: a civilisation on rivers', 'सिंधु का मैदान: नदियों पर बसी सभ्यता'),
    body: b('Sites of the Mature Harappan phase (about 2600–1900 BCE) lie along the Indus and the now-seasonal Ghaggar-Hakra channels and across Gujarat, Rajasthan, Haryana and Punjab. Well over a thousand settlements are known, from big cities to small farming villages. Cities such as Mohenjo-daro and Harappa (both now in Pakistan) and Rakhigarhi, Dholavira, Kalibangan and Lothal (in India) share bricks, weights and seals even though they are hundreds of kilometres apart.',
      'परिपक्व हड़प्पा चरण (लगभग 2600–1900 ई.पू.) के स्थल सिंधु तथा अब मौसमी घग्गर-हकरा धाराओं के किनारे और गुजरात, राजस्थान, हरियाणा व पंजाब में मिलते हैं। एक हज़ार से भी अधिक बस्तियाँ ज्ञात हैं—बड़े नगरों से लेकर छोटे कृषि-गाँवों तक। मोहनजोदड़ो और हड़प्पा (अब पाकिस्तान में) तथा राखीगढ़ी, धोलावीरा, कालीबंगन और लोथल (भारत में) सैकड़ों किलोमीटर दूर होकर भी एक-सी ईंटें, बाट और मुहरें साझा करते हैं।'),
    fact: b('Mature phase: about 4,600–3,900 years ago · >1,000 sites', 'परिपक्व चरण: लगभग 4,600–3,900 वर्ष पहले · 1,000 से अधिक स्थल'), src: [SRC.ncert, SRC.unesco] },
  { id: 'river', n: 2, x: 22, y: 38.6, zoom: 36, tag: 'inference', lo: 'T04.O5', title: b('The river road', 'नदी-मार्ग'),
    body: b('Clay models and seal pictures show flat-bottomed plank boats with a mast and a mat sail. Because bullock carts and boats both appear in the evidence, historians infer that bulky goods such as grain, stone and timber could travel by river as well as by road. The boat here is drawn from those models; no complete Harappan river boat has survived.',
      'मिट्टी के नमूनों और मुहर-चित्रों में मस्तूल और चटाई-पाल वाली चपटे तले की तख़्तों की नावें दिखती हैं। बैलगाड़ी और नाव दोनों के प्रमाण मिलने से इतिहासकार अनुमान लगाते हैं कि अनाज, पत्थर और लकड़ी जैसा भारी सामान नदी और सड़क दोनों से जाता था। यहाँ की नाव उन्हीं नमूनों से बनी है; कोई पूरी हड़प्पा नदी-नाव बची नहीं है।'),
    fact: b('Evidence: models and seal pictures · Inference: river trade', 'प्रमाण: नमूने और मुहर-चित्र · निष्कर्ष: नदी-व्यापार'), src: [SRC.ncert] },
  { id: 'mound', n: 3, x: 56, y: 33.5, zoom: 80, tag: 'inference', lo: 'T04.O4', title: b('Citadel and lower town', 'दुर्ग और निचला नगर'),
    body: b('At Mohenjo-daro and Harappa the settlement has two parts: a smaller, higher sector to the west and a larger lower town to the east. The high sector stands on a platform of mud brick faced with baked brick. Raising it took a great deal of organised labour. A flood-proof refuge, a protected centre for public buildings, and a statement of power are all suggested reasons; the evidence does not settle which.',
      'मोहनजोदड़ो और हड़प्पा में बस्ती के दो भाग मिलते हैं: पश्चिम में छोटा और ऊँचा भाग तथा पूर्व में बड़ा निचला नगर। ऊँचा भाग कच्ची ईंट के चबूतरे पर है, जिस पर पकी ईंट की परत है। इसे ऊँचा उठाने में संगठित श्रम लगा। बाढ़ से सुरक्षा, सार्वजनिक भवनों का सुरक्षित केंद्र और सत्ता का प्रदर्शन—ये सब सुझाए गए कारण हैं; प्रमाण यह तय नहीं करते कि कौन-सा सही है।'),
    fact: b('Evidence: platform and walls · Inference: purpose', 'प्रमाण: चबूतरा और दीवारें · निष्कर्ष: उद्देश्य'), src: [SRC.ncert, SRC.unesco] },
  { id: 'strata', n: 4, x: 120, y: 36.8, zoom: 40, tag: 'inference', lo: 'T04.O4', title: b('Layers of rebuilding', 'पुनर्निर्माण की परतें'),
    body: b('Cut a mound and you see bands: floors and walls built, buried, and built on again. Mohenjo-daro was rebuilt on its own ruins many times, and layers of river silt show that floods reached the site. Archaeologists read the lowest layer as the earliest. This is how urban change “through time” becomes visible in the ground.',
      'किसी टीले को काटें तो पट्टियाँ दिखती हैं: फ़र्श और दीवारें बनीं, दब गईं और उन पर फिर निर्माण हुआ। मोहनजोदड़ो अपने ही खंडहरों पर कई बार बना, और नदी की गाद की परतें दिखाती हैं कि बाढ़ यहाँ तक पहुँची। पुरातत्वविद सबसे निचली परत को सबसे प्राचीन मानते हैं। इसी तरह समय के साथ नगर का बदलना मिट्टी में पढ़ा जाता है।'),
    fact: b('Lowest layer = earliest (stratigraphy)', 'सबसे निचली परत = सबसे प्राचीन (स्तर-विज्ञान)'), src: [SRC.unesco] },
  { id: 'bricks', n: 5, x: 295, y: 38, zoom: 26, tag: 'evidence', lo: 'T04.O4', title: b('Bricks in one proportion', 'एक ही अनुपात की ईंटें'),
    body: b('Baked and sun-dried bricks at sites far apart share the same proportion: thickness : width : length = 1 : 2 : 4. A single standard suggests common practice, shared knowledge, or some form of co-ordination. It does not by itself tell us who ran the brickyards. Kilns for firing bricks and pots were placed at the edge of the town, away from the houses.',
      'दूर-दूर के स्थलों की पकी और धूप में सुखाई ईंटों का अनुपात एक-सा है: मोटाई : चौड़ाई : लंबाई = 1 : 2 : 4। एक मानक का अर्थ साझा प्रथा, साझा ज्ञान या किसी प्रकार का समन्वय हो सकता है; इससे यह पता नहीं चलता कि ईंट-भट्ठे कौन चलाता था। ईंटें और बर्तन पकाने के भट्ठे नगर के किनारे, घरों से दूर बनाए जाते थे।'),
    fact: b('Brick ratio 1 : 2 : 4', 'ईंट का अनुपात 1 : 2 : 4'), src: [SRC.ncert] },
  { id: 'bath', n: 6, x: 72, y: 31.2, zoom: 32, tag: 'inference', lo: 'T04.O4', title: b('The Great Bath', 'विशाल स्नानागार'),
    body: b('Evidence: a brick tank about 12 m long, 7 m wide and 2.4 m deep (this section shows its length and depth), with steps at the ends, a lining of bitumen to hold water, and a large corbelled drain. Inference: because of its size, setting and fine construction, scholars suggest ritual or special bathing. Unknown: who used it, how often, and what rules applied.',
      'प्रमाण: लगभग 12 मी. लंबा, 7 मी. चौड़ा और 2.4 मी. गहरा ईंट का कुंड (यह काट उसकी लंबाई और गहराई दिखाती है), सिरों पर सीढ़ियाँ, पानी रोकने के लिए डामर की परत और बड़ी कोरबेल्ड नाली। निष्कर्ष: आकार, स्थान और उत्तम निर्माण के कारण विद्वान अनुष्ठानिक या विशेष स्नान का अनुमान लगाते हैं। अज्ञात: इसका उपयोग कौन, कितनी बार और किन नियमों से करता था।'),
    fact: b('≈12 m × 7 m × 2.4 m · lined with bitumen', '≈12 मी. × 7 मी. × 2.4 मी. · डामर की परत'), src: [SRC.ncert, SRC.bath] },
  { id: 'granary', n: 7, x: 110, y: 26.5, zoom: 50, tag: 'unknown', lo: 'T04.O4', title: b('The disputed “granary”', 'विवादित “अन्नागार”'),
    body: b('Evidence: a huge platform of brick blocks with narrow passages between them. Early excavators called it a granary and imagined a wooden storehouse on top. Today many scholars point out that no grain was found there and that the wooden upper floor is a guess; the building may have had another use. The dashed timber part of this drawing is that guess.',
      'प्रमाण: ईंटों के खंडों का विशाल चबूतरा, जिनके बीच संकरे गलियारे हैं। आरंभिक उत्खननकर्ताओं ने इसे अन्नागार कहा और ऊपर लकड़ी के भंडार की कल्पना की। आज अनेक विद्वान बताते हैं कि वहाँ अनाज नहीं मिला और लकड़ी की ऊपरी मंज़िल केवल अनुमान है; भवन का उपयोग कुछ और भी हो सकता है। इस चित्र का धराशायी रेखाओं वाला लकड़ी का भाग वही अनुमान है।'),
    fact: b('Name = a modern label, not proof of use', 'नाम = आधुनिक नामकरण, उपयोग का प्रमाण नहीं'), src: [SRC.granary, SRC.ncert] },
  { id: 'hall', n: 8, x: 137, y: 27, zoom: 40, tag: 'unknown', lo: 'T04.O4', title: b('A pillared hall and the question of rule', 'स्तंभों वाला सभागार और शासन का प्रश्न'),
    body: b('Evidence: at Mohenjo-daro, brick bases in regular rows once held pillars of a large hall. Some scholars suggest an assembly space. Unknown: no palace, royal tomb or clearly royal inscription has been identified, and the script is undeciphered. The popular name “priest-king” for a stone head is a modern guess. How the cities were governed remains an open question.',
      'प्रमाण: मोहनजोदड़ो में नियमित पंक्तियों में ईंट के आधार मिले हैं, जिन पर कभी एक बड़े सभागार के स्तंभ खड़े थे। कुछ विद्वान इसे सभा-स्थल मानते हैं। अज्ञात: न कोई महल, न राजकीय समाधि और न कोई स्पष्ट राजकीय अभिलेख मिला है; लिपि भी अपठित है। पत्थर के सिर के लिए प्रचलित नाम “पुरोहित-राजा” आधुनिक अनुमान है। नगरों का शासन कैसा था, यह खुला प्रश्न है।'),
    fact: b('No palace or royal tomb identified', 'कोई महल या राजकीय समाधि पहचानी नहीं गई'), src: [SRC.ncert] },
  { id: 'street', n: 9, x: 158, y: 38.4, zoom: 30, tag: 'inference', lo: 'T04.O4', title: b('Streets that meet at right angles', 'समकोण पर मिलती सड़कें'),
    body: b('In the lower town the main streets run roughly north–south and east–west and cross at right angles, dividing the town into blocks. The widest streets could take two bullock carts side by side; narrower lanes served the houses. Because drains run beneath the streets, archaeologists infer that streets and drains were planned together before the houses along them were built.',
      'निचले नगर में मुख्य सड़कें लगभग उत्तर–दक्षिण और पूर्व–पश्चिम चलती हैं और समकोण पर कटती हैं, जिससे नगर खंडों में बँट जाता है। सबसे चौड़ी सड़कों पर दो बैलगाड़ियाँ साथ-साथ निकल सकती थीं; संकरी गलियाँ घरों तक जाती थीं। सड़कों के नीचे नालियाँ होने से पुरातत्वविद अनुमान लगाते हैं कि सड़कें और नालियाँ घर बनने से पहले साथ योजना बनाकर बनीं।'),
    fact: b('Grid plan · drains beneath streets', 'ग्रिड-योजना · सड़कों के नीचे नालियाँ'), src: [SRC.ncert, SRC.unesco] },
  { id: 'drain', n: 10, x: 162.9, y: 39.5, zoom: 12, tag: 'evidence', lo: 'T04.O4', title: b('Covered drains and sumps', 'ढकी नालियाँ और हौज़'),
    body: b('Evidence: street drains of brick, roofed with bricks or stone slabs, with inspection holes and sumps where silt settled; many house drains join them through the wall. Inference: this shows a concern with carrying wastewater away and a system that needed regular cleaning. Unknown: how well it was maintained, or what it did for health.',
      'प्रमाण: ईंट की सड़क-नालियाँ, जो ईंटों या पत्थर की पटियों से ढकी हैं, निरीक्षण-छिद्र और हौज़ वाली हैं जहाँ गाद बैठती थी; अनेक घरों की नालियाँ दीवार से होकर इनमें मिलती हैं। निष्कर्ष: यह गंदे पानी की निकासी की चिंता और नियमित सफ़ाई वाली व्यवस्था दिखाता है। अज्ञात: रखरखाव कितना अच्छा था और स्वास्थ्य पर इसका क्या असर था।'),
    fact: b('Drain ≈ 1 m wide · covered · with sumps', 'नाली ≈ 1 मी. चौड़ी · ढकी · हौज़ सहित'), src: [SRC.ncert] },
  { id: 'house', n: 11, x: 166.8, y: 36.6, zoom: 26, tag: 'inference', lo: 'T04.O4', title: b('A courtyard house', 'आँगन वाला घर'),
    body: b('Evidence: many houses were built around a central courtyard, with rooms opening onto it, a bathing platform whose water ran to the street drain, a staircase, and doors and few or no windows toward the street. Inference: the stairs suggest an upper storey or roof use; the plan may have given privacy and cool air. Unknown: who lived in each room.',
      'प्रमाण: अनेक घर एक केंद्रीय आँगन के चारों ओर बने थे, कमरे आँगन में खुलते थे, स्नान-चबूतरे का पानी सड़क की नाली में जाता था, सीढ़ी थी, और सड़क की ओर दरवाज़े तो थे पर खिड़कियाँ कम या नहीं थीं। निष्कर्ष: सीढ़ियाँ ऊपरी मंज़िल या छत के उपयोग का संकेत देती हैं; यह बनावट निजता और ठंडक देती होगी। अज्ञात: किस कमरे में कौन रहता था।'),
    fact: b('Dashed lines = imagined upper storey', 'धराशायी रेखाएँ = कल्पित ऊपरी मंज़िल'), src: [SRC.ncert] },
  { id: 'well', n: 12, x: 173, y: 44, zoom: 16, tag: 'evidence', lo: 'T04.O4', title: b('Wells in the courtyard', 'आँगन के कुएँ'),
    body: b('Evidence: brick-lined wells, often in a house or beside a lane, reach down to the groundwater. Surveys at Mohenjo-daro have reported on the order of seven hundred wells; the exact number depends on how a “well” is counted. Inference: many households could draw water close to home, though access may not have been equal.',
      'प्रमाण: ईंट से अस्तरित कुएँ, प्रायः घर में या गली के किनारे, भूजल तक पहुँचते हैं। मोहनजोदड़ो के सर्वेक्षणों में लगभग सात सौ कुओं का उल्लेख हुआ है; सही संख्या इस पर निर्भर है कि “कुआँ” किसे गिनें। निष्कर्ष: बहुत से परिवार घर के पास ही पानी निकाल सकते थे, पर पहुँच सबकी समान रही हो यह निश्चित नहीं।'),
    fact: b('Reported ≈700 wells at Mohenjo-daro', 'मोहनजोदड़ो में लगभग 700 कुएँ बताए गए'), src: [SRC.ncert, SRC.unesco] },
  { id: 'beads', n: 13, x: 192, y: 38.8, zoom: 16, tag: 'evidence', lo: 'T04.O5', title: b('Bead workshop', 'मनका-कार्यशाला'),
    body: b('Evidence: workshops at Chanhudaro and Lothal held unfinished beads, drills, chips and small kilns. Carnelian from Gujarat was heated to turn it red, flaked, ground, drilled with hard stone drills and polished; beads of steatite, shell, faience, gold and copper were made too. Long carnelian beads of Harappan type have been found as far away as Ur in Mesopotamia.',
      'प्रमाण: चन्हूदड़ो और लोथल की कार्यशालाओं में अधूरे मनके, बरमे, पत्थर के टुकड़े और छोटे भट्ठे मिले। गुजरात का कार्नेलियन गर्म कर लाल किया जाता, तराशा, घिसा, कठोर पत्थर के बरमों से छेदा और चमकाया जाता था; सेलखड़ी, शंख, फ़ायन्स, सोने और ताँबे के मनके भी बने। हड़प्पा-प्रकार के लंबे कार्नेलियन मनके मेसोपोटामिया के उर तक मिले हैं।'),
    fact: b('Carnelian beads travelled to Ur', 'कार्नेलियन मनके उर तक पहुँचे'), src: [SRC.ncert] },
  { id: 'pottery', n: 14, x: 212, y: 38.6, zoom: 18, tag: 'evidence', lo: 'T04.O5', title: b('Potters and the wheel', 'कुम्हार और चाक'),
    body: b('Evidence: most Harappan pottery is wheel-made, plain or painted red with black designs, with special forms such as perforated jars. Potters fired it in kilns kept at the edge of the settlement. Because the same shapes appear over a huge area, pots are one of the clues archaeologists use to recognise Harappan sites.',
      'प्रमाण: अधिकांश हड़प्पा बर्तन चाक पर बने हैं—सादे या लाल रंग पर काले चित्रों वाले—और छेददार घड़ों जैसे विशेष रूप भी हैं। कुम्हार उन्हें बस्ती के किनारे के भट्ठों में पकाते थे। एक ही आकार विशाल क्षेत्र में मिलने से बर्तन हड़प्पा स्थलों को पहचानने का एक सुराग हैं।'),
    fact: b('Wheel-made · painted red and black ware', 'चाक पर बने · लाल-काले चित्रित बर्तन'), src: [SRC.ncert] },
  { id: 'bronze', n: 15, x: 231, y: 38.6, zoom: 18, tag: 'evidence', lo: 'T04.O5', title: b('Copper and bronze', 'ताँबा और काँसा'),
    body: b('Evidence: tools, vessels, ornaments and small figures of copper and bronze (copper with tin), made by casting and hammering. The bronze “dancing girl” of Mohenjo-daro is only about 10 cm tall. The metal came from outside the cities: copper from the Aravalli region (such as Khetri in Rajasthan) and from Oman, tin and other stone from further north-west. The source of all the tin is not certain.',
      'प्रमाण: ताँबे और काँसे (ताँबा + रांगा) के औज़ार, बर्तन, गहने और छोटी मूर्तियाँ, जो ढालकर और पीटकर बनीं। मोहनजोदड़ो की काँसे की “नर्तकी” केवल लगभग 10 सेमी ऊँची है। धातु नगरों के बाहर से आती थी: ताँबा अरावली क्षेत्र (जैसे राजस्थान का खेतड़ी) और ओमान से, रांगा तथा अन्य पत्थर और उत्तर-पश्चिम से। सारा रांगा कहाँ से आता था, यह निश्चित नहीं।'),
    fact: b('Bronze = copper + tin · metal was imported', 'काँसा = ताँबा + रांगा · धातु बाहर से आती थी'), src: [SRC.ncert] },
  { id: 'trade', n: 16, x: 250, y: 38.2, zoom: 18, tag: 'unknown', lo: 'T04.O5', title: b('Seals, weights and the unread script', 'मुहरें, बाट और अपठित लिपि'),
    body: b('Evidence: square stone seals carry an animal (such as a bull) and a line of signs; clay sealings pressed on goods show they were marked, perhaps to identify owners or senders. Cube weights follow a regular ratio, so goods could be weighed alike in different towns. Unknown: nobody has deciphered the script, so we cannot read what the seals say.',
      'प्रमाण: वर्गाकार पत्थर की मुहरों पर एक पशु (जैसे बैल) और चिह्नों की पंक्ति है; माल पर दबी मिट्टी की छाप दिखाती है कि माल पर निशान लगाए जाते थे, संभवतः स्वामी या भेजने वाले की पहचान के लिए। घनाकार बाट नियमित अनुपात में हैं, इसलिए अलग-अलग नगरों में माल एक-सा तौला जा सकता था। अज्ञात: लिपि अब तक पढ़ी नहीं गई, इसलिए मुहरों का लेख हम नहीं जानते।'),
    fact: b('Script undeciphered · weights in regular ratio', 'लिपि अपठित · बाट नियमित अनुपात में'), src: [SRC.ncert] },
  { id: 'cart', n: 17, x: 297, y: 38.5, zoom: 22, tag: 'evidence', lo: 'T04.O5', title: b('Bullock carts', 'बैलगाड़ियाँ'),
    body: b('Evidence: toy carts of clay and a small bronze cart with solid wheels have been found, and cart tracks and pictures of oxen are common. Inference: carts carried grain, bricks, pots and craft goods between fields, kilns and markets, and linked towns by road. The cart here follows the toy models.',
      'प्रमाण: मिट्टी की खिलौना-गाड़ियाँ और ठोस पहियों वाली छोटी काँसे की गाड़ी मिली हैं; बैलों के चित्र आम हैं। निष्कर्ष: गाड़ियाँ अनाज, ईंट, बर्तन और शिल्प-वस्तुएँ खेतों, भट्ठों और बाज़ारों के बीच ले जाती थीं और नगरों को सड़क से जोड़ती थीं। यहाँ की गाड़ी खिलौना-नमूनों पर आधारित है।'),
    fact: b('Solid-wheeled carts · oxen', 'ठोस पहिये वाली गाड़ियाँ · बैल'), src: [SRC.ncert] },
  { id: 'dholavira', n: 18, x: 304, y: 37.4, zoom: 30, tag: 'evidence', lo: 'T04.C7', title: b('Not every city looked alike', 'हर नगर एक-सा नहीं था'),
    body: b('This composite is not any single city. Dholavira (Gujarat) was divided into three parts and held large stone-lined reservoirs and channels to store scarce rainwater; Kalibangan and Lothal had their own layouts; Harappa and Mohenjo-daro had a citadel and lower town. The common thread is planning, not a copy of one plan. Dholavira is a UNESCO World Heritage Site.',
      'यह संयुक्त चित्र किसी एक नगर का नहीं है। धोलावीरा (गुजरात) तीन भागों में बँटा था और दुर्लभ वर्षा-जल को रोकने के लिए पत्थर से बने बड़े जलाशयों और नालियों वाला था; कालीबंगन और लोथल की अपनी बनावट थी; हड़प्पा और मोहनजोदड़ो में दुर्ग और निचला नगर था। साझा बात योजना है, एक ही नक़्शे की नक़ल नहीं। धोलावीरा यूनेस्को विश्व धरोहर स्थल है।'),
    fact: b('Dholavira: 3 parts + water reservoirs', 'धोलावीरा: 3 भाग + जलाशय'), src: [SRC.dholavira] },
];

spreadPins(pins, 320);
const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
const people = [
  { id: 'carrier', name: b('Water-carrier (imagined)', 'जल-वाहक (काल्पनिक)'), role: b('A child fetching water for a courtyard house', 'आँगन वाले घर के लिए पानी भरता बच्चा'), color: '#2f78a8', speed: 6,
    stops: [
      stop(171.4, GY, 'Dawn', 'भोर', 'The courtyard well gives water at about the depth of the groundwater. A jar of clay holds it. This is imagined: we know the wells and jars, not who drew from them.', 'आँगन का कुआँ भूजल की गहराई से पानी देता है; मिट्टी का घड़ा उसे भरता है। यह कल्पना है: कुएँ और घड़े मिले हैं, पर उनसे पानी कौन भरता था, यह नहीं पता।', 'T04.O4'),
      stop(166, 39.6, 'Morning', 'प्रातः', 'The water is poured over the bathing platform. It runs through a hole in the wall into the street drain and then out of the town.', 'पानी स्नान-चबूतरे पर बहता है, दीवार के छेद से सड़क की नाली में और फिर नगर के बाहर चला जाता है।', 'T04.O4'),
      stop(178, GY, 'Midday', 'दोपहर', 'Jars of grain and water stand near the oven. Kitchens and storage jars are found in many courtyards.', 'चूल्हे के पास अनाज और पानी के घड़े रखे हैं। अनेक आँगनों में रसोई और भंडारण-घड़े मिलते हैं।', 'T04.O6'),
    ] },
  { id: 'beadmaker', name: b('Bead-maker (imagined)', 'मनका-कारीगर (काल्पनिक)'), role: b('A craftsperson in a carnelian workshop', 'कार्नेलियन कार्यशाला का शिल्पकार'), color: '#c4421f', speed: 5,
    stops: [
      stop(190.2, GY, 'Early', 'सुबह', 'Raw carnelian nodules from Gujarat arrive by cart. Workshops at Chanhudaro and Lothal show piles of such raw stone.', 'गुजरात से कार्नेलियन की कच्ची गाँठें गाड़ी से आती हैं। चन्हूदड़ो और लोथल की कार्यशालाओं में ऐसे कच्चे पत्थर के ढेर मिले हैं।', 'T04.O5'),
      stop(194.8, GY, 'Mid-morning', 'पूर्वाह्न', 'The stone is heated in a small kiln to turn it red, then chipped to shape.', 'पत्थर को छोटे भट्ठे में गर्म कर लाल किया जाता है, फिर तराशकर आकार दिया जाता है।', 'T04.O5'),
      stop(196.4, GY, 'Afternoon', 'अपराह्न', 'A hard stone drill makes the hole; the bead is ground and polished. Finished beads go to the market.', 'कठोर पत्थर के बरमे से छेद बनता है; मनके को घिसकर चमकाया जाता है। तैयार मनके बाज़ार जाते हैं।', 'T04.O5'),
      stop(249, GY, 'Evening', 'शाम', 'At the stall a merchant weighs the beads against a cube weight and takes the order for the next boat.', 'दुकान पर व्यापारी मनकों को घन-बाट से तौलता है और अगली नाव के लिए माल लेता है।', 'T04.O5'),
    ] },
  { id: 'merchant', name: b('Merchant (imagined)', 'व्यापारी (काल्पनिक)'), role: b('A trader who weighs, stamps and ships', 'माल तौलने, छापने और भेजने वाला व्यापारी'), color: '#7b3fa0', speed: 7,
    stops: [
      stop(250, GY, 'Market morning', 'बाज़ार की सुबह', 'Cube weights in a fixed ratio let strangers agree on a price. Weights of this type have been found at many sites.', 'निश्चित अनुपात वाले घन-बाट अजनबियों को भी दाम पर सहमत होने देते हैं। ऐसे बाट अनेक स्थलों पर मिले हैं।', 'T04.O5'),
      stop(262, GY, 'Noon', 'दोपहर', 'A seal is pressed into wet clay on a bundle of goods. Clay sealings like this survive; what the signs say is unknown.', 'गीली मिट्टी पर मुहर दबाकर माल की गठरी पर छाप लगती है। ऐसी छापें बची हैं; चिह्नों का अर्थ अज्ञात है।', 'T04.O5'),
      stop(285, GY, 'Afternoon', 'अपराह्न', 'The bundles are loaded onto a bullock cart for the river and the sea-port.', 'गठरियाँ बैलगाड़ी पर लादकर नदी और समुद्री बंदरगाह के लिए भेजी जाती हैं।', 'T04.O5'),
      stop(28, 39.4, 'Days later', 'कुछ दिन बाद', 'At the river bank the goods are put on a boat. Next stop: the dockyard town of Lothal (scene 02).', 'नदी-तट पर माल नाव में चढ़ता है। अगला पड़ाव: बंदरगाह-नगर लोथल (दृश्य 02)।', 'T04.C7'),
    ] },
  { id: 'mason', name: b('Brick-layer (imagined)', 'राजमिस्त्री (काल्पनिक)'), role: b('A builder working with standard bricks', 'मानक ईंटों से काम करने वाला कारीगर'), color: '#b5603a', speed: 6,
    stops: [
      stop(293, GY, 'Brickyard', 'ईंट-भट्ठा', 'Bricks are moulded in the same 1 : 2 : 4 proportion and fired at the edge of the town.', 'ईंटें एक ही 1 : 2 : 4 अनुपात में ढाली जाती हैं और नगर के किनारे पकाई जाती हैं।', 'T04.O4'),
      stop(162, GY, 'Street', 'सड़क', 'He lays and repairs the slabs over the drain, which must be opened and cleaned from time to time.', 'वह नाली पर पटियाँ बिछाता और ठीक करता है; नाली को समय-समय पर खोलकर साफ़ करना पड़ता था।', 'T04.O4'),
      stop(88, 30, 'On the mound', 'टीले पर', 'On the high platform he builds up another course. Raising such platforms took many people working together.', 'ऊँचे चबूतरे पर वह एक और परत जोड़ता है। ऐसे चबूतरे बनाने में बहुत-से लोगों को मिलकर काम करना पड़ा।', 'T04.O4'),
    ] },
  { id: 'bather', name: b('Bather (imagined)', 'स्नानार्थी (काल्पनिक)'), role: b('A visitor to the Great Bath', 'विशाल स्नानागार का आगंतुक'), color: '#2e8b57', speed: 5,
    stops: [
      stop(60, 30, 'Arrival', 'आगमन', 'He reaches the courtyard of the Great Bath. We do not know who was allowed to enter.', 'वह विशाल स्नानागार के आँगन में पहुँचता है। हमें नहीं पता कि प्रवेश की अनुमति किसे थी।', 'T04.O4'),
      stop(67.2, 30.9, 'At the steps', 'सीढ़ियों पर', 'Steps lead down into the tank. Its bitumen lining kept the water in.', 'सीढ़ियाँ कुंड में उतरती हैं। डामर की परत पानी को रोके रखती थी।', 'T04.O4'),
      stop(82, 30, 'After', 'बाद में', 'Water leaves by the corbelled drain. Whether the bath was for rituals, status or comfort is an inference, not a certainty.', 'पानी कोरबेल्ड नाली से निकलता है। यह स्नानागार अनुष्ठान, प्रतिष्ठा या आराम के लिए था—यह निष्कर्ष है, निश्चय नहीं।', 'T04.O4'),
    ] },
];

const actions = [
  { id: 'flood', label: b('A flood year (an inference)', 'बाढ़ का एक वर्ष (निष्कर्ष)'), desc: b('Watch the river spill across the plain and see why raised platforms and layers matter.', 'देखें कि नदी मैदान में फैलती है और ऊँचे चबूतरे तथा परतें क्यों महत्त्वपूर्ण हैं।'),
    steps: [
      { caption: b('A normal season: the Indus runs within its banks and the boat is at its mooring.', 'सामान्य मौसम: सिंधु अपने किनारों के भीतर बहती है और नाव घाट पर है।'), cam: { cx: 160, cy: 36, w: 320 } },
      { show: ['flood'], move: { boat: [60, -3.2] }, caption: b('The monsoon river rises and spills over the plain. How high Harappan floods rose is not known; this level is only a teaching guess.', 'मानसूनी नदी चढ़कर मैदान में फैलती है। हड़प्पा काल की बाढ़ कितनी ऊँची उठती थी, यह ज्ञात नहीं; यह स्तर केवल शिक्षण हेतु अनुमान है।'), cam: { cx: 150, cy: 36, w: 260 } },
      { caption: b('Water fills the lower streets but the high platform stays dry. Protection from floods is one suggested reason for building the citadel mound high.', 'पानी निचली सड़कों में भर जाता है पर ऊँचा चबूतरा सूखा रहता है। दुर्ग-टीले को ऊँचा बनाने का एक सुझाया कारण बाढ़ से बचाव है।'), cam: { cx: 98, cy: 34, w: 110 } },
      { hide: ['flood'], show: ['silt'], move: { boat: [0, 0] }, caption: b('The water drops and leaves a skin of silt in lanes and houses. People clear it and build the next floor higher.', 'पानी उतरता है और गलियों व घरों में गाद की परत छोड़ जाता है। लोग उसे साफ़ कर अगला फ़र्श और ऊँचा बनाते हैं।'), cam: { cx: 190, cy: 38, w: 90 } },
      { caption: b('Repeated floods and rebuilding stack up layers. Archaeologists read those layers from the bottom up. Evidence: silt layers; Inference: their cause and size.', 'बार-बार की बाढ़ और पुनर्निर्माण परतें जमा करते हैं। पुरातत्वविद उन्हें नीचे से ऊपर पढ़ते हैं। प्रमाण: गाद की परतें; निष्कर्ष: उनका कारण और आकार।'), cam: { cx: 120, cy: 39, w: 70 } },
    ] },
  { id: 'water', label: b('Follow the water', 'पानी के साथ चलें'), desc: b('From well to Great Bath to street drain: what is documented, and what is guessed.', 'कुएँ से विशाल स्नानागार और सड़क की नाली तक: क्या प्रलेखित है और क्या अनुमान।'),
    steps: [
      { caption: b('Documented: a brick-lined well stands close to the Great Bath. It is a likely source of the water, but nobody saw it filled.', 'प्रलेखित: विशाल स्नानागार के पास ईंट-अस्तरित कुआँ है। संभव है पानी वहीं से आता हो, पर उसे भरते हुए किसी ने नहीं देखा।'), cam: { cx: 68, cy: 34, w: 40 } },
      { show: ['bathwater'], caption: b('The tank fills. Its bitumen lining is documented; the depth of water in use is an assumption.', 'कुंड भरता है। डामर की परत प्रलेखित है; उपयोग में पानी की गहराई अनुमान है।'), cam: { cx: 72, cy: 31.5, w: 28 } },
      { show: ['bathflow'], caption: b('A large corbelled drain carries the water out through the wall. This drain is documented.', 'एक बड़ी कोरबेल्ड नाली पानी को दीवार से बाहर ले जाती है। यह नाली प्रलेखित है।'), cam: { cx: 80, cy: 32, w: 32 } },
      { show: ['drainflow'], caption: b('In the lower town, house drains meet the street drains and the street drains run on to the edge of the town. The route is traced in excavated stretches.', 'निचले नगर में घरों की नालियाँ सड़क की नालियों से मिलती हैं और सड़क की नालियाँ नगर के किनारे तक जाती हैं। यह मार्ग खुदे हुए हिस्सों में दिखता है।'), cam: { cx: 190, cy: 39.4, w: 90 } },
      { caption: b('Unknown: where the water finally went, how often drains were cleaned, and who paid for it. A good question to test with more excavation.', 'अज्ञात: पानी अंत में कहाँ जाता था, नालियाँ कितनी बार साफ़ होती थीं और खर्च कौन उठाता था। अधिक उत्खनन से जाँचने योग्य प्रश्न।'), cam: { cx: 160, cy: 38, w: 320 } },
    ] },
  { id: 'bead', label: b('Make a carnelian bead', 'कार्नेलियन मनका बनाएँ'), desc: b('Follow the steps found in workshop remains, from raw stone to polished bead.', 'कार्यशाला के अवशेषों में मिले चरणों के अनुसार कच्चे पत्थर से चमकदार मनके तक चलें।'),
    steps: [
      { show: ['bead1'], caption: b('1. Raw carnelian from Gujarat is sorted. Workshops contain heaps of raw nodules and waste chips.', '1. गुजरात का कच्चा कार्नेलियन छाँटा जाता है। कार्यशालाओं में कच्ची गाँठों और टुकड़ों के ढेर मिले हैं।'), cam: { cx: 192, cy: 39, w: 20 } },
      { show: ['bead2'], caption: b('2. The stone is heated in a small kiln so that it turns a deeper red.', '2. पत्थर को छोटे भट्ठे में गर्म किया जाता है ताकि वह गहरा लाल हो जाए।'), cam: { cx: 193, cy: 39, w: 18 } },
      { hide: ['bead1', 'bead2'], show: ['bead3'], caption: b('3. It is chipped, ground, drilled with a hard stone drill and polished, then strung. Finished beads are traded as far as Mesopotamia.', '3. उसे तराशा, घिसा, कठोर पत्थर के बरमे से छेदा और चमकाया जाता है, फिर पिरोया जाता है। तैयार मनके मेसोपोटामिया तक बेचे जाते थे।'), cam: { cx: 192, cy: 39, w: 14 } },
    ] },
];

export const CITY_SCENE = {
  id: 'city', no: '01',
  title: b('A Harappan city in section', 'हड़प्पा नगर का अनुप्रस्थ-काट'),
  kicker: b('Mature Harappan phase · about 2600–1900 BCE · a composite of several cities', 'परिपक्व हड़प्पा चरण · लगभग 2600–1900 ई.पू. · कई नगरों का संयुक्त चित्र'),
  blurb: b('A 320-metre slice from the Indus to the kiln yard: river, raised citadel with the Great Bath, planned streets and drains, courtyard houses, workshops and a market. Everything is drawn at true scale in metres.', 'सिंधु से ईंट-भट्ठे तक 320 मीटर की एक काट: नदी, विशाल स्नानागार वाला ऊँचा दुर्ग, योजनाबद्ध सड़कें और नालियाँ, आँगन वाले घर, कार्यशालाएँ और बाज़ार। सब कुछ मीटर के वास्तविक पैमाने पर बना है।'),
  note: b('A teaching reconstruction. Solid ink marks what excavation recovered; dashed ink marks reconstruction. The people are imagined; turn the reconstruction layer off to see what survives.', 'शिक्षण-पुनर्निर्माण। ठोस रेखाएँ उत्खनन में मिले भाग दिखाती हैं; धराशायी रेखाएँ पुनर्निर्माण। लोग काल्पनिक हैं; क्या बचा है यह देखने के लिए पुनर्निर्माण की परत बंद करें।'),
  provenance: 'reconstruction', syllabus: ['T04.C7', 'T04.O4', 'T04.O5', 'T04.O6'],
  world: { w: 320, h: 70 },
  layers: [
    { id: 'structures', on: true }, { id: 'props', on: true },
    { id: 'recon', on: true, toggle: true, label: b('Reconstructed parts', 'पुनर्निर्मित भाग') },
    { id: 'services', on: true, toggle: true, label: b('Drains, wells and sumps', 'नालियाँ, कुएँ और हौज़') },
    { id: 'boat', on: true }, { id: 'cart', on: true }, { id: 'siltbank', on: true },
    { id: 'flood', on: false }, { id: 'silt', on: false }, { id: 'bathwater', on: false }, { id: 'bathflow', on: false }, { id: 'drainflow', on: false },
    { id: 'bead1', on: false }, { id: 'bead2', on: false }, { id: 'bead3', on: false },
  ],
  svg: citySvg, pins, people, actions,
  tour: pins.map((p) => p.id),
};
