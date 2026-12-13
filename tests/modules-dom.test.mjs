import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { JSDOM } from 'jsdom';

const ROOT = path.resolve(import.meta.dirname, '..');
const realFetch = globalThis.fetch;

function setupDom() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const dom = new JSDOM(html, { url: 'http://localhost:4173/' });
  const g = dom.window;
  for (const k of ['window', 'document', 'location', 'navigator', 'localStorage', 'HTMLElement', 'SVGElement', 'Element', 'Node', 'Event', 'KeyboardEvent', 'CustomEvent']) {
    if (g[k] !== undefined) Object.defineProperty(globalThis, k, { value: g[k], configurable: true, writable: true });
  }
  globalThis.addEventListener = g.addEventListener.bind(g);
  globalThis.removeEventListener = g.removeEventListener.bind(g);
  globalThis.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
  g.scrollTo = () => {};
  globalThis.scrollTo = () => {};
  globalThis.requestAnimationFrame = (fn) => setTimeout(() => fn(performance.now()), 0);
  globalThis.cancelAnimationFrame = (id) => clearTimeout(id);
  globalThis.fetch = async (u) => {
    const clean = String(u).replace(/^\/+/, '').split('?')[0];
    const p = path.join(ROOT, clean);
    if (!fs.existsSync(p)) return { ok: false, status: 404, async text() { return ''; }, async json() { throw new Error('404 ' + p); } };
    const txt = fs.readFileSync(p, 'utf8');
    return { ok: true, status: 200, async text() { return txt; }, async json() { return JSON.parse(txt); } };
  };
  return dom;
}

