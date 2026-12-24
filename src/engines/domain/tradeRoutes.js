// T13 trade examples use approximate display windows and modern map anchors.
// These are schematic connections, not reconstructed itineraries: see data/history/SOURCES.md.
export const CITIES = {
  lothal: { lat: 22.52, lon: 72.25, en: 'Lothal (modern location)', hi: 'लोथल (आधुनिक स्थान)' },
  bahrain: { lat: 26.2, lon: 50.55, en: 'Dilmun (often associated with Bahrain)', hi: 'दिल्मुन (अक्सर बहरीन से जोड़ा जाता है)' },
  ur: { lat: 30.96, lon: 46.1, en: 'Ur', hi: 'उर' },
  changan: { lat: 34.3, lon: 108.9, en: 'Chang’an', hi: 'चांगान' },
  dunhuang: { lat: 40.14, lon: 94.66, en: 'Dunhuang', hi: 'दुनहुआंग' },
  kashgar: { lat: 39.47, lon: 75.99, en: 'Kashgar', hi: 'काशगर' },
  taxila: { lat: 33.75, lon: 72.8, en: 'Taxila', hi: 'तक्षशिला' },
  samarkand: { lat: 39.65, lon: 66.96, en: 'Samarkand', hi: 'समरकंद' },
  antioch: { lat: 36.2, lon: 36.16, en: 'Antioch', hi: 'एंटिओक' },
  berenike: { lat: 23.91, lon: 35.48, en: 'Berenike (Red Sea map anchor)', hi: 'बेरेनिके (लाल सागर का मानचित्र-बिंदु)' },
  muziris: { lat: 10.2, lon: 76.2, en: 'Muziris (approximate location)', hi: 'मुज़िरिस (अनुमानित स्थान)' },
  barygaza: { lat: 21.7, lon: 72.99, en: 'Barygaza (Bharuch)', hi: 'बैरीगाज़ा (भरूच)' },
  tamralipti: { lat: 22.3, lon: 87.92, en: 'Tamralipti (approximate location)', hi: 'ताम्रलिप्ति (अनुमानित स्थान)' },
  palembang: { lat: -2.99, lon: 104.76, en: 'Palembang (modern map anchor for the Srivijaya region)', hi: 'पालेम्बांग (श्रीविजय क्षेत्र का आधुनिक मानचित्र-बिंदु)' },
};

// Deliberately invented comparison rates for a classroom arithmetic exercise, not historical averages.
export const MODES = {
  caravan: { assumedKmPerDay: 30, en: 'overland example', hi: 'स्थल-मार्ग उदाहरण' },
  sea: { assumedKmPerDay: 120, en: 'sea example', hi: 'समुद्री उदाहरण' },
};

