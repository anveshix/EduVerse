// T12 — Resistance and Resilience (1000–1700 CE): L1 Polities map, L2 3D Fort Cutaway, L3 Art & Lit gallery, L4 Bhakti map, L5 Continuity timeline.
import * as i18n from '../../core/i18n.js';
import * as store from '../../core/store.js';
import { createLab, createThreeLab } from '../../components/lab-kit.js';
import { createFort3d } from './fort-3d.js';
import { tabs as mkTabs, bi } from '../../components/widgets.js';
import { loadGeoAll } from '../../engines/viz.js';
import { regionalPolitiesMap, fortBuilder, heritageGallery, bhaktiNetwork, continuityTimeline } from './t12-specs.js';
import { createPerspectives } from './perspectives.js';
import { createT12Cutaway } from './cutaway-t12.js';
import { h } from '../../core/dom.js';

export function mount(root) {
  const lab1 = createLab(regionalPolitiesMap, 'T12');
  const lab2 = createThreeLab(fortBuilder, 'T12', createFort3d);
  const lab3 = createLab(heritageGallery, 'T12');
  const lab4 = createLab(bhaktiNetwork, 'T12');
  const lab5 = createLab(continuityTimeline, 'T12');
  const labs = [lab1, lab2, lab3, lab4, lab5];
  const ui = store.simState('T12.ui', { tab: 'L1' });
  const persist = () => store.saveSim();
  const cutTab = createT12Cutaway(ui, persist);
  const perspectives = createPerspectives();
  lab1.el.querySelector('.lab-grid').before(perspectives.el);
  const source = (href, en, hi) => h('p', { class: 'note' }, h('a', { href, target: '_blank', rel: 'noopener noreferrer' }, bi({ en, hi }, { tag: 'span' })));
  lab1.el.querySelector('.lab-grid').before(
    source('https://tourism.bihar.gov.in/en/destinations/bhagalpur/ruins-of-vikramshila', 'Bihar Tourism: Vikramshila ruins (internet required)', 'बिहार पर्यटन: विक्रमशिला अवशेष (इंटरनेट आवश्यक)'),
    source('https://gmda.assam.gov.in/portlet-sub-innerpage/saraighat-war-memorial-park-agyathuri', 'Assam: Saraighat memorial (internet required)', 'असम: सरायघाट स्मारक (इंटरनेट आवश्यक)'));
  lab2.el.querySelector('.lab-grid').before(source('https://whc.unesco.org/en/list/247/', 'UNESCO: Hill Forts of Rajasthan (internet required)', 'यूनेस्को: राजस्थान के पहाड़ी दुर्ग (इंटरनेट आवश्यक)'));
  lab4.el.querySelector('.lab-grid').before(source('https://ncert.nic.in/textbook/pdf/gess108.pdf', 'NCERT: Devotional Paths to the Divine (internet required)', 'NCERT: ईश्वर से अनुराग (इंटरनेट आवश्यक)'));
  lab5.el.querySelector('.lab-grid').before(
    source('https://ncert.nic.in/textbook/pdf/gess104.pdf', 'NCERT: The Mughal Empire — administration and revenue (internet required)', 'NCERT: मुगल साम्राज्य — प्रशासन और राजस्व (इंटरनेट आवश्यक)'),
    source('https://ncert.nic.in/textbook/pdf/gess106.pdf', 'NCERT: Towns, Traders and Craftspersons — trade context (internet required)', 'NCERT: नगर, व्यापारी और शिल्पी — व्यापार संदर्भ (इंटरनेट आवश्यक)'));

  i18n.register({
    'T12.tab.L1': { en: 'Regional polities (L1)', hi: 'क्षेत्रीय राज्य (L1)' },
    'T12.tab.L2': { en: '3D Hill fort (L2)', hi: '3D पहाड़ी दुर्ग (L2)' },
    'T12.tab.L3': { en: 'Art & literature (L3)', hi: 'कला व साहित्य (L3)' },
    'T12.tab.L4': { en: 'Bhakti network (L4)', hi: 'भक्ति परंपरा मानचित्र (L4)' },
    'T12.tab.L5': { en: 'Continuity timeline (L5)', hi: 'निरंतरता समय-रेखा (L5)' },
  });

  if (!['L1', 'L2', 'cutaway', 'L3', 'L4', 'L5'].includes(ui.tab)) ui.tab = 'L1';
  const tb = mkTabs({
    active: ui.tab,
    onChange: (id) => {
      ui.tab = id; persist();
      if (id === 'L2') lab2.enable(); else lab2.disable();
      if (id === 'cutaway') cutTab.enable(); else cutTab.disable();
    },
    tabs: [
      { id: 'L1', key: 'T12.tab.L1', el: lab1.el },
      { id: 'L2', key: 'T12.tab.L2', el: lab2.el },
      { id: 'cutaway', key: 'T12.tab.cutaway', el: cutTab.el },
      { id: 'L3', key: 'T12.tab.L3', el: lab3.el },
      { id: 'L4', key: 'T12.tab.L4', el: lab4.el },
      { id: 'L5', key: 'T12.tab.L5', el: lab5.el },
    ],
  });
  root.append(tb.root);
  i18n.apply(root);
  if (ui.tab === 'L2') lab2.enable();
  if (ui.tab === 'cutaway') cutTab.enable();

  let alive = true;
  loadGeoAll().then(() => { if (alive) { lab1.draw(); lab4.draw(); } });

  return {
    relabel() { labs.forEach((l) => l.relabel()); cutTab.relabel(); perspectives.relabel(); i18n.apply(root); },
    destroy() { alive = false; perspectives.destroy(); cutTab.destroy(); labs.forEach((l) => l.destroy?.()); },
    debug: () => ({ L1: lab1.debug(), L2: lab2.debug(), cutaway: cutTab.debug(), L3: lab3.debug(), L4: lab4.debug(), L5: lab5.debug() }),
  };
}
