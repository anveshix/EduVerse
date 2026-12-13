// Media & icon metadata for all 16 themes + hero, used on home cards and theme headers.
// Respects html.low-g (Low graphics mode hides raster banners automatically via CSS).
import { h } from './dom.js';
import * as i18n from './i18n.js';

export const HERO_MEDIA = {
  src: 'assets/images/hero.webp',
  en: 'Panoramic view of India showing the Himalaya, green valleys, ancient sandstone heritage, river boats and lively markets.',
  hi: 'हिमालय, हरित घाटियों, प्राचीन बलुआ पत्थर की धरोहर, नावों और जीवंत बाज़ारों का भारत का विहंगम दृश्य।',
};

export const THEME_MEDIA = {
  T01: { src: 'assets/images/t01.webp', thumb: 'assets/images/thumbs/t01.webp', icon: 'Compass', en: 'Indian river valley town uniting history, geography, civic life and trade', hi: 'इतिहास, भूगोल, नागरिक जीवन और व्यापार को जोड़ता भारतीय नदी-घाटी नगर' },
  T02: { src: 'assets/images/t02.webp', thumb: 'assets/images/thumbs/t02.webp', icon: 'Mountain', en: 'Himalayan folded sedimentary ridges and glacial gorge', hi: 'हिमालय की वलित चट्टानी शृंखला और हिमनद घाटी' },
  T03: { src: 'assets/images/t03.webp', thumb: 'assets/images/thumbs/t03.webp', icon: 'CloudRain', en: 'Monsoon clouds and sunbeams over Western Ghats valleys', hi: 'पश्चिमी घाट की घाटियों पर मानसूनी बादल और सूर्य-किरणें' },
  T04: { src: 'assets/images/t04.webp', thumb: 'assets/images/thumbs/t04.webp', icon: 'Landmark', en: 'Harappan baked-brick streets, drains and Great Bath courtyard', hi: 'हड़प्पा की पक्की ईंटों की सड़कें, नालियाँ और विशाल स्नानागार' },
  T05: { src: 'assets/images/t05.webp', thumb: 'assets/images/thumbs/t05.webp', icon: 'ScrollText', en: 'Ancient Indian sandstone pillar, brick monastery courtyard and palm-leaf scholars', hi: 'प्राचीन भारतीय स्तंभ, ईंट विहार प्रांगण और ताड़पत्र विद्वान' },
  T06: { src: 'assets/images/t06.webp', thumb: 'assets/images/thumbs/t06.webp', icon: 'Scale', en: 'Citizens gathering in sunlit Indian parliamentary courtyard dialogue', hi: 'धूप से भरे भारतीय संसदीय प्रांगण में संवाद करते नागरिक' },
  T07: { src: 'assets/images/t07.webp', thumb: 'assets/images/thumbs/t07.webp', icon: 'Vote', en: 'Voters queuing at a sunlit Indian polling booth with indelible ink mark', hi: 'अमिट स्याही के निशान के साथ भारतीय मतदान केंद्र पर कतार में मतदाता' },
  T08: { src: 'assets/images/t08.webp', thumb: 'assets/images/thumbs/t08.webp', icon: 'Coins', en: 'Indian farms, solar microgrid, artisan workshop and village market', hi: 'भारतीय खेत, सौर ग्रिड, शिल्पकार कार्यशाला और ग्रामीण बाज़ार' },
  T09: { src: 'assets/images/t09.webp', thumb: 'assets/images/thumbs/t09.webp', icon: 'TrendingUp', en: 'Morning Indian wholesale tomato mandi with weighing scales', hi: 'तराजू और टमाटर की टोकरियों के साथ भारतीय सुबह की मंडी' },
  T10: { src: 'assets/images/t10.webp', thumb: 'assets/images/thumbs/t10.webp', icon: 'Waves', en: 'Turquoise Indian Ocean coast with coral reef shelf, mangrove shoreline and traditional fishing boats', hi: 'प्रवाल भित्ति, मैंग्रोव तट और पारंपरिक मछुआरों की नावों के साथ हिंद महासागर का तट' },
  T11: { src: 'assets/images/t11.webp', thumb: 'assets/images/thumbs/t11.webp', icon: 'Trees', en: 'Misty Indian forest biosphere reserve with chital deer and river wetlands', hi: 'कोहरे से ढका भारतीय जैवमंडल आरक्षित क्षेत्र, चीतल और नदी आर्द्रभूमि' },
  T12: { src: 'assets/images/t12.webp', thumb: 'assets/images/thumbs/t12.webp', icon: 'Shield', en: 'Indian sandstone hill fort ramparts, stepped reservoir and mandapa pavilion', hi: 'भारतीय पहाड़ी दुर्ग की प्राचीर, सीढ़ीदार बावड़ी और मंडप' },
  T13: { src: 'assets/images/t13.webp', thumb: 'assets/images/thumbs/t13.webp', icon: 'Ship', en: 'Ancient Malabar port with merchant ships, spices and silk bales', hi: 'व्यापारिक जहाजों, मसालों और रेशम के साथ प्राचीन मालाबार बंदरगाह' },
  T14: { src: 'assets/images/t14.webp', thumb: 'assets/images/thumbs/t14.webp', icon: 'BookOpen', en: 'Classical sandstone pavilion with balance scales and ancient manuscripts', hi: 'तराजू और प्राचीन ग्रंथों के साथ शास्त्रीय न्याय-सभा प्रांगण' },
  T15: { src: 'assets/images/t15.webp', thumb: 'assets/images/thumbs/t15.webp', icon: 'Lightbulb', en: 'Indian clean-tech solar workshop and craft artisans collaborating in sunlight', hi: 'भारतीय सौर स्वच्छ-तकनीक और हस्तशिल्प नवाचार कार्यशाला' },
  T16: { src: 'assets/images/t16.webp', thumb: 'assets/images/thumbs/t16.webp', icon: 'Wallet', en: 'Personal budget ledger, terracotta coin jar and growing savings sapling', hi: 'व्यक्तिगत बजट बही, गुल्लक के सिक्के और बढ़ता बचत पौधा' },
};

export function themeBannerEl(id) {
  const m = THEME_MEDIA[id];
  if (!m) return null;
  const alt = i18n.pair(m.en, m.hi);
  return h('figure', { class: 'theme-banner' },
    h('img', { src: m.src, alt, loading: 'eager', decoding: 'async' }),
    h('figcaption', { class: 'sr-only', 'data-bi': JSON.stringify({ en: m.en, hi: m.hi }) }, alt));
}