// start/end are broad display windows only. A window does not mean continuous operation in every year.
export const ROUTES = [
  {
    id: 'indus-mesopotamia', start: -2600, end: -1900, mode: 'sea', stops: ['lothal', 'bahrain', 'ur'],
    goods: [{ en: 'carnelian beads', hi: 'कार्नेलियन मनके' }, { en: 'wood (in textual references)', hi: 'लकड़ी (पाठ्य उल्लेखों में)' }], refs: ['H1'],
    note: {
      en: 'Mesopotamian texts refer to Meluhha, usually associated with the Indus region, and finds support contact. These anchors do not establish a Lothal–Dilmun–Ur voyage or who carried which goods.',
      hi: 'मेसोपोटामिया के पाठ मेलुहा का उल्लेख करते हैं, जिसे प्रायः सिंधु क्षेत्र से जोड़ा जाता है; पुरावशेष संपर्क का समर्थन करते हैं। ये मानचित्र-बिंदु लोथल–दिल्मुन–उर की यात्रा या यह नहीं बताते कि कौन-सा माल किसने पहुँचाया।',
    },
  },
  {
    id: 'silk-road', start: -130, end: 1200, mode: 'caravan', stops: ['changan', 'dunhuang', 'kashgar', 'samarkand', 'antioch'],
    goods: [{ en: 'silk', hi: 'रेशम' }, { en: 'paper (in later periods)', hi: 'काग़ज़ (बाद के कालों में)' }], refs: ['H4', 'H5'],
    note: {
      en: 'The Silk Roads were changing networks of corridors and exchanges, not one road open continuously for this whole span. The line joins selected map anchors and is not a single documented itinerary.',
      hi: 'रेशम मार्ग कई बदलते गलियारों और संपर्कों का जाल था, इस पूरी अवधि में खुला एक ही रास्ता नहीं। रेखा चुने मानचित्र-बिंदुओं को जोड़ती है; यह किसी एक प्रलेखित यात्रा-पथ का चित्र नहीं है।',
    },
  },
  {
    id: 'silk-india-branch', start: -100, end: 1000, mode: 'caravan', stops: ['kashgar', 'taxila'],
    goods: [{ en: 'Buddhist texts and teachings (examples, not a cargo list)', hi: 'बौद्ध ग्रंथ और शिक्षाएँ (उदाहरण, माल-सूची नहीं)' }], refs: ['H4', 'H5'],
    note: {
      en: 'This indicates a broad Central Asia–north-west South Asia connection. Routes, dates and the movement of particular texts varied; the short line is not a named itinerary.',
      hi: 'यह मध्य एशिया और दक्षिण एशिया के उत्तर-पश्चिम के बीच व्यापक संपर्क दिखाता है। मार्ग, तिथियाँ और विशिष्ट ग्रंथों का प्रसार अलग-अलग था; छोटी रेखा किसी नामित यात्रा-पथ की पुष्टि नहीं करती।',
    },
  },
  {
    id: 'roman-india', start: -30, end: 300, mode: 'sea', stops: ['berenike', 'muziris'],
    goods: [{ en: 'pepper (described in the Periplus)', hi: 'काली मिर्च (पेरिप्लस में वर्णित)' }, { en: 'gold (among described imports)', hi: 'सोना (वर्णित आयातों में)' }], refs: ['H2', 'H3'],
    note: {
      en: 'The first-century Periplus describes Red Sea and Indian Ocean trade, including Muziris. The line is a regional connection drawn between modern map anchors, not a direct sailing track or a route operating unchanged for three centuries.',
      hi: 'पहली सदी का पेरिप्लस लाल सागर और हिंद महासागर के व्यापार, जिसमें मुज़िरिस भी है, का वर्णन करता है। रेखा आधुनिक मानचित्र-बिंदुओं के बीच क्षेत्रीय संपर्क दिखाती है; यह सीधा नौ-पथ या तीन सदियों तक अपरिवर्तित मार्ग नहीं है।',
    },
  },
  {
    id: 'barygaza', start: -30, end: 300, mode: 'sea', stops: ['berenike', 'barygaza'],
    goods: [{ en: 'cotton textiles and spices (examples in the Periplus context)', hi: 'सूती वस्त्र और मसाले (पेरिप्लस के संदर्भ के उदाहरण)' }], refs: ['H2', 'H3'],
    note: {
      en: 'Barygaza is named in the Periplus. The map does not establish one direct Berenike–Barygaza voyage, the cargo on a particular ship or a fixed annual schedule.',
      hi: 'पेरिप्लस में बैरीगाज़ा का नाम है। मानचित्र किसी एक सीधी बेरेनिके–बैरीगाज़ा यात्रा, किसी जहाज़ का माल या हर वर्ष का निश्चित कार्यक्रम स्थापित नहीं करता।',
    },
  },
  {
    id: 'bay-of-bengal', start: 600, end: 1200, mode: 'sea', stops: ['tamralipti', 'palembang'],
    goods: [], refs: ['H6'],
    note: {
      en: 'This is a broad regional comparison for varied eastern Indian Ocean connections in the early medieval centuries. It does not document a direct Tamralipti–Palembang voyage, a particular commodity, or one continuous route; Palembang is only a modern map anchor for a changing regional context.',
      hi: 'यह आरंभिक मध्यकालीन सदियों के विविध पूर्वी हिंद महासागर संपर्कों की व्यापक क्षेत्रीय तुलना है। यह ताम्रलिप्ति–पालेम्बांग की सीधी यात्रा, किसी विशेष वस्तु या एक निरंतर मार्ग का प्रमाण नहीं; पालेम्बांग बदलते क्षेत्रीय संदर्भ का आधुनिक मानचित्र-बिंदु है।',
    },
  },
];

const R_EARTH = 6371;
export function haversineKm(a, b) {
  const rad = Math.PI / 180, dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R_EARTH * Math.asin(Math.sqrt(x));
}
export const routeKm = (r) => r.stops.slice(1).reduce((s, id, i) => s + haversineKm(CITIES[r.stops[i]], CITIES[id]), 0);
export const modelDays = (r) => routeKm(r) / MODES[r.mode].assumedKmPerDay;
/** Return examples whose approximate display window includes the selected year; not a historical presence/absence test. */
export const routeExamplesAt = (year) => ROUTES.filter((r) => year >= r.start && year <= r.end);
export const goodsAt = (year) => [...new Set(routeExamplesAt(year).flatMap((r) => r.goods.map((g) => g.en)))];
export const yearLabel = (y) => (y < 0 ? `${-y} BCE` : `${y} CE`);
/** Equirectangular projection to an SVG box; city coordinates are modern map anchors. */
export const project = ({ lat, lon }, w = 640, h = 320, lonMin = 20, lonMax = 125, latMin = -12, latMax = 48) =>
  [((lon - lonMin) / (lonMax - lonMin)) * w, ((latMax - lat) / (latMax - latMin)) * h];
