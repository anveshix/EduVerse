import test from 'node:test';
import assert from 'node:assert/strict';
import * as R from '../src/engines/domain/tradeRoutes.js';
import { trade } from '../src/modules/history/labs-trade.js';
import { exchangeMap, iksGallery, artefactProvenance } from '../src/modules/history/t13-specs.js';

const hi = (o) => assert.ok(o?.en && /[\u0900-\u097f]/.test(o.hi), `Missing Hindi: ${JSON.stringify(o)}`);
test('T13 Pataliputra links: uttarapatha and Ganga river leg are modelled with stated assumptions', () => {
  assert.ok(R.CITIES.pataliputra);
  assert.deepEqual(R.activeRoutes(-250).map((r) => r.id).sort(), ['ganga-link', 'uttarapatha']);
  assert.ok(R.travelDays(R.ROUTES.find((r) => r.id === 'uttarapatha')) > 30);
  assert.equal(R.MODES.river.kmPerDay, 40);
  assert.match(trade.note.en, /40 km\/day for river boats/);
  for (const r of R.ROUTES) { hi(r.note); assert.ok(r.stops.every((s) => R.CITIES[s])); }
});
test('T13 Srivijaya route starts only when Srivijaya existed', () => {
  assert.equal(R.activeRoutes(300).some((r) => r.id === 'bay-of-bengal'), false);
  assert.equal(R.activeRoutes(900).some((r) => r.id === 'bay-of-bengal'), true);
});
test('T13 p3 prediction and views are finite and bilingual', () => {
  const p3 = trade.predictions.find((p) => p.id === 'p3'); const S = { year: 0 };
  assert.equal(p3.run(S), 'weeks'); assert.equal(S.year, -250); hi(p3.explain());
  for (const y of [-2700, -250, 100, 1050, 1500]) assert.doesNotMatch(JSON.stringify(trade.view({ year: y })), /NaN|Infinity|undefined/);
});
test('T13 quotation and artefact cards do not overclaim', () => {
  const all = JSON.stringify([exchangeMap.view({ idea: 'numerals' }), iksGallery.view({ src: 'sushruta' }), iksGallery.view({ src: 'steel' }), ...['aurei', 'bead', 'amphora'].map((art) => artefactProvenance.view({ art }))]);
  assert.doesNotMatch(all, /Source wording: “A surgeon|Proves Harappan|prove 2400|seasonal sailor|foreign sailors stayed/);
  assert.match(all, /not a verbatim quotation/); assert.match(all, /inferred, not proven|debated/);
});