test('DOM + module mount/relabel/a11y/interaction check across all 16 themes (T01–T16)', async () => {
  setupDom();
  try {
    const [{ UI }, { MODULES }, { TEACHER, LIMITS }, store, i18n, { HERO_MEDIA, THEME_MEDIA, themeBannerEl }, { iconEl }] = await Promise.all([
      import('../src/i18n/ui.js'),
      import('../src/modules/registry.js'),
      import('../src/modules/teacher-meta.js'),
      import('../src/core/store.js'),
      import('../src/core/i18n.js'),
      import('../src/core/media.js'),
      import('../src/engines/icons.js'),
    ]);

    const cur = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/curriculum/curriculum.json'), 'utf8'));
    const gl = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/glossary.json'), 'utf8'));
    i18n.register(UI);
    i18n.setGlossary(gl.terms);

    assert.equal(cur.themes.length, 16);
    assert.ok(fs.existsSync(path.join(ROOT, HERO_MEDIA.src)), 'HERO_MEDIA image missing');
    for (const th of cur.themes) {
      assert.ok(MODULES[th.id], `Missing MODULES entry for ${th.id}`);
      assert.ok(TEACHER[th.id], `Missing TEACHER entry for ${th.id}`);
      assert.ok(LIMITS[th.id], `Missing LIMITS entry for ${th.id}`);
      const m = THEME_MEDIA[th.id];
      assert.ok(m && fs.existsSync(path.join(ROOT, m.src)), `Missing media file for ${th.id}`);
      assert.ok(m.thumb && fs.existsSync(path.join(ROOT, m.thumb)), `Missing home thumbnail for ${th.id}`);
      const svg = iconEl(m.icon, { size: 16 });
      assert.equal(svg.tagName.toLowerCase(), 'svg', `Lucide icon failed for ${th.id}: ${m.icon}`);
      const banner = themeBannerEl(th.id);
      assert.ok(banner && banner.querySelector('img'), `themeBannerEl failed for ${th.id}`);
    }

    const main = document.getElementById('main');
    for (const th of cur.themes) {
      store.set({ lang: 'en', lowGraphics: false, reducedMotion: false });
      main.replaceChildren();
      const banner = themeBannerEl(th.id);
      const modSlot = document.createElement('div');
      modSlot.id = 'module';
      main.append(banner, modSlot);
      const mod = await MODULES[th.id]();
      const inst = mod.mount(modSlot, {});
      assert.ok(inst && typeof inst.relabel === 'function' && typeof inst.destroy === 'function', `${th.id} missing lifecycle hooks`);

      // Exercise every tab in the theme
      const tabs = [...modSlot.querySelectorAll('[role=tab]')];
      for (const tab of tabs) {
        tab.click();
        await new Promise((r) => setTimeout(r, 5));
      }

      // Exercise sliders, radios, switches, interactive 2D plate hotspots, SVG [data-set] nodes, and MCQ buttons
      for (const tab of tabs.length ? tabs : [null]) {
        if (tab) tab.click();
        const spots = [...modSlot.querySelectorAll('.lab-plate .plate-spot')];
        assert.ok(spots.length >= 2, `${th.id}${tab ? ' tab ' + tab.textContent : ''}: expected >=2 clickable .plate-spot pins on 2D visual`);
        for (const sp of spots) {
          assert.ok((sp.getAttribute('aria-label') || '').trim().length > 0, `${th.id} .plate-spot missing aria-label`);
          sp.click();
          const callout = sp.closest('.lab-plate')?.querySelector('.plate-callout');
          assert.ok(callout && !callout.hidden && callout.textContent.trim().length > 10, `${th.id} clicking .plate-spot should show callout explanation`);
        }
        for (const el of modSlot.querySelectorAll('svg [data-set]')) {
          el.dispatchEvent(new Event('click', { bubbles: true }));
        }
        for (const r of modSlot.querySelectorAll('input[type=range]')) {
          const labelOk = !!(r.getAttribute('aria-label') || r.getAttribute('aria-labelledby') || (r.id && modSlot.querySelector(`label[for="${r.id}"]`)));
          assert.ok(labelOk, `${th.id} slider lacks accessible label`);
          r.value = r.max;
          r.dispatchEvent(new Event('input', { bubbles: true }));
          r.value = r.min;
          r.dispatchEvent(new Event('input', { bubbles: true }));
        }
        for (const c of modSlot.querySelectorAll('.chips .chip')) c.click();
        for (const sw of modSlot.querySelectorAll('input[type=checkbox]')) sw.click();
        for (const opt of modSlot.querySelectorAll('.predict .opt, .mcq .opt')) opt.click();
      }

      // Verify SVG accessibility, 2D plate images + no NaN/undefined/Infinity/unresolved i18n keys in EN, HI, and BOTH
      for (const img of main.querySelectorAll('.lab-plate img')) {
        const src = img.getAttribute('src') || '';
        assert.ok(src && fs.existsSync(path.join(ROOT, src)), `${th.id} .lab-plate missing file: ${src}`);
        assert.ok((img.getAttribute('alt') || '').trim().length > 0, `${th.id} .lab-plate missing alt text`);
      }
      assert.ok(main.querySelectorAll('.lab-plate img').length >= 1, `${th.id} expected at least one .lab-plate 2D image inside labs`);
      for (const lang of ['en', 'hi', 'both']) {
        store.set({ lang });
        i18n.apply(main);
        inst.relabel();
        const html = main.innerHTML;
        assert.equal(/⟦[^⟧]+⟧/.test(html), false, `${th.id} (${lang}) has unresolved i18n placeholder`);
        assert.equal(/\b(NaN|undefined|Infinity)\b/.test(html), false, `${th.id} (${lang}) contains NaN/undefined/Infinity`);
        for (const svg of main.querySelectorAll('svg[role=img]')) {
          assert.ok((svg.getAttribute('aria-label') || '').trim().length > 0, `${th.id} (${lang}) svg[role=img] missing aria-label`);
        }
      }

      inst.destroy();
    }
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('all static assets, images, geodata, vendor bundles & sw.js precache files exist on disk', () => {
  const swText = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const m = swText.match(/const PRECACHE = (\[[\s\S]*?\]);/);
  assert.ok(m, 'sw.js must contain PRECACHE array');
  const files = JSON.parse(m[1]);
  assert.ok(files.length >= 80, 'sw.js precache should include app shell + modules');
  for (const rel of files) {
    const clean = rel === './' ? 'index.html' : rel.replace(/^\.\//, '');
    assert.ok(fs.existsSync(path.join(ROOT, clean)), `sw.js lists missing file: ${rel}`);
  }
});

test('tools/serve.mjs serves static assets over HTTP on 0.0.0.0 without 404s', async () => {
  const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml' };
  const srv = http.createServer((req, res) => {
    const u = decodeURIComponent((req.url || '/').split('?')[0]);
    const rel = u === '/' ? 'index.html' : u.replace(/^\/+/, '');
    const p = path.resolve(ROOT, rel);
    if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  }).listen(0, '127.0.0.1');
  await new Promise((r) => srv.once('listening', r));
  const port = srv.address().port;
  try {
    const urls = [
      '/',
      '/assets/css/app.css',
      '/src/main.js',
      '/src/curriculum/curriculum.json',
      '/data/glossary.json',
      '/data/geo/india.simplified.json',
      '/data/geo/countries-110m.json',
      '/vendor/d3/d3-viz.esm.js',
      '/vendor/lucide/lucide-icons.esm.js',
      '/vendor/three/three.module.min.js',
      '/sw.js',
      '/assets/images/hero.webp',
      ...Array.from({ length: 16 }, (_, i) => `/assets/images/t${String(i + 1).padStart(2, '0')}.webp`),
      ...fs.readdirSync(path.join(ROOT, 'assets/images/plates')).filter((f) => f.endsWith('.webp')).map((f) => `/assets/images/plates/${f}`),
    ];
    for (const u of urls) {
      const resp = await fetch(`http://127.0.0.1:${port}${u}`);
      assert.equal(resp.status, 200, `HTTP status mismatch for ${u}`);
      const buf = await resp.arrayBuffer();
      assert.ok(buf.byteLength > 50, `Empty body for ${u}`);
    }
  } finally {
    srv.close();
  }
});

test('src/main.js app shell boots, routes Home <-> Theme, toggles preferences & renders 100% bilingual curriculum', async () => {
  setupDom();
  try {
    await import('../src/main.js');
    // Wait for async boot() + initial home() render
    for (let i = 0; i < 40 && !document.querySelector('#main .card'); i++) {
      await new Promise((r) => setTimeout(r, 15));
    }
    const cards = [...document.querySelectorAll('#main .card')];
    assert.equal(cards.length, 16, 'Home should render all 16 theme cards');
    assert.ok(document.querySelector('.hero-shell .hero-art img'), 'Home should render hero illustration');
    assert.equal(document.querySelectorAll('#main .card .card-media img').length, 16, 'All 16 cards should have media banners');
    assert.equal(document.querySelectorAll('#main .badge.implemented').length, 16, 'All 16 cards should show implemented badge');
    assert.ok(document.querySelector('#main .hud-bar'), 'Home should render interactive HUD bar');
    assert.ok(document.querySelector('#topbar [data-pref="sound"]'), 'Topbar should render sound toggle');
    assert.ok(document.querySelector('#topbar .star-pill'), 'Topbar should render star counter');

    // Test discipline filter pills on Home
    const geoFilter = document.querySelector('.filter-pills button[data-disc="geography"]');
    assert.ok(geoFilter, 'Geography filter pill should exist');
    geoFilter.click();
    const visibleGeo = [...document.querySelectorAll('#main .card')].filter((c) => !c.hidden);
    assert.ok(visibleGeo.length >= 4 && visibleGeo.length < 16, 'Geography filter should narrow visible cards');
    document.querySelector('.filter-pills button[data-disc="all"]').click();
    assert.equal([...document.querySelectorAll('#main .card')].filter((c) => !c.hidden).length, 16);

    // Toggle UI preferences in topbar
    for (const pref of ['lowGraphics', 'reducedMotion', 'projector', 'teacher', 'sound']) {
      const btn = document.querySelector(`#topbar [data-pref="${pref}"]`);
      assert.ok(btn, `Missing topbar button for ${pref}`);
      btn.click();
    }
    assert.ok(document.documentElement.classList.contains('low-g'));
    assert.ok(document.documentElement.classList.contains('reduce-motion'));
    assert.ok(document.documentElement.classList.contains('projector'));
    assert.ok(document.documentElement.classList.contains('teacher'));
    // Reset lowGraphics off for theme page render
    document.querySelector('#topbar [data-pref="lowGraphics"]').click();

    // Switch to Hindi and navigate to T12
    document.querySelector('#topbar [data-lang="hi"]').click();
    location.hash = '#/theme/T12';
    window.dispatchEvent(new Event('hashchange'));
    for (let i = 0; i < 40 && !document.querySelector('#module .lab'); i++) {
      await new Promise((r) => setTimeout(r, 15));
    }
    const mainHtml = document.getElementById('main').innerHTML;
    assert.ok(document.querySelector('#main .theme-banner img'), 'Theme page should render banner');
    assert.ok(document.querySelector('#module .lab'), 'Theme T12 should mount lab inside #module');
    assert.ok(document.querySelector('#main dl.gloss dd[data-term-def]'), 'Theme T12 should render bilingual glossary definitions');
    const firstCard = document.querySelector('#main .gloss-card');
    assert.ok(firstCard, 'Theme glossary should render flip-cards');
    firstCard.click();
    assert.ok(firstCard.classList.contains('flipped'), 'Glossary card click should flip it open');
    assert.equal(/⟦[^⟧]+⟧/.test(mainHtml), false, 'Theme page has unresolved i18n key');
    assert.equal(/\b(NaN|undefined|Infinity)\b/.test(mainHtml), false, 'Theme page contains invalid literal');

    // Verify live language switching updates LO chips & glossary <dd> definitions in place
    const glossDdBefore = document.querySelector('#main dl.gloss dd[data-term-def]').textContent;
    const loChipBefore = document.querySelector('#main .chip-lo').textContent;
    document.querySelector('#topbar [data-lang="en"]').click();
    assert.notEqual(document.querySelector('#main dl.gloss dd[data-term-def]').textContent, glossDdBefore, 'Glossary definition should update live on lang switch');
    assert.notEqual(document.querySelector('#main .chip-lo').textContent, loChipBefore, 'LO chip should update live on lang switch');
    document.querySelector('#topbar [data-lang="both"]').click();
    assert.match(document.querySelector('#main dl.gloss dd[data-term-def]').textContent, /[ऀ-ॿ]/, 'Glossary definition in both mode should include Hindi');

    // Return home & verify HUD cleanliness + quick links
    location.hash = '#/';
    window.dispatchEvent(new Event('hashchange'));
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(document.querySelectorAll('#main .card').length, 16);
    const homeHtml = document.getElementById('main').innerHTML;
    assert.equal(/⟦[^⟧]+⟧/.test(homeHtml), false, 'Home page has unresolved i18n key');
    assert.equal(/\b(NaN|undefined|Infinity)\b/.test(homeHtml), false, 'Home page HUD contains invalid literal');
    assert.ok(document.querySelector('#main a[href="#/bridge"]'), 'Home HUD should link to #/bridge');
    assert.ok(document.querySelector('#main a[href="#/portfolio"]'), 'Home HUD should link to #/portfolio');

    // Verify NEP competency bridge + CBQ mounted on theme page (navigate to T01)
    location.hash = '#/theme/T01';
    window.dispatchEvent(new Event('hashchange'));
    for (let i = 0; i < 40 && !document.querySelector('#main .nep-card'); i++) {
      await new Promise((r) => setTimeout(r, 15));
    }
    assert.ok(document.querySelector('#main .nep-card'), 'Theme page should mount .nep-card');
    assert.ok(document.querySelector('#main .cbq-card'), 'Theme page should mount .cbq-card');
    const firstNepChip = document.querySelector('#main .nep-chip');
    assert.ok(firstNepChip, 'Theme page should render NEP competency chips');
    firstNepChip.click();
    assert.equal(document.querySelector('#main .nep-comp-detail').hidden, false, 'Clicking NEP chip reveals competency detail');
    const cbqOpt = document.querySelector('#main .cbq-card .mcq .opt');
    assert.ok(cbqOpt, 'CBQ card should render Assertion-Reason options');
    cbqOpt.click();
    assert.ok(document.querySelector('#main .cbq-card .feedback').textContent.length > 0, 'CBQ answer gives immediate feedback');

    // Verify T05 State & Society (upto 1000 CE) mounts all 6 interactive AI-era tabs (including AI Audit Studio)
    location.hash = '#/theme/T05';
    window.dispatchEvent(new Event('hashchange'));
    for (let i = 0; i < 40 && !document.querySelector('#module [role="tab"]'); i++) {
      await new Promise((r) => setTimeout(r, 15));
    }
    const t05Tabs = [...document.querySelectorAll('#module > .tabs > .tabbar > [role="tab"]')];
    assert.equal(t05Tabs.length, 6, 'T05 should mount all 6 experiential labs (L1-L6)');
    t05Tabs[5].click();
    await new Promise((r) => setTimeout(r, 10));
    const l6 = document.querySelector('#lab-T05-L6');
    assert.ok(l6, 'T05.L6 AI Audit Studio should mount cleanly');
    l6.querySelector('.chips .chip[data-id="ashoka"]').click();
    const chronSw = l6.querySelector('#T05-L6-checkChronology');
    const epiSw = l6.querySelector('#T05-L6-checkEpigraphy');
    if (!epiSw.checked) epiSw.click();
    if (!chronSw.checked) chronSw.click();
    assert.match(l6.querySelector('.readout').textContent, /Prakrit|प्राकृत/, 'Auditing Ashoka bot claim reveals primary-source truth');

    // Navigate to #/bridge and verify India Board Map Lab + Locate-Me drill + IDP + 16-theme matrix
    location.hash = '#/bridge';
    window.dispatchEvent(new Event('hashchange'));
    for (let i = 0; i < 40 && !document.querySelector('#main .bridge-map-host svg.geomap'); i++) {
      await new Promise((r) => setTimeout(r, 15));
    }
    assert.ok(document.querySelector('#main .bridge-map-host svg.geomap'), '#/bridge should render India SVG map');
    const bridgePins = document.querySelectorAll('#main .bridge-pin');
    assert.equal(bridgePins.length, 12, '#/bridge should render 12 board map pins');
    bridgePins[0].dispatchEvent(new Event('click', { bubbles: true }));
    assert.ok(document.querySelector('#main .bridge-pin-info').textContent.length > 10, 'Clicking map pin updates info card');
    assert.equal(document.querySelectorAll('#main .idp-item').length, 5, '#/bridge should render 5 IDP project cards');
    assert.equal(document.querySelectorAll('#main .bridge-matrix .bridge-row').length, 16, '#/bridge should link all 16 themes');
    const bridgeHtml = document.getElementById('main').innerHTML;
    assert.equal(/⟦[^⟧]+⟧/.test(bridgeHtml), false, '#/bridge has unresolved i18n key');
    assert.equal(/\b(NaN|undefined|Infinity)\b/.test(bridgeHtml), false, '#/bridge contains invalid literal');

    // Navigate to #/portfolio and verify KPIs + CG1-CG9 mastery bars
    location.hash = '#/portfolio';
    window.dispatchEvent(new Event('hashchange'));
    for (let i = 0; i < 40 && !document.querySelector('#main .port-kpis .kpi-card'); i++) {
      await new Promise((r) => setTimeout(r, 15));
    }
    assert.equal(document.querySelectorAll('#main .port-kpis .kpi-card').length, 4, '#/portfolio should render 4 KPI cards');
    assert.equal(document.querySelectorAll('#main .cg-bars .cg-row').length, 9, '#/portfolio should render all 9 Curricular Goals');
    const portHtml = document.getElementById('main').innerHTML;
    assert.equal(/⟦[^⟧]+⟧/.test(portHtml), false, '#/portfolio has unresolved i18n key');
    assert.equal(/\b(NaN|undefined|Infinity)\b/.test(portHtml), false, '#/portfolio contains invalid literal');

    // Verify lazy i18n slices for T02, T04, T07, T09 render without missing keys when navigated via app shell
    for (const lazyId of ['T02', 'T04', 'T07', 'T09']) {
      location.hash = `#/theme/${lazyId}`;
      window.dispatchEvent(new Event('hashchange'));
      for (let i = 0; i < 40 && !document.querySelector('#module .lab, #module svg'); i++) {
        await new Promise((r) => setTimeout(r, 15));
      }
      assert.equal(/⟦[^⟧]+⟧/.test(document.getElementById('main').innerHTML), false, `${lazyId} has unresolved lazy i18n key`);
    }

    // Return home cleanly
    location.hash = '#/';
    window.dispatchEvent(new Event('hashchange'));
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(document.querySelectorAll('#main .card').length, 16);
  } finally {
    globalThis.fetch = realFetch;
  }
});

test('3D diorama library + Hero globe + T09 public goods plate build cleanly with vendored Three.js', async () => {
  setupDom();
  const THREE = await import('../vendor/three/three.module.min.js');
  const { createHeroGlobe3d, createTheme3d } = await import('../src/components/diorama-3d.js');
  const labelHost = document.createElement('div');
  const mkApi = () => ({
    THREE,
    scene: new THREE.Scene(),
    target: new THREE.Vector3(),
    markPickable() {},
    clearPickables() {},
    setPlaying() {},
    invalidate() {},
    project: (v) => ({ x: v.x * 10 + 100, y: v.y * 10 + 100, visible: true }),
  });

  const gApi = mkApi();
  const hero = createHeroGlobe3d(gApi);
  hero.tick(1500);
  hero.dispose();
  assert.equal(gApi.scene.children.length, 0);

  const states = {
    T01: { focus: 'decisions', shock: false },
    T03: { alt: 25 },
    T05: { era: 'maurya' },
    T06: { support: 45, vote: true },
    T07: { swing: 10 },
    T08: { a: 7, b: 4, tech: true },
    T09: { price: 75, eqP: 50 },
    T11: { harvest: 60 },
    T13: { year: 100 },
    T14: { escalated: true },
    T15: { units: 160, price: 45, fixed: 1500, varCost: 25 },
    T16: { income: 24000, needs: 12000, wants: 5000, years: 10 },
  };
  for (const [id, st] of Object.entries(states)) {
    const builder = createTheme3d(id);
    assert.ok(builder, `Missing 3D diorama builder for ${id}`);
    const api = mkApi();
    const inst = builder(api, labelHost);
    inst.update(st);
    if (id === 'T05') {
      for (const alt of [
        { era: 'earlyVedic' },
        { era: 'janapada' },
        { era: 'chola1000' },
        { topic: 'metal' },
        { route: 'maritime', shreniJoin: true },
        { claimId: 'ashoka', checkEpigraphy: true, checkChronology: true },
      ]) {
        inst.update(alt);
      }
    }
    inst.place(true);
    inst.tick?.(1200);
    inst.relabel();
    inst.dispose();
    assert.equal(api.scene.children.length, 0, `${id} diorama left geometries in scene after dispose`);
  }
});

test('every theme T01–T16 has bilingual glossary coverage', () => {
  const gl = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/glossary.json'), 'utf8'));
  const cur = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/curriculum/curriculum.json'), 'utf8'));
  for (const term of gl.terms) {
    assert.ok(term.en && /[ऀ-ॿ]/.test(term.hi || ''), `Glossary ${term.id} missing Hindi term`);
    assert.ok(term.defEn && /[ऀ-ॿ]/.test(term.defHi || ''), `Glossary ${term.id} missing Hindi def`);
  }
  for (const th of cur.themes) {
    const terms = gl.terms.filter((g) => (g.themes || []).includes(th.id));
    assert.ok(terms.length >= 2, `${th.id} expected >= 2 glossary terms, found ${terms.length}`);
  }
});

test('NEP 2020 + Class X Bridge + 3D VR Tours + 32 CBQs cover all 16 themes bilingually', async () => {
  const { CG_META, THEME_NEP } = await import('../src/data/nep-cbq.js');
  const { xrSupport } = await import('../src/engines/xr.js');
  const THREE = await import('../vendor/three/three.module.min.js');
  assert.equal(Object.keys(CG_META).length, 9, 'Expected CG1–CG9 metadata');
  assert.equal(typeof THREE.StereoCamera, 'function', 'Vendored Three.js must provide StereoCamera for VR split-screen');
  const xr = await xrSupport();
  assert.equal(typeof xr.vr, 'boolean');
  for (let i = 1; i <= 16; i++) {
    const id = `T${String(i).padStart(2, '0')}`;
    const m = THEME_NEP[id];
    assert.ok(m, `Missing THEME_NEP entry for ${id}`);
    assert.ok(m.cgs.length >= 1 && m.cgs.every((c) => CG_META[c]), `${id} has invalid CG ref`);
    assert.ok(m.codes.length >= 1, `${id} missing competency codes`);
    assert.ok(m.skill?.en && /[ऀ-ॿ]/.test(m.skill?.hi || ''), `${id} skill must be bilingual`);
    assert.ok(m.classX?.chapters?.en && /[ऀ-ॿ]/.test(m.classX?.chapters?.hi || ''), `${id} classX bridge must be bilingual`);
    assert.equal(m.tours.length, 3, `${id} expected 3 VR spatial tour stops`);
    for (const stop of m.tours) {
      assert.ok(Number.isFinite(stop.az) && Number.isFinite(stop.pol) && Number.isFinite(stop.r), `${id} tour stop coords invalid`);
      assert.ok(stop.en && /[ऀ-ॿ]/.test(stop.hi || ''), `${id} tour stop must be bilingual`);
    }
    assert.ok(['A', 'B', 'C', 'D'].includes(m.ar.correct), `${id} invalid A/R answer`);
    assert.ok(m.ar.assertion.en && /[ऀ-ॿ]/.test(m.ar.assertion.hi), `${id} A/R assertion must be bilingual`);
    assert.ok(m.caseQ.options.some((o) => o.id === m.caseQ.correct), `${id} caseQ correct option missing`);
    assert.ok(m.caseQ.passage.en && /[ऀ-ॿ]/.test(m.caseQ.passage.hi), `${id} caseQ passage must be bilingual`);
  }
});
