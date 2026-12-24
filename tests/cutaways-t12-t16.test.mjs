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

test('Living cutaways T12–T16: every scene validates (bilingual, in-world, zero NaN, zero SVG <text>)', async () => {
  const { kitMod } = await setupDom();
  const [{ T12_SCENES, T12_CUTAWAY_QUIZ }, { T13_SCENES }, { T14_SCENES }, { T15_SCENES }, { T16_SCENES }] = await Promise.all([
    import('../src/modules/history/cutaway-t12.js'),
    import('../src/modules/history/cutaway-t13.js'),
    import('../src/modules/politics/cutaway-t14.js'),
    import('../src/modules/economics/cutaway-t15.js'),
    import('../src/modules/economics/cutaway-t16.js'),
  ]);
  const all = [
    ['T12', T12_SCENES],
    ['T13', T13_SCENES],
    ['T14', T14_SCENES],
    ['T15', T15_SCENES],
    ['T16', T16_SCENES],
  ];
  let totalScenes = 0;
  for (const [theme, scenes] of all) {
    assert.ok(scenes.length >= 1, `${theme} has at least one scene`);
    for (const s of scenes) {
      totalScenes++;
      assert.deepEqual(kitMod.validateScene(s), [], `${theme}/${s.id}`);
      const svg = s.svg();
      assert.doesNotMatch(svg, /NaN|undefined|Infinity/, `${theme}/${s.id} finite SVG`);
      assert.doesNotMatch(svg, /<text/i, `${theme}/${s.id} no SVG <text>`);
      assert.ok(s.pins.length >= 5, `${theme}/${s.id} pins`);
      assert.ok(s.people.length >= 2, `${theme}/${s.id} people`);
      assert.ok(s.actions.length >= 1, `${theme}/${s.id} actions`);
      for (const p of s.pins) {
        assert.ok(Number.isFinite(p.px) && Number.isFinite(p.py), `${theme}/${s.id}/${p.id} spreadPins`);
        assert.ok(p.src?.length && p.src.every((x) => /^https:\/\//.test(x.url)), `${theme}/${s.id}/${p.id} https source`);
      }
    }
  }
  assert.equal(totalScenes, 7, 'T12(2)+T13(2)+T14(1)+T15(1)+T16(1) = 7 new scenes');
  // Validate T12 cutaway quiz
  const bil = (o) => o?.en && /[\u0900-\u097f]/.test(o.hi || '');
  assert.equal(T12_CUTAWAY_QUIZ.length, 2);
  for (const q of T12_CUTAWAY_QUIZ) {
    assert.ok(bil(q.stem) && bil(q.hint) && bil(q.explain));
    assert.equal(q.options.filter((x) => x.id === q.correct).length, 1);
    for (const x of q.options) if (x.id !== q.correct) assert.ok(bil(x.why));
  }
});

test('Living cutaway engine: motion pause toggle, actions, pins, people & tour work across T12–T16', async () => {
  const { kitMod } = await setupDom();
  const { T12_SCENES } = await import('../src/modules/history/cutaway-t12.js');
  const { T16_SCENES } = await import('../src/modules/economics/cutaway-t16.js');

  for (const scenes of [T12_SCENES, T16_SCENES]) {
    const state = { scene: scenes[0].id, read: {} };
    const kit = kitMod.createCutaway({ scenes, state, onChange: () => {} });
    document.getElementById('root').replaceChildren(kit.el);
    // Motion pause/play button present and wired
    const btn = kit.el.querySelector('[data-motion-toggle]');
    assert.ok(btn, 'motion toggle button rendered');
    assert.equal(kit.debug().paused, false);
    btn.click();
    assert.equal(kit.debug().paused, true);
    assert.equal(btn.getAttribute('aria-pressed'), 'true');
    btn.click();
    assert.equal(kit.debug().paused, false);
    // Select first pin, run actions, follow person, tour, switch scenes
    for (const s of scenes) {
      kit.api.loadScene(s.id);
      kit.api.selectPin(s.pins[0].id);
      assert.ok(state.read[s.id][s.pins[0].id]);
      kit.api.startFollow(s.people[0].id);
      kit.api.stepPerson(s.people[0].id, 1);
      for (const a of s.actions) {
        kit.api.startAction(a.id);
        for (let i = 0; i < a.steps.length; i++) kit.api.gotoStep(i);
        kit.api.endAction();
      }
      kit.api.startTour();
      kit.api.tourGo(1);
      kit.api.stopTour();
    }
    kit.destroy();
  }
});

test('T12 honesty guards: fort toy index, non-linear Bhakti web, and overlapping timeline domains', async () => {
  const { fortBuilder, bhaktiNetwork, continuityTimeline } = await import('../src/modules/history/t12-specs.js');
  const fv = fortBuilder.view(fortBuilder.init());
  assert.match(fv.lines[0].en, /Toy score .*invented points/i);
  assert.match(fv.lines[1].en, /does not measure real defensive strength, supplies or siege survival/i);
  assert.match(fortBuilder.note.en, /all 0–100 indices are invented/i);

  assert.match(bhaktiNetwork.note.en, /not a travel route/i);
  assert.match(bhaktiNetwork.view({ focus: 'kabir' }).lines[1].en, /access, institutions, women’s roles and effects varied/i);

  assert.match(continuityTimeline.note.en, /nodes are approximate, not to scale; practices and dates varied/i);
  assert.doesNotMatch(continuityTimeline.view({ area: 'agri' }).svg, /1000 CE ·/);
});
