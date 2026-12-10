import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { T05_SCENES, T05_CUTAWAY_QUIZ } from '../src/modules/history/cutaway-t05.js';

const bil = (o) => o?.en && /[ऀ-ॿ]/.test(o.hi || '');
const setupDom = async () => {
  const dom = new JSDOM('<!doctype html><body><div id="root"></div></body>', { pretendToBeVisual: true, url: 'http://localhost/' });
  const w = dom.window;
  for (const [k, v] of Object.entries({ window: w, document: w.document, localStorage: w.localStorage, HTMLElement: w.HTMLElement, SVGElement: w.SVGElement, Node: w.Node, Element: w.Element, CustomEvent: w.CustomEvent, Event: w.Event, navigator: w.navigator, requestAnimationFrame: (f) => setTimeout(f, 0), cancelAnimationFrame: clearTimeout })) {
    Object.defineProperty(globalThis, k, { configurable: true, writable: true, value: v });
  }
  return import('../src/components/cutaway-kit.js');
};

test('T05 cutaway: four scenes validate and map to the four syllabus strands', async () => {
  const kitMod = await setupDom();
  assert.deepEqual(T05_SCENES.map((s) => s.id), ['vedic', 'empire', 'knowledge', 'trade']);
  for (const s of T05_SCENES) {
    assert.deepEqual(kitMod.validateScene(s), [], s.id);
    assert.equal(s.provenance, 'reconstruction');
    assert.ok(s.pins.length >= 10 && s.people.length >= 3 && s.actions.length >= 1, `${s.id} richness`);
    const svg = s.svg();
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
    assert.doesNotMatch(svg, /<text/i);
    for (const p of s.pins) { assert.ok(p.src?.length, `${s.id}/${p.id} source`); for (const x of p.src) assert.match(x.url, /^https:\/\//); assert.ok(bil(p.title) && bil(p.body) && bil(p.fact)); }
  }
  const lo = new Set(T05_SCENES.flatMap((s) => s.pins.map((p) => p.lo)));
  for (const need of ['T05.C1', 'T05.C2', 'T05.C3', 'T05.C4', 'T05.O2', 'T05.O3', 'T05.O4']) assert.ok(lo.has(need), `no pin covers ${need}`);
  const tags = new Set(T05_SCENES.flatMap((s) => s.pins.map((p) => p.tag)));
  for (const t of ['evidence', 'inference', 'unknown']) assert.ok(tags.has(t));
});

test('T05 cutaway: contested claims stay hedged', () => {
  const all = T05_SCENES.flatMap((s) => s.pins); const get = (id) => all.find((p) => p.id === id).body.en;
  assert.match(get('geo'), /debated/i);
  assert.match(get('jana'), /guess/i);
  assert.match(get('varna'), /debate/i);
  assert.match(get('dating'), /estimates|range of views/i);
  assert.match(get('hall'), /guess/i);
  assert.match(get('village'), /debated/i);
  assert.match(get('library'), /uncertain|guess/i);
  assert.match(get('zero'), /discussed/i);
  assert.match(get('medicine'), /debated/i);
  assert.match(get('shreni'), /imagined/i);
  assert.match(get('caravan'), /inferred/i);
});

test('T05 cutaway: people stay inside the world and every moment is bilingual', () => {
  for (const s of T05_SCENES) for (const p of s.people) {
    assert.ok(p.stops.length >= 2);
    for (const st of p.stops) { assert.ok(st.x >= 0 && st.x <= s.world.w && st.y >= 0 && st.y <= s.world.h, `${s.id}/${p.id}`); assert.ok(bil(st.text) && bil(st.time)); }
  }
});

test('T05 cutaway quiz: nine bilingual single-answer checks with feedback on every wrong option', () => {
  assert.equal(T05_CUTAWAY_QUIZ.length, 9);
  for (const q of T05_CUTAWAY_QUIZ) {
    assert.ok(bil(q.stem) && bil(q.hint) && bil(q.explain));
    assert.equal(q.options.filter((o) => o.id === q.correct).length, 1);
    for (const o of q.options) { assert.ok(bil(o)); if (o.id !== q.correct) assert.ok(bil(o.why), `${q.id}/${o.id}`); }
  }
  assert.ok(new Set(T05_CUTAWAY_QUIZ.map((q) => q.correct)).size === 3, 'answers are spread across a/b/c');
});

test('T05 cutaway engine: every scene mounts; pins, people, actions and tour all run with finite cameras', async () => {
  const kitMod = await setupDom();
  const state = { scene: 'vedic', read: {} };
  const kit = kitMod.createCutaway({ scenes: T05_SCENES, state, onChange: () => {} });
  document.getElementById('root').append(kit.el);
  const api = kit.api;
  for (const s of T05_SCENES) {
    api.loadScene(s.id); assert.equal(kit.debug().scene, s.id);
    assert.equal(kit.el.querySelectorAll('[data-pin]').length, s.pins.length);
    for (const p of s.pins) api.selectPin(p.id);
    for (const pe of s.people) { api.startFollow(pe.id); api.stepPerson(pe.id, 1); }
    for (const a of s.actions) { api.startAction(a.id); for (let i = 0; i < a.steps.length; i++) api.gotoStep(i); api.endAction(); }
    api.startTour(); for (let i = 0; i < s.tour.length; i++) api.tourGo(i); api.stopTour();
    for (const f of [0.01, 3, 1e6]) { api.zoomBy(f); const d = kit.debug(); assert.ok([d.cam.cx, d.cam.cy, d.cam.w].every(Number.isFinite)); }
    api.fit();
  }
  kit.destroy();
});
