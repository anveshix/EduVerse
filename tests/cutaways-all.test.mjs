import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

async function setupDom() {
  const dom = new JSDOM('<!doctype html><body><div id="root"></div></body>', { pretendToBeVisual: true, url: 'http://localhost/' });
  for (const [k, v] of Object.entries({ window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage, HTMLElement: dom.window.HTMLElement })) {
    Object.defineProperty(globalThis, k, { configurable: true, writable: true, value: v });
  }
  const kitMod = await import('../src/components/cutaway-kit.js');
  return { dom, kitMod };
}

test('Living cutaways T01–T03, T05–T11: all 10 chapters validate (bilingual, in-world, zero NaN, zero SVG <text>)', async () => {
  const { kitMod } = await setupDom();
  const entries = await Promise.all([
    import('../src/modules/integrated/cutaway-t01.js').then((m) => ['T01', m.T01_SCENES]),
    import('../src/modules/geography/cutaway-t02.js').then((m) => ['T02', m.T02_SCENES]),
    import('../src/modules/geography/cutaway-t03.js').then((m) => ['T03', m.T03_SCENES]),
    import('../src/modules/history/cutaway-t05.js').then((m) => ['T05', m.T05_SCENES]),
    import('../src/modules/politics/cutaway-t06.js').then((m) => ['T06', m.T06_SCENES]),
    import('../src/modules/politics/cutaway-t07.js').then((m) => ['T07', m.T07_SCENES]),
    import('../src/modules/economics/cutaway-t08.js').then((m) => ['T08', m.T08_SCENES]),
    import('../src/modules/economics/cutaway-t09.js').then((m) => ['T09', m.T09_SCENES]),
    import('../src/modules/geography/cutaway-t10.js').then((m) => ['T10', m.T10_SCENES]),
    import('../src/modules/geography/cutaway-t11.js').then((m) => ['T11', m.T11_SCENES]),
  ]);

  let total = 0;
  for (const [theme, scenes] of entries) {
    assert.ok(scenes.length >= 1, `${theme} has scene`);
    for (const s of scenes) {
      total++;
      assert.deepEqual(kitMod.validateScene(s), [], `${theme}/${s.id}`);
      const svg = s.svg();
      assert.doesNotMatch(svg, /NaN|undefined|Infinity/, `${theme}/${s.id} finite SVG`);
      assert.doesNotMatch(svg, /<text/i, `${theme}/${s.id} no SVG <text>`);
      assert.ok(s.pins.length >= 5, `${theme}/${s.id} pins`);
      assert.ok(s.people.length >= 1, `${theme}/${s.id} people`);
      assert.ok(s.actions.length >= 1, `${theme}/${s.id} actions`);
      for (const p of s.pins) {
        assert.ok(Number.isFinite(p.px) && Number.isFinite(p.py), `${theme}/${s.id}/${p.id} spreadPins`);
        assert.ok(p.src?.length && p.src.every((x) => /^https:\/\//.test(x.url)), `${theme}/${s.id}/${p.id} https source`);
      }
      // Smoke-mount through the cutaway engine
      const state = { scene: s.id, read: {} };
      const kit = kitMod.createCutaway({ scenes, state, onChange: () => {} });
      document.getElementById('root').replaceChildren(kit.el);
      kit.api.selectPin(s.pins[0].id);
      assert.ok(state.read[s.id][s.pins[0].id]);
      kit.api.startFollow(s.people[0].id);
      for (const a of s.actions) {
        kit.api.startAction(a.id);
        for (let i = 0; i < a.steps.length; i++) kit.api.gotoStep(i);
        kit.api.endAction();
      }
      kit.destroy();
    }
  }
  assert.equal(total, 10, '10 additional chapter cutaway scenes validated');
});
