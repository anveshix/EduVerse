import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fortDesign } from '../src/engines/domain/history.js';
import { bhaktiNetwork, continuityTimeline, fortBuilder } from '../src/modules/history/t12-specs.js';
import { THEME_NEP } from '../src/data/nep-cbq.js';
import { LIMITS, TEACHER } from '../src/modules/teacher-meta.js';

const text = (view) => [view.aria, ...view.lines.map((line) => line.en), view.plate?.en, ...((view.plate?.spots || []).map((spot) => `${spot.en} ${spot.detail.en}`))].filter(Boolean).join(' ');

test('T12 fort scores are disclosed as invented classroom points, not siege measurements', () => {
  const view = fortBuilder.view(fortBuilder.init());
  const copy = text(view);
  assert.match(copy, /Toy score .*invented points/i);
  assert.match(copy, /does not measure real defensive strength, supplies or siege survival/i);
  assert.doesNotMatch(copy, /Forts rarely fell|siege survival \d+%|endurance \d+%|Hathipol|90°/i);
  assert.match(fortBuilder.note.en, /composite teaching model/);
  assert.match(fortBuilder.note.en, /not .*siege outcomes/);

  const low = fortDesign({ bastions: 2, bentGate: false, doubleWall: false, cisterns: 0, granaryMonths: 2 });
  const high = fortDesign({ bastions: 8, bentGate: true, doubleWall: true, cisterns: 5, granaryMonths: 14 });
  for (const score of Object.values(low).concat(Object.values(high))) assert.ok(score >= 0 && score <= 100);
  assert.ok(high.storesFeaturePoints > low.storesFeaturePoints);
  assert.ok(high.combinedToyScore > low.combinedToyScore);
});

test('T12 Bhakti map presents approximate examples, not a single route or universal social claim', () => {
  const view = bhaktiNetwork.view(bhaktiNetwork.init());
  const copy = text(view);
  assert.doesNotMatch(view.svg, /stroke-dasharray=/);
  assert.match(bhaktiNetwork.note.en, /not a travel route/);
  assert.match(copy, /access, institutions, women’s roles and effects varied/i);
  assert.doesNotMatch(copy, /common thread across every centre|open to all castes/i);
  assert.match(view.plate.spots[0].detail.en, /different centuries/);
  assert.match(bhaktiNetwork.predictions[0].explain().en, /do not establish universal equality/i);
  assert.match(bhaktiNetwork.exit[0].explain.en, /audiences, forms and social effects varied/i);
});

test('T12 continuity timeline uses selected, qualified dates rather than false 1000/1350/1700 anchors', () => {
  const views = ['agri', 'money', 'state'].map((area) => continuityTimeline.view({ ...continuityTimeline.init(), area }));
  const copy = views.map((view) => `${text(view)} ${view.svg}`).join(' ');
  assert.match(copy, /not to scale/i);
  assert.match(copy, /13th c\. · Tanka/);
  assert.match(copy, /16th–17th c\. · New crops/);
  assert.match(copy, /Late 16th c\. · Zabt/);
  assert.doesNotMatch(copy, /1000 CE · Farms|1350 CE · Coins|1700 CE · Panchayat|standard silver tanka\/rupaiya|paper bills of exchange|Dhaka banks/i);
  assert.match(views.find((v, i) => ['agri', 'money', 'state'][i] === 'state').lines[1].en, /some regions/);
});

test('T12 CBQ and teacher notes preserve context, variation and source attribution', () => {
  const cbq = THEME_NEP.T12;
  assert.match(cbq.ar.assertion.en, /could contribute/);
  assert.match(cbq.ar.reason.en, /capacity and condition/);
  assert.match(cbq.caseQ.passage.en, /different languages and forms/);
  assert.match(cbq.caseQ.options.find((option) => option.id === 'bhakti').en, /access and participation still varied/);
  assert.match(LIMITS.T12.en, /not measured capacities or siege forecasts/);
  assert.match(TEACHER.T12.flow[1].en, /Map dots are not a route/);

  const source = fs.readFileSync(new URL('../src/modules/history/resistance.js', import.meta.url), 'utf8');
  assert.match(source, /gess108\.pdf.*Devotional Paths to the Divine/);
  assert.match(source, /gess104\.pdf.*Mughal Empire/);
  assert.match(source, /gess106\.pdf.*Towns, Traders and Craftspersons/);
});
