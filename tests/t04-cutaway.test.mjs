import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { T04_SCENES, CUTAWAY_QUIZ } from '../src/modules/history/cutaway-t04.js';

const bil = (o) => o?.en && /[ऀ-ॿ]/.test(o.hi || '');
const setupDom = async () => {
  const dom = new JSDOM('<!doctype html><body><div id="root"></div></body>', { pretendToBeVisual: true, url: 'http://localhost/' });
  for (const [k, v] of Object.entries({ window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage, HTMLElement: dom.window.HTMLElement })) Object.defineProperty(globalThis, k, { configurable: true, writable: true, value: v });
  const kitMod = await import('../src/components/cutaway-kit.js');
  return { dom, kitMod };
};

test('T04 cutaway: six scenes validate (bilingual, in-world, provenance, layers)', async () => {
  const { kitMod } = await setupDom();
  assert.deepEqual(T04_SCENES.map((s) => s.id), ['city', 'port', 'fields', 'ur', 'egypt', 'china']);
  for (const s of T04_SCENES) {
    assert.deepEqual(kitMod.validateScene(s), [], s.id);
    assert.equal(s.provenance, 'reconstruction');
    assert.ok(s.pins.length >= 10 && s.people.length >= 3 && s.actions.length >= 1, `${s.id} richness`);
    assert.ok(s.tour.length === s.pins.length);
    const svg = s.svg();
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
    assert.doesNotMatch(svg, /<text/i, 'scene art contains no text so language switching never needs a redraw');
    for (const l of s.layers.filter((x) => x.toggle)) assert.ok(bil(l.label));
    for (const p of s.pins) { assert.ok(p.src?.length, `${s.id}/${p.id} has a source`); for (const x of p.src) assert.match(x.url, /^https:\/\//); assert.ok(Number.isFinite(p.px) && Number.isFinite(p.py)); }
  }
});

test('T04 cutaway: every pin carries an epistemic tag and the pin set covers the 2026-27 T04 outcomes O3–O6 and concept C7', () => {
  const lo = new Set(T04_SCENES.flatMap((s) => s.pins.map((p) => p.lo)));
  for (const need of ['T04.O3', 'T04.O4', 'T04.O5', 'T04.O6', 'T04.O7', 'T04.C7', 'T04.C8']) assert.ok(lo.has(need), `no pin covers ${need}`);
  const tags = new Set(T04_SCENES.flatMap((s) => s.pins.map((p) => p.tag)));
  for (const t of ['evidence', 'inference', 'unknown']) assert.ok(tags.has(t), `tag ${t}`);
  // honesty guards: contested claims stay hedged
  const all = T04_SCENES.flatMap((s) => s.pins);
  const get = (id) => all.find((p) => p.id === id);
  assert.match(get('granary').body.en, /no grain|guess/i);
  assert.match(get('hall').body.en, /no palace|undeciphered|guess/i);
  assert.match(get('basin').body.en, /debated|doubt/i);
  assert.match(get('decline').body.en, /debated/i);
  assert.match(get('decline').body.en, /not support an invasion/i);
  assert.match(get('trade').body.en, /undeciphered|nobody has deciphered/i);
  assert.match(all.find((p) => p.id === 'town').body.en, /not as hundreds of thousands of slaves/i);
  assert.match(all.find((p) => p.id === 'build').body.en, /debated/i);
  assert.match(all.find((p) => p.id === 'inside').body.en, /not known/i);
  assert.match(all.find((p) => p.id === 'grave').body.en, /not known/i);
  assert.match(all.find((p) => p.id === 'compare').body.en, /Indus script is not/i);
});

test('T04 cutaway: people stay inside the world and every moment is bilingual', () => {
  for (const s of T04_SCENES) for (const p of s.people) {
    assert.ok(p.stops.length >= 2, `${s.id}/${p.id}`);
    for (const st of p.stops) { assert.ok(st.x >= 0 && st.x <= s.world.w && st.y >= 0 && st.y <= s.world.h); assert.ok(bil(st.text) && bil(st.time)); }
  }
});

test('T04 cutaway quiz: nine bilingual single-answer checks with feedback on every wrong option', () => {
  assert.equal(CUTAWAY_QUIZ.length, 9);
  for (const q of CUTAWAY_QUIZ) {
    assert.ok(bil(q.stem) && bil(q.hint) && bil(q.explain));
    assert.equal(q.options.filter((o) => o.id === q.correct).length, 1);
    for (const o of q.options) { assert.ok(bil(o)); if (o.id !== q.correct) assert.ok(bil(o.why), `${q.id}/${o.id} needs feedback`); }
  }
});

test('T04 cutaway engine: mounts, selects pins, follows people, runs actions and tour, zoom stays finite and in range', async () => {
  const { kitMod } = await setupDom();
  const state = { scene: 'city', read: {} }; let saved = 0;
  const kit = kitMod.createCutaway({ scenes: T04_SCENES, state, onChange: () => { saved++; } });
  document.getElementById('root').append(kit.el);
  const api = kit.api;
  assert.equal(kit.el.querySelectorAll('[data-pin]').length, T04_SCENES[0].pins.length);
  assert.equal(kit.el.querySelectorAll('[data-person]').length, T04_SCENES[0].people.length);
  const reachable = (sel) => kit.el.querySelectorAll(sel).length;
  assert.equal(reachable('[data-pin-list]'), T04_SCENES[0].pins.length, 'keyboard list mirrors every pin');
  assert.equal(reachable('[data-person-list]'), T04_SCENES[0].people.length);
  assert.equal(reachable('[data-action]'), T04_SCENES[0].actions.length);
  api.selectPin('bath');
  assert.equal(kit.debug().sel, 'bath'); assert.ok(kit.el.querySelector('[data-info]').innerHTML.includes('Great Bath'));
  assert.ok(saved > 0 && state.read.city.bath);
  api.startFollow('beadmaker'); assert.equal(kit.debug().follow, 'beadmaker');
  api.stepPerson('beadmaker', 1); assert.equal(kit.debug().people.find((p) => p.id === 'beadmaker').i, 1);
  for (const f of [0.01, 0.5, 3, 100, 1e6]) { api.zoomBy(f); const d = kit.debug(); assert.ok([d.cam.cx, d.cam.cy, d.cam.w].every(Number.isFinite)); assert.ok(d.cam.w >= 10 - 1e-9 && d.cam.w <= 1e6); }
  api.fit(); 
  for (const a of T04_SCENES[0].actions) { api.startAction(a.id); for (let i = 0; i < a.steps.length; i++) api.gotoStep(i); api.endAction(); }
  api.startAction('flood'); api.gotoStep(1); assert.equal(kit.debug().layers.flood, true); assert.deepEqual(kit.debug().moves.boat, [60, -3.2]);
  api.gotoStep(3); assert.equal(kit.debug().layers.flood, false); assert.equal(kit.debug().layers.silt, true); api.endAction();
  api.setLayer('recon', false); assert.equal(kit.debug().layers.recon, false);
  api.startTour(); for (let i = 0; i < T04_SCENES[0].tour.length; i++) api.tourGo(i); api.stopTour();
  for (const s of T04_SCENES) { api.loadScene(s.id); assert.equal(kit.debug().scene, s.id); assert.equal(kit.el.querySelectorAll('[data-pin]').length, s.pins.length); assert.ok(Object.keys(state.read).length >= 1); }
  kit.destroy();
});
