// T07 — Elections: L1 Election timeline & ECI, L2 Electoral systems sandbox (legacy), L3 Delimitation & voter roll, L4 Coalition & Anti-Defection.
import { h } from '../../core/dom.js';
import * as i18n from '../../core/i18n.js';
import * as store from '../../core/store.js';
import { tabs as mkTabs } from '../../components/widgets.js';
import { createLab } from '../../components/lab-kit.js';
import * as elections from './elections.js';
import { electionTimeline, delimitationLab, coalition } from './t07-specs.js';
import { createVoterJourney } from './voter-journey.js';
import { createCoalitionBuilder } from './coalition-builder.js';
import { createT07Cutaway } from './cutaway-t07.js';

export function mount(root, ctx) {
  const lab1 = createLab(electionTimeline, 'T07');
  const el2 = h('div');
  const base = elections.mount(el2, ctx);
  const lab3 = createLab(delimitationLab, 'T07');
  const lab4 = createLab(coalition, 'T07');
  const ui = store.simState('T07.ui', { tab: 'L1' });
  const cutTab = createT07Cutaway(ui, () => store.saveSim());
  const journey = createVoterJourney();
  const builder = createCoalitionBuilder(lab4.state);
  const stopBuilder = lab4.onDraw((state) => builder.update(state));
  lab1.el.querySelector('.lab-grid').before(journey.el);
  lab4.el.querySelector('.lab-grid').before(builder.el);

  i18n.register({
    'T07.tab.L1': { en: 'ECI workflow (L1)', hi: 'निर्वाचन प्रक्रिया (L1)' },
    'T07.tab.L2': { en: 'Vote-to-seat lab (L2)', hi: 'मत-से-सीट प्रयोग (L2)' },
    'T07.tab.L3': { en: 'Delimitation & roll (L3)', hi: 'परिसीमन व सूची (L3)' },
    'T07.tab.L4': { en: 'Coalitions (L4)', hi: 'गठबंधन व दलबदल कानून (L4)' },
  });

  if (!['L1', 'cutaway', 'L2', 'L3', 'L4'].includes(ui.tab)) ui.tab = 'L1';
  let mounted = false;
  const sync3d = (id) => {
    [['L1', lab1], ['L3', lab3], ['L4', lab4]].forEach(([key, lab]) => {
      if (key === id) lab.enable3d?.(); else lab.disable3d?.();
    });
    if (id === 'cutaway') cutTab.enable(); else cutTab.disable();
  };
  const tb = mkTabs({
    active: ui.tab,
    onChange: (id) => { ui.tab = id; store.saveSim(); if (mounted) sync3d(id); },
    tabs: [
      { id: 'L1', key: 'T07.tab.L1', el: lab1.el },
      { id: 'cutaway', key: 'T07.tab.cutaway', el: cutTab.el },
      { id: 'L2', key: 'T07.tab.L2', el: el2 },
      { id: 'L3', key: 'T07.tab.L3', el: lab3.el },
      { id: 'L4', key: 'T07.tab.L4', el: lab4.el },
    ],
  });
  root.append(tb.root);
  mounted = true; sync3d(ui.tab);
  i18n.apply(root);

  return {
    relabel() { lab1.relabel(); cutTab.relabel(); base.relabel?.(); lab3.relabel(); lab4.relabel(); journey.relabel(); builder.relabel(); i18n.apply(root); },
    destroy() { mounted = false; stopBuilder(); cutTab.destroy(); journey.destroy(); builder.destroy(); [lab1, lab3, lab4].forEach((lab) => lab.destroy()); base.destroy?.(); },
    debug: () => ({ L1: lab1.debug(), cutaway: cutTab.debug(), L2: base.debug?.(), L3: lab3.debug(), L4: lab4.debug() }),
  };
}
