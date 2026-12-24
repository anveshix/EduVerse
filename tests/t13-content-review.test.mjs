import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROUTES, MODES, routeExamplesAt, modelDays, routeKm } from '../src/engines/domain/tradeRoutes.js';
import { trade } from '../src/modules/history/labs-trade.js';
import { exchangeMap, iksGallery, artefactProvenance } from '../src/modules/history/t13-specs.js';

const root = path.resolve(import.meta.dirname, '..');
const sourceRegister = fs.readFileSync(path.join(root, 'data/history/SOURCES.md'), 'utf8');
const specs = [exchangeMap, iksGallery, artefactProvenance];

function renderedCopy(spec) {
  const states = [spec.init()];
  for (const control of spec.controls) {
    if (control.type === 'chips') for (const option of control.options) states.push({ ...spec.init(), [control.id]: option.id });
    if (control.type === 'slider') states.push({ ...spec.init(), [control.id]: control.min }, { ...spec.init(), [control.id]: control.max });
  }
  const views = states.map((state) => spec.view(state));
  const quizzes = [
    ...spec.predictions.map((q) => ({ stem: q.stem, options: q.options, explanation: q.explain(spec.init()) })),
    ...spec.exit.map((q) => ({ stem: q.stem, options: q.options, explanation: q.explain })),
  ];
  return JSON.stringify({ note: spec.note, views, quizzes, discover: spec.discover, objective: spec.objective, reflect: spec.reflect });
}

test('T13 source IDs in route and lab content resolve to the historical source register', () => {
  assert.match(sourceRegister, /have not been independently checked/i);
  const text = [
    JSON.stringify(ROUTES), JSON.stringify(trade.note), JSON.stringify(trade.discover),
    JSON.stringify(trade.predictions.map((q) => ({ stem: q.stem, options: q.options, explanation: q.explain({}) }))),
    ...specs.map(renderedCopy),
  ].join('\n');
  const ids = [...new Set([...text.matchAll(/\bH\d+\b/g)].map((m) => m[0]))];
  assert.ok(ids.length >= 17, `expected all T13 source IDs, found ${ids.join(', ')}`);
  for (const id of ids) assert.match(sourceRegister, new RegExp(`^### \\[${id}\\]`, 'm'), `missing source entry ${id}`);
});

test('trade map uses approximate example windows, not claims of presence or absence', () => {
  assert.deepEqual(routeExamplesAt(-2000).map((r) => r.id), ['indus-mesopotamia']);
  assert.deepEqual(routeExamplesAt(100).map((r) => r.id), ['silk-road', 'silk-india-branch', 'roman-india', 'barygaza']);
  assert.deepEqual(routeExamplesAt(1050).map((r) => r.id), ['silk-road', 'bay-of-bengal']);
  const gap = trade.view({ year: -1000 }).lines[0].en;
  assert.match(gap, /not evidence that exchange or travel was absent/i);
  const overlap = trade.view({ year: 100 }).plate.spots[1].detail.en;
  assert.match(overlap, /does not mean they peaked simultaneously/i);
  assert.doesNotMatch(overlap, /peaked simultaneously!/i);
  assert.equal(MODES.caravan.assumedKmPerDay, 30);
  assert.equal(MODES.sea.assumedKmPerDay, 120);
  for (const route of ROUTES) {
    assert.ok(route.refs.length > 0, `${route.id} has source references`);
    assert.ok(route.end > route.start, `${route.id} has a non-empty display window`);
    assert.equal(modelDays(route), routeKm(route) / MODES[route.mode].assumedKmPerDay);
  }
});

test('cultural-exchange map distinguishes distinct histories from schematic connectors', () => {
  const copy = renderedCopy(exchangeMap);
  assert.match(copy, /schematic teaching links/i);
  assert.match(copy, /multi-stage transmission/i);
  assert.match(copy, /different lives and itineraries/i);
  assert.match(copy, /separate histories, not one shared route/i);
  assert.doesNotMatch(copy, /spread globally as “Hindu-Arabic” numerals/i);
  assert.doesNotMatch(copy, /Panchatantra was translated into Middle Persian.*dozens of European languages/i);
  assert.doesNotMatch(copy, /Pattanam\/Muziris.*prove lively two-way contact/i);
});

test('IKS gallery labels paraphrases and keeps the Mehrauli pillar separate from Wootz', () => {
  const copy = renderedCopy(iksGallery);
  assert.match(copy, /not a verbatim translation/i);
  assert.match(copy, /not direct quotation/i);
  assert.match(copy, /interpretation of the passage/i);
  assert.match(copy, /not Wootz steel/i);
  assert.match(copy, /does not claim a specific export to Damascus/i);
  assert.doesNotMatch(copy, /Source wording:/i);
  assert.doesNotMatch(copy, /98% pure/i);
  assert.doesNotMatch(copy, /rust-free for 1,600 years/i);
  assert.doesNotMatch(copy, /prevented patient harm/i);
});

test('artefact activity separates reported context from possible interpretations', () => {
  const copy = renderedCopy(artefactProvenance);
  assert.match(copy, /unsupported Coimbatore coin-hoard example has been replaced/i);
  assert.match(copy, /does not identify the seal-maker/i);
  assert.match(copy, /does not prove wine/i);
  assert.match(copy, /trade, gift or reuse/i);
  assert.match(copy, /Reported findspot: Lothal/i);
  assert.match(copy, /generic props, not identified archaeological finds/i);
  assert.doesNotMatch(copy, /Roman-period coins/i);
  assert.doesNotMatch(copy, /Coimbatore Roman Gold Hoard/i);
  assert.doesNotMatch(copy, /Proves Harappan craft workshops exported/i);
  for (const legacy of ['aurei', 'coins']) {
    const state = { art: legacy };
    artefactProvenance.prepareState(state);
    assert.equal(state.art, 'gulfSeal', `migrate ${legacy} control state`);
  }
  for (const spec of [trade, ...specs]) {
    for (const question of spec.predictions) assert.ok(question.revision, `${spec.id}.${question.id} has a prediction revision`);
    assert.notEqual(spec.exit[0].id, 'e1', `${spec.id} uses a fresh exit ID for revised wording`);
  }
});
