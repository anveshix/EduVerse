// Living-cutaway engine: a pan/zoom, true-scale (1 SVG unit = 1 metre) section drawing with numbered evidence pins,
// people to follow, layer toggles, set-piece actions and a guided tour. Scenes are plain data (see modules/history/cutaway-harappa.js).
// Layer rules: imports only core/ + widgets-free DOM; never imports lab-kit/three-lab; no WebGL, so it works with ?nowebgl=1.
import { h, esc, clamp, fmt } from '../core/dom.js';
import * as i18n from '../core/i18n.js';
import { t, pairHtml } from '../core/i18n.js';
import { playTap } from '../core/sound.js';

const b = (en, hi) => ({ en, hi });
i18n.register({
  'cut.stage.aria': b('Interactive cross-section drawing in metres. Drag to pan, scroll or pinch to zoom. The pin, people, set-piece and tour lists give the same content by keyboard.', 'मीटर पैमाने पर अंतःक्रियात्मक अनुप्रस्थ-काट चित्र। खिसकाने के लिए खींचें, ज़ूम के लिए स्क्रॉल या पिंच करें। पिन, लोगों, विशेष दृश्यों और यात्रा की सूचियाँ वही सामग्री कीबोर्ड से देती हैं।'),
  'cut.hint': b('Drag to pan · scroll or pinch to zoom · click a person to follow · arrow keys and + − also work', 'खींचकर खिसकाएँ · स्क्रॉल या पिंच से ज़ूम · किसी व्यक्ति पर क्लिक कर उसके साथ चलें · तीर कुंजियाँ और + − भी चलते हैं'),
  'cut.zoomIn': b('Zoom in', 'ज़ूम बढ़ाएँ'), 'cut.zoomOut': b('Zoom out', 'ज़ूम घटाएँ'), 'cut.fit': b('Fit whole scene', 'पूरा दृश्य'),
  'cut.scenes': b('Scenes', 'दृश्य'), 'cut.pins': b('Evidence pins', 'प्रमाण-पिन'), 'cut.people': b('People to follow', 'साथ चलने वाले लोग'),
  'cut.actions': b('Set pieces', 'विशेष दृश्य'), 'cut.layers': b('Layers', 'परतें'), 'cut.tour': b('Tour', 'यात्रा'),
  'cut.tour.start': b('Start tour', 'यात्रा शुरू करें'), 'cut.tour.stop': b('Stop tour', 'यात्रा रोकें'),
  'cut.prev': b('Previous', 'पिछला'), 'cut.next': b('Next', 'अगला'), 'cut.play': b('Play', 'चलाएँ'), 'cut.reset': b('Reset scene', 'दृश्य रीसेट करें'),
  'cut.following': b('Following', 'साथ चल रहे हैं'), 'cut.stopFollow': b('Stop following', 'साथ चलना रोकें'),
  'cut.follow': b('Follow', 'साथ चलें'), 'cut.moment': b('Moment {i} of {n}', 'क्षण {i} / {n}'), 'cut.nextMoment': b('Next moment', 'अगला क्षण'),
  'cut.step': b('Step {i} of {n}', 'चरण {i} / {n}'),
  'cut.tag.evidence': b('Evidence', 'प्रमाण'), 'cut.tag.inference': b('Inference', 'निष्कर्ष'), 'cut.tag.unknown': b('Not known', 'ज्ञात नहीं'),
  'cut.tag.recon': b('Reconstruction', 'पुनर्निर्माण'),
  'cut.source': b('Source', 'स्रोत'), 'cut.read': b('{n} of {m} pins read', '{m} में से {n} पिन पढ़े'),
  'cut.prov.reconstruction': b('Labelled reconstruction', 'नामांकित पुनर्निर्माण'), 'cut.prov.documented': b('Documented', 'प्रलेखित'),
  'cut.prov.schematic': b('Schematic', 'रेखाचित्र'), 'cut.prov.fictional': b('Fictional', 'काल्पनिक'),
  'cut.section': b('Drawing', 'चित्र'), 'cut.scale': b('Scale bar (metres)', 'पैमाना (मीटर)'), 'cut.zoomNow': b('View width {w} m', 'दृश्य की चौड़ाई {w} मी.'),
  'cut.syllabus': b('Syllabus links', 'पाठ्यक्रम से जुड़ाव'), 'cut.intro': b('Choose a pin, a person or a set piece.', 'कोई पिन, व्यक्ति या विशेष दृश्य चुनें।'),
  'cut.pinSel': b('Pin {n}', 'पिन {n}'),
  'cut.motion.pause': b('Pause motion', 'एनीमेशन रोकें'),
  'cut.motion.play': b('Play motion', 'एनीमेशन चलाएँ'),
});

const REDUCED = () => !!(globalThis.matchMedia && globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches);
const raf = (f) => (globalThis.requestAnimationFrame ? globalThis.requestAnimationFrame(f) : setTimeout(() => f(Date.now()), 16));
const caf = (id) => (globalThis.cancelAnimationFrame ? globalThis.cancelAnimationFrame(id) : clearTimeout(id));
const MIN_W = 10; // metres visible at maximum zoom
const bi = (o, block = true) => pairHtml(o.en, o.hi, { block });
const tag = (kind) => `<span class="cut-tag ${esc(kind)}" data-k="cut.tag.${esc(kind)}">${esc(t(`cut.tag.${kind}`))}</span>`;
const safeUrl = (u) => (/^https:\/\//.test(u || '') ? u : '');

/** Validate a scene spec; returns a list of problems (used by tests and at mount time in dev). */
export function validateScene(s) {
  const e = [], bil = (o, w) => { if (!o || !o.en || !/[ऀ-ॿ]/.test(o.hi || '')) e.push(`${s.id}: ${w} lacks en/Devanagari hi`); };
  ['title', 'kicker', 'blurb', 'note'].forEach((k) => bil(s[k], k));
  if (!['fictional', 'schematic', 'documented', 'reconstruction'].includes(s.provenance)) e.push(`${s.id}: provenance`);
  if (!(s.world?.w > 0 && s.world?.h > 0)) e.push(`${s.id}: world`);
  const ids = new Set(), inW = (x, y) => Number.isFinite(x) && Number.isFinite(y) && x >= 0 && y >= 0 && x <= s.world.w && y <= s.world.h;
  for (const p of s.pins) {
    if (ids.has(p.id)) e.push(`${s.id}: dup pin ${p.id}`); ids.add(p.id);
    bil(p.title, `pin ${p.id} title`); bil(p.body, `pin ${p.id} body`);
    if (!['evidence', 'inference', 'unknown', 'recon'].includes(p.tag)) e.push(`${s.id}: pin ${p.id} tag`);
    if (!inW(p.x, p.y)) e.push(`${s.id}: pin ${p.id} outside world`);
  }
  for (const q of s.people) {
    bil(q.name, `person ${q.id} name`); bil(q.role, `person ${q.id} role`);
    if (!q.stops?.length) e.push(`${s.id}: person ${q.id} has no stops`);
    for (const st of q.stops || []) { if (!inW(st.x, st.y)) e.push(`${s.id}: person ${q.id} stop outside world`); bil(st.time, `person ${q.id} time`); bil(st.text, `person ${q.id} text`); }
  }
  const layerIds = new Set((s.layers || []).map((l) => l.id));
  for (const a of s.actions || []) {
    bil(a.label, `action ${a.id}`); bil(a.desc, `action ${a.id} desc`);
    if (!a.steps?.length) e.push(`${s.id}: action ${a.id} no steps`);
    for (const st of a.steps || []) { bil(st.caption, `action ${a.id} caption`); for (const id of [...(st.show || []), ...(st.hide || []), ...Object.keys(st.move || {})]) if (!layerIds.has(id)) e.push(`${s.id}: action ${a.id} unknown layer ${id}`); }
  }
  for (const id of s.tour || []) if (!ids.has(id)) e.push(`${s.id}: tour pin ${id} missing`);
  return e;
}

export function createCutaway({ scenes, state, onChange = () => {}, loId = '' }) {
  state.scene = scenes.some((s) => s.id === state.scene) ? state.scene : scenes[0].id;
  state.read ??= {};
  let scene, world, cam, camTo = null, anim = null, active = false, rafId = 0, alive = true, lastTs = 0;
  let layerOn = {}, moves = {}, sel = null, follow = null, tour = null, act = null, dragFollowOff = false;
  let persons = [], paused = false;
  let stageW = 800, stageH = 450, camDirty = true;

  const root = h('section', { class: 'cut', 'data-cutaway': '' });
  const sceneBar = h('div', { class: 'cut-scenes', role: 'group', 'data-k-aria': 'cut.scenes' });
  const stage = h('div', { class: 'cut-stage', tabindex: '0', role: 'application', 'data-k-aria': 'cut.stage.aria' });
  const svgHost = h('div', { class: 'cut-svg' });
  const pinLayer = h('div', { class: 'cut-pinlayer' });
  const leaders = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  leaders.setAttribute('class', 'cut-leaders'); leaders.setAttribute('viewBox', '0 0 100 100'); leaders.setAttribute('preserveAspectRatio', 'none'); leaders.setAttribute('aria-hidden', 'true');
  const hud = h('div', { class: 'cut-hud' });
  const scaleEl = h('div', { class: 'cut-scale', 'aria-hidden': 'true' });
  const motionBtn = h('button', {
    type: 'button', class: 'cut-btn cut-motion-btn', 'data-motion-toggle': '',
    'aria-pressed': 'false', 'data-k-aria': 'cut.motion.pause', 'data-k-title': 'cut.motion.pause',
    onclick: () => { playTap(); setPaused(!paused); },
  }, '⏸');
  function setPaused(v) {
    paused = !!v;
    stage.classList.toggle('cut-paused', paused);
    motionBtn.textContent = paused ? '▶' : '⏸';
    motionBtn.setAttribute('aria-pressed', String(paused));
    const k = paused ? 'cut.motion.play' : 'cut.motion.pause';
    motionBtn.dataset.kAria = k; motionBtn.dataset.kTitle = k;
    motionBtn.setAttribute('aria-label', t(k)); motionBtn.setAttribute('title', t(k));
  }
  const zoom = h('div', { class: 'cut-zoom' },
    motionBtn,
    ...[['cut.zoomIn', '+', () => zoomBy(0.6)], ['cut.zoomOut', '−', () => zoomBy(1 / 0.6)], ['cut.fit', '⤢', () => fit(true)]].map(([k, g, f]) => h('button', { type: 'button', class: 'cut-btn', 'data-k-aria': k, 'data-k-title': k, onclick: () => { playTap(); f(); } }, g)));
  stage.append(svgHost, leaders, pinLayer, hud, scaleEl, zoom);
  const hint = h('p', { class: 'cut-hint note', 'data-k': 'cut.hint' });
  const info = h('div', { class: 'cut-info', role: 'region', 'aria-live': 'polite', 'data-info': '' });
  const side = h('div', { class: 'cut-side' });
  const lists = h('div', { class: 'cut-lists' });
  side.append(info, lists);
  root.append(sceneBar, h('div', { class: 'cut-main' }, h('div', { class: 'cut-stagewrap' }, stage, hint), side));

  // ---------------------------------------------------------------- camera
  const asp = () => stageW / Math.max(1, stageH);
  const maxW = () => Math.max(world.w, world.h * asp());
  function clampCam(c) {
    c.w = clamp(Number.isFinite(c.w) ? c.w : maxW(), MIN_W, maxW());
    const vh = c.w / asp();
    c.cx = c.w >= world.w ? world.w / 2 : clamp(Number.isFinite(c.cx) ? c.cx : world.w / 2, c.w / 2, world.w - c.w / 2);
    c.cy = vh >= world.h ? world.h / 2 : clamp(Number.isFinite(c.cy) ? c.cy : world.h / 2, vh / 2, world.h - vh / 2);
    return c;
  }
  const view = () => { const w = cam.w, hh = w / asp(); return { x: cam.cx - w / 2, y: cam.cy - hh / 2, w, h: hh }; };
  function applyCam() {
    clampCam(cam); camDirty = false;
    const v = view(), svg = svgHost.firstElementChild; if (!svg) return;
    svg.setAttribute('viewBox', `${v.x.toFixed(3)} ${v.y.toFixed(3)} ${v.w.toFixed(3)} ${v.h.toFixed(3)}`);
    placePins(v); drawScale(v);
    hud.textContent = t('cut.zoomNow', { w: fmt(v.w, v.w < 100 ? 1 : 0) });
  }
  function drawScale(v) {
    const pxPerM = stageW / v.w, nice = [1, 2, 5, 10, 20, 50, 100, 200];
    const m = nice.find((n) => n * pxPerM >= 70) || nice[nice.length - 1];
    scaleEl.innerHTML = `<span class="cut-scale-bar" style="width:${Math.round(m * pxPerM)}px"></span><span>0 – ${m} m</span>`;
  }
  function placePins(v) {
    const spread = cam.w > world.w * 0.55; // overview: pins sit in a sky rail with leader lines; zoomed in they snap onto their feature
    const lines = [];
    pinLayer.querySelectorAll('[data-pin]').forEach((el) => {
      const p = scene.pins.find((q) => q.id === el.dataset.pin);
      const sx = spread && p.px != null ? p.px : p.x, sy = spread && p.py != null ? p.py : p.y;
      const fx = (sx - v.x) / v.w, fy = (sy - v.y) / v.h;
      const hiddenLayer = p.layer && layerOn[p.layer] === false;
      const inView = fx > -0.02 && fx < 1.02 && fy > -0.02 && fy < 1.02 && !hiddenLayer;
      el.style.left = `${(fx * 100).toFixed(2)}%`; el.style.top = `${(fy * 100).toFixed(2)}%`;
      el.hidden = !inView;
      if (inView && (sx !== p.x || sy !== p.y)) lines.push(`<line x1="${(fx * 100).toFixed(2)}" y1="${(fy * 100).toFixed(2)}" x2="${(((p.x - v.x) / v.w) * 100).toFixed(2)}" y2="${(((p.y - v.y) / v.h) * 100).toFixed(2)}"/>`);
    });
    leaders.innerHTML = lines.join('');
  }
  function flyTo(target, ms = 900) {
    const to = clampCam({ cx: target.cx ?? cam.cx, cy: target.cy ?? cam.cy, w: target.w ?? cam.w });
    if (REDUCED() || ms <= 0) { Object.assign(cam, to); camTo = null; camDirty = true; if (!active) applyCam(); return; }
    camTo = { from: { ...cam }, to, t0: performance.now(), ms };
  }
  const fit = (animate) => { follow = null; flyTo({ cx: world.w / 2, cy: world.h / 2, w: maxW() }, animate ? 700 : 0); renderInfo(); };
  function zoomBy(f, fx = 0.5, fy = 0.5) {
    const v = view(), px = v.x + fx * v.w, py = v.y + fy * v.h;
    const w = clamp(cam.w * f, MIN_W, maxW()), vh = w / asp();
    Object.assign(cam, { w, cx: px - fx * w + w / 2, cy: py - fy * vh + vh / 2 }); camTo = null; camDirty = true;
    if (!active) applyCam();
  }
  function panPx(dx, dy) {
    const v = view(); cam.cx -= (dx / stageW) * v.w; cam.cy -= (dy / stageH) * v.h; camTo = null; camDirty = true;
    if (follow) { follow = null; renderInfo(); }
    if (!active) applyCam();
  }

  // ---------------------------------------------------------------- scene load
  function resetLayers() { layerOn = {}; moves = {}; (scene.layers || []).forEach((l) => { layerOn[l.id] = l.on !== false; }); }
  function applyLayers() {
    svgHost.querySelectorAll('[data-layer]').forEach((g) => {
      const id = g.dataset.layer, on = layerOn[id] !== false, mv = moves[id];
      g.style.opacity = on ? '1' : '0'; g.style.visibility = on ? 'visible' : 'hidden';
      g.style.transform = mv ? `translate(${mv[0]}px, ${mv[1]}px)` : '';
    });
    placePins(view());
  }
  function loadScene(id, { keepCam = false } = {}) {
    scene = scenes.find((s) => s.id === id); world = scene.world; state.scene = id;
    follow = null; tour = null; act = null; sel = null; camTo = null;
    resetLayers();
    svgHost.innerHTML = `<svg class="cut-art" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(i18n.pair(scene.title.en, scene.title.hi))}" focusable="false">${scene.svg()}<g class="cut-people" aria-hidden="true"></g></svg>`;
    persons = scene.people.map((p) => ({ def: p, i: 0, x: p.stops[0].x, y: p.stops[0].y, phase: 'dwell', t0: 0, from: null, to: null, face: 1 }));
    const pg = svgHost.querySelector('.cut-people');
    persons.forEach((p) => {
      const c = p.def.color || '#7b3fa0';
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('class', 'cut-person'); g.dataset.person = p.def.id; p.el = g;
      g.innerHTML = `<circle class="halo" r="2.2" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="1.4" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/><g class="fig"><ellipse cx="0" cy="0" rx=".5" ry=".12" fill="#0003"/><path d="M-.22 -.9 L-.18 0 M.22 -.9 L.18 0" stroke="#3a2a1a" stroke-width=".16" stroke-linecap="round"/><path d="M-.34 -.85 Q-.4 -1.5 -.2 -1.55 L.2 -1.55 Q.4 -1.5 .34 -.85Z" fill="${c}" stroke="#2b2b2b" stroke-width=".05"/><circle cx="0" cy="-1.82" r=".24" fill="#c68b5a" stroke="#2b2b2b" stroke-width=".05"/></g>`;
      pg.append(g);
    });
    pinLayer.replaceChildren(...scene.pins.map((p) => h('button', {
      type: 'button', class: `cut-pin ${p.tag}`, 'data-pin': p.id, 'aria-label': `${t('cut.pinSel', { n: p.n })}: ${i18n.pair(p.title.en, p.title.hi)}`,
      onclick: () => { playTap(); selectPin(p.id, { fly: true }); },
    }, String(p.n))));
    if (!keepCam) cam = { cx: world.w / 2, cy: world.h / 2, w: maxW() };
    renderScenes(); renderLists(); renderInfo(); applyLayers(); camDirty = true; applyCam(); positionPersons();
    stage.dataset.scene = id; stage.style.setProperty('--cut-aspect', String(clamp(world.w / world.h, 1.6, 2.4).toFixed(2))); measure();
  }

  // ---------------------------------------------------------------- selection / info
  const ensureVisible = () => { const r = stage.getBoundingClientRect?.(); if (r && (r.top < 60 || r.bottom > (globalThis.innerHeight || 800))) stage.scrollIntoView?.({ block: 'center', behavior: REDUCED() ? 'auto' : 'smooth' }); };
  function markRead(id) { (state.read[scene.id] ??= {})[id] = true; onChange(); }
  function selectPin(id, { fly = false, keepTour = false } = {}) {
    const p = scene.pins.find((q) => q.id === id); if (!p) return;
    sel = id; follow = null; if (!keepTour) tour = null;
    markRead(id);
    if (fly) { flyTo({ cx: p.x, cy: p.y, w: clamp(p.zoom || 42, MIN_W, maxW()) }); ensureVisible(); }
    renderInfo(); renderLists();
    pinLayer.querySelectorAll('[data-pin]').forEach((el) => el.classList.toggle('on', el.dataset.pin === id));
  }
  function startFollow(id) {
    const p = persons.find((q) => q.def.id === id); if (!p) return;
    follow = id; sel = null; tour = null; renderInfo(); renderLists();
    flyTo({ cx: p.x, cy: p.y - 1, w: clamp(34, MIN_W, maxW()) }); ensureVisible();
    pinLayer.querySelectorAll('[data-pin]').forEach((el) => el.classList.remove('on'));
  }
  function stepPerson(p, dir = 1) {
    const n = p.def.stops.length; p.i = (p.i + dir + n) % n; const s = p.def.stops[p.i];
    p.x = s.x; p.y = s.y; p.phase = 'dwell'; p.t0 = performance.now(); positionPersons(); renderInfo();
    if (follow === p.def.id) flyTo({ cx: p.x, cy: p.y - 1 }, 600);
  }
  function renderInfo() {
    let html = '';
    if (follow) {
      const p = persons.find((q) => q.def.id === follow), s = p.def.stops[p.i], n = p.def.stops.length;
      html = `<h3>${esc(t('cut.following'))}: ${bi(p.def.name, false)}</h3><p class="cut-role">${bi(p.def.role, false)}</p>
        <p class="cut-time"><strong>${bi(s.time, false)}</strong> · ${esc(t('cut.moment', { i: p.i + 1, n }))}</p><div class="cut-text">${bi(s.text)}</div>
        ${s.lo ? `<p class="cut-lo">${esc(t('cut.syllabus'))}: ${esc(s.lo)}</p>` : ''}
        <div class="row"><button type="button" class="btn" data-act="nextMoment">${esc(t('cut.nextMoment'))}</button><button type="button" class="btn" data-act="stopFollow">${esc(t('cut.stopFollow'))}</button></div>`;
    } else if (sel) {
      const p = scene.pins.find((q) => q.id === sel);
      html = `<h3><span class="cut-n">${p.n}</span> ${bi(p.title, false)}</h3><p>${tag(p.tag)}${p.lo ? ` <span class="cut-lo">${esc(p.lo)}</span>` : ''}</p><div class="cut-text">${bi(p.body)}</div>
        ${p.fact ? `<p class="cut-fact"><strong>${bi(p.fact, false)}</strong></p>` : ''}
        ${(p.src || []).map((s) => (safeUrl(s.url) ? `<p class="cut-src">${esc(t('cut.source'))}: <a href="${esc(safeUrl(s.url))}" target="_blank" rel="noopener noreferrer">${bi(s.label, false)}</a></p>` : '')).join('')}`;
    } else if (act) {
      const a = scene.actions.find((q) => q.id === act.id), st = a.steps[act.i];
      html = `<h3>${bi(a.label, false)}</h3><p class="cut-time">${esc(t('cut.step', { i: act.i + 1, n: a.steps.length }))}</p><div class="cut-text">${bi(st.caption)}</div>
        <div class="row"><button type="button" class="btn" data-act="actPrev">${esc(t('cut.prev'))}</button><button type="button" class="btn" data-act="actNext">${esc(t('cut.next'))}</button><button type="button" class="btn" data-act="actReset">${esc(t('cut.reset'))}</button></div>`;
    } else if (tour) {
      html = '';
    } else {
      const read = Object.keys(state.read[scene.id] || {}).length;
      const pct = Math.round((read / Math.max(1, scene.pins.length)) * 100);
      html = `<h3>${bi(scene.title, false)}</h3><p class="cut-kick">${bi(scene.kicker, false)}</p><div class="cut-text">${bi(scene.blurb)}</div>
        <p class="note cut-prov"><strong>${esc(t(`cut.prov.${scene.provenance}`))}.</strong> ${bi(scene.note, false)}</p>
        <p class="cut-lo">${esc(t('cut.syllabus'))}: ${esc(scene.syllabus.join(' · '))}</p>
        <div class="cut-progress-wrap"><div class="cut-progress-bar" aria-hidden="true"><div class="cut-progress-fill" style="width:${pct}%"></div></div><span class="cut-progress">${esc(t('cut.read', { n: read, m: scene.pins.length }))}</span></div>
        <p class="note">${esc(t('cut.intro'))}</p>`;
    }
    if (tour) {
      const p = scene.pins.find((q) => q.id === scene.tour[tour.i]);
      html = `<p class="cut-time">${esc(t('cut.tour'))} · ${esc(t('cut.step', { i: tour.i + 1, n: scene.tour.length }))}</p>` + `<h3><span class="cut-n">${p.n}</span> ${bi(p.title, false)}</h3><p>${tag(p.tag)}</p><div class="cut-text">${bi(p.body)}</div>${p.fact ? `<p class="cut-fact"><strong>${bi(p.fact, false)}</strong></p>` : ''}
        <div class="row"><button type="button" class="btn" data-act="tourPrev">${esc(t('cut.prev'))}</button><button type="button" class="btn" data-act="tourNext">${esc(t('cut.next'))}</button><button type="button" class="btn" data-act="tourStop">${esc(t('cut.tour.stop'))}</button></div>`;
    }
    info.innerHTML = html;
    if (!REDUCED() && !paused) { info.classList.remove('cut-enter'); void info.offsetWidth; info.classList.add('cut-enter'); }
  }
  info.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return; playTap();
    if (a === 'nextMoment') stepPerson(persons.find((q) => q.def.id === follow));
    else if (a === 'stopFollow') { follow = null; renderInfo(); renderLists(); }
    else if (a === 'actNext') gotoStep(act.i + 1); else if (a === 'actPrev') gotoStep(act.i - 1); else if (a === 'actReset') endAction();
    else if (a === 'tourNext') tourGo(tour.i + 1); else if (a === 'tourPrev') tourGo(tour.i - 1); else if (a === 'tourStop') stopTour();
  });

  // ---------------------------------------------------------------- tour & actions
  function startTour() { ensureVisible(); act = null; follow = null; sel = null; tour = { i: -1, due: 0 }; resetLayers(); applyLayers(); tourGo(0); renderLists(); }
  function tourGo(i) {
    const n = scene.tour.length; if (!tour) return; tour.i = (i + n) % n; tour.due = performance.now() + 9000;
    const p = scene.pins.find((q) => q.id === scene.tour[tour.i]);
    markRead(p.id); flyTo({ cx: p.x, cy: p.y, w: clamp(p.zoom || 42, MIN_W, maxW()) });
    pinLayer.querySelectorAll('[data-pin]').forEach((el) => el.classList.toggle('on', el.dataset.pin === p.id)); renderInfo();
  }
  function stopTour() { tour = null; renderInfo(); renderLists(); }
  function startAction(id) { ensureVisible(); tour = null; follow = null; sel = null; act = { id, i: 0, due: 0 }; gotoStep(0); renderLists(); }
  function gotoStep(i) {
    const a = scene.actions.find((q) => q.id === act.id), n = a.steps.length; act.i = clamp(i, 0, n - 1);
    resetLayers();
    for (let k = 0; k <= act.i; k++) { const s = a.steps[k]; (s.show || []).forEach((l) => { layerOn[l] = true; }); (s.hide || []).forEach((l) => { layerOn[l] = false; }); Object.assign(moves, s.move || {}); }
    act.due = performance.now() + (a.steps[act.i].ms || 5200); applyLayers();
    const c = a.steps[act.i].cam; if (c) flyTo(c);
    renderInfo(); renderLists();
  }
  function endAction() { act = null; resetLayers(); applyLayers(); fit(true); renderLists(); renderInfo(); }

  // ---------------------------------------------------------------- lists (keyboard-complete mirror of everything on stage)
  function renderScenes() {
    sceneBar.replaceChildren(...scenes.map((s) => h('button', { type: 'button', class: 'cut-scenebtn', 'aria-pressed': String(s.id === scene.id), 'data-scene': s.id, onclick: () => { if (s.id !== scene.id) { playTap(); loadScene(s.id); onChange(); } } },
      h('span', { class: 'cut-sceneno' }, s.no), h('span', { html: `<strong>${bi(s.title, false)}</strong><small>${bi(s.kicker, false)}</small>` }))));
  }
  function renderLists() {
    const read = state.read[scene.id] || {};
    const sec = (key, kids, cls = '') => h('div', { class: `cut-sec ${cls}` }, h('h4', { 'data-k': key }, t(key)), h('div', { class: 'cut-chips' }, kids));
    const chip = (label, on, attrs, f) => h('button', { type: 'button', class: `cut-chip${on ? ' on' : ''}`, 'aria-pressed': String(!!on), ...attrs, onclick: () => { playTap(); f(); } }, label);
    const pinBtns = scene.pins.map((p) => chip(`${p.n}. ${i18n.pair(p.title.en, p.title.hi)}${read[p.id] ? ' ✓' : ''}`, sel === p.id, { 'data-pin-list': p.id }, () => selectPin(p.id, { fly: true })));
    const people = scene.people.map((p) => chip(i18n.pair(p.name.en, p.name.hi), follow === p.def?.id || follow === p.id, { 'data-person-list': p.id }, () => startFollow(p.id)));
    const actions = scene.actions.map((a) => chip(i18n.pair(a.label.en, a.label.hi), act?.id === a.id, { 'data-action': a.id }, () => startAction(a.id)));
    const layers = (scene.layers || []).filter((l) => l.toggle).map((l) => chip(i18n.pair(l.label.en, l.label.hi), layerOn[l.id] !== false, { 'data-layer-toggle': l.id }, () => { layerOn[l.id] = layerOn[l.id] === false; act = null; applyLayers(); renderLists(); renderInfo(); }));
    const tourBtn = h('button', { type: 'button', class: `btn cut-tourbtn`, 'data-tour': '', onclick: () => { playTap(); tour ? stopTour() : startTour(); } }, t(tour ? 'cut.tour.stop' : 'cut.tour.start'));
    lists.replaceChildren(h('div', { class: 'cut-sec' }, tourBtn), sec('cut.actions', actions), sec('cut.people', people), layers.length ? sec('cut.layers', layers) : '', sec('cut.pins', pinBtns, 'pins'));
  }

  // ---------------------------------------------------------------- people motion
  function positionPersons() {
    persons.forEach((p) => {
      p.el.setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
      p.el.querySelector('.fig').setAttribute('transform', `scale(${p.face} 1)`);
      p.el.classList.toggle('on', follow === p.def.id);
      p.el.classList.toggle('walking', p.phase === 'walk' && !paused && !REDUCED());
    });
  }
  function tickPersons(now) {
    if (REDUCED() || paused) return;
    for (const p of persons) {
      const stops = p.def.stops; if (stops.length < 2) continue;
      if (p.phase === 'dwell') { if (now - p.t0 > (p.def.dwell || 3600)) { const nx = stops[(p.i + 1) % stops.length]; p.from = { x: p.x, y: p.y }; p.to = nx; p.t0 = now; p.phase = 'walk'; p.dur = Math.max(1200, (Math.hypot(nx.x - p.x, nx.y - p.y) / (p.def.speed || 7)) * 1000); p.face = nx.x >= p.x ? 1 : -1; } }
      else {
        const k = clamp((now - p.t0) / p.dur, 0, 1), e = k * k * (3 - 2 * k);
        p.x = p.from.x + (p.to.x - p.from.x) * e; p.y = p.from.y + (p.to.y - p.from.y) * e;
        if (k >= 1) { p.i = (p.i + 1) % stops.length; p.phase = 'dwell'; p.t0 = now; if (follow === p.def.id) renderInfo(); }
      }
    }
    positionPersons();
  }
  function tick(ts) {
    rafId = 0; if (!active || !alive) return;
    const now = performance.now(); lastTs = ts;
    tickPersons(now);
    if (camTo) { const k = clamp((now - camTo.t0) / camTo.ms, 0, 1), e = 1 - (1 - k) ** 3; cam.cx = camTo.from.cx + (camTo.to.cx - camTo.from.cx) * e; cam.cy = camTo.from.cy + (camTo.to.cy - camTo.from.cy) * e; cam.w = camTo.from.w + (camTo.to.w - camTo.from.w) * e; camDirty = true; if (k >= 1) camTo = null; }
    else if (follow) { const p = persons.find((q) => q.def.id === follow); if (p) { cam.cx += (p.x - cam.cx) * 0.14; cam.cy += (p.y - 1 - cam.cy) * 0.14; camDirty = true; } }
    if (tour && !REDUCED() && !paused && now > tour.due) tourGo(tour.i + 1);
    if (act && !REDUCED() && !paused && now > act.due && act.i < scene.actions.find((q) => q.id === act.id).steps.length - 1) gotoStep(act.i + 1);
    if (camDirty) applyCam();
    rafId = raf(tick);
  }

  // ---------------------------------------------------------------- input
  const ptrs = new Map(); let pinch = null, downAt = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.cut-zoom,.cut-pin')) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); downAt = { x: e.clientX, y: e.clientY, target: e.target, moved: false };
    try { stage.setPointerCapture(e.pointerId); } catch { /* jsdom */ }
    if (ptrs.size === 2) { const [a, c] = [...ptrs.values()]; pinch = { d: Math.hypot(a.x - c.x, a.y - c.y), w: cam.w }; }
  });
  stage.addEventListener('pointermove', (e) => {
    const p = ptrs.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY;
    if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 5) downAt.moved = true;
    if (ptrs.size === 2 && pinch) { const [a, c] = [...ptrs.values()]; const d = Math.hypot(a.x - c.x, a.y - c.y); if (d > 0 && pinch.d > 0) { const r = stage.getBoundingClientRect(); zoomBy((pinch.w * (pinch.d / d)) / cam.w, ((a.x + c.x) / 2 - r.left) / r.width, ((a.y + c.y) / 2 - r.top) / r.height); } }
    else if (downAt?.moved) { stage.classList.add('grab'); panPx(dx, dy); }
  });
  const up = (e) => {
    const was = downAt; ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch = null; stage.classList.remove('grab');
    if (was && !was.moved && ptrs.size === 0) { const pe = was.target?.closest?.('[data-person]'); if (pe) { playTap(); startFollow(pe.dataset.person); } }
    if (ptrs.size === 0) downAt = null;
  };
  stage.addEventListener('pointerup', up); stage.addEventListener('pointercancel', up);
  stage.addEventListener('wheel', (e) => { e.preventDefault(); const r = stage.getBoundingClientRect(); zoomBy(Math.exp(e.deltaY * 0.0015), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }, { passive: false });
  stage.addEventListener('keydown', (e) => {
    const step = 0.12 * view().w; let used = true;
    if (e.key === 'ArrowLeft') panBy(-step, 0); else if (e.key === 'ArrowRight') panBy(step, 0); else if (e.key === 'ArrowUp') panBy(0, -step); else if (e.key === 'ArrowDown') panBy(0, step);
    else if (e.key === '+' || e.key === '=') zoomBy(0.7); else if (e.key === '-' || e.key === '_') zoomBy(1 / 0.7); else if (e.key === '0') fit(true);
    else if (e.key === 'Escape') { follow = null; tour = null; sel = null; act = null; resetLayers(); applyLayers(); renderInfo(); renderLists(); } else used = false;
    if (used) e.preventDefault();
  });
  function panBy(dx, dy) { cam.cx += dx; cam.cy += dy; camTo = null; follow = null; camDirty = true; if (!active) applyCam(); }
  function measure() { const r = stage.getBoundingClientRect(); if (r.width > 0 && r.height > 0) { stageW = r.width; stageH = r.height; camDirty = true; if (!active && scene) applyCam(); } }
  let ro = null;
  if (globalThis.ResizeObserver) { ro = new ResizeObserver(measure); ro.observe(stage); }

  loadScene(state.scene);

  return {
    el: root,
    enable() { active = true; measure(); if (!rafId) rafId = raf(tick); },
    disable() { active = false; if (rafId) { caf(rafId); rafId = 0; } },
    relabel() { renderScenes(); renderLists(); renderInfo(); i18n.apply(root); stage.setAttribute('aria-label', t('cut.stage.aria')); placePins(view()); pinLayer.querySelectorAll('[data-pin]').forEach((el) => { const p = scene.pins.find((q) => q.id === el.dataset.pin); el.setAttribute('aria-label', `${t('cut.pinSel', { n: p.n })}: ${i18n.pair(p.title.en, p.title.hi)}`); }); applyCam(); },
    destroy() { alive = false; active = false; if (rafId) caf(rafId); ro?.disconnect(); },
    // test / automation hooks (no DOM timing needed)
    api: { selectPin, startFollow, startAction, gotoStep, startTour, tourGo, stopTour, endAction, flyTo, zoomBy, fit, loadScene, setPaused, stepPerson: (id, d) => stepPerson(persons.find((q) => q.def.id === id), d), setLayer(id, on) { layerOn[id] = on; applyLayers(); } },
    debug: () => ({ scene: scene.id, paused, cam: { ...cam }, view: view(), layers: { ...layerOn }, moves: { ...moves }, sel, follow, tour: tour && { ...tour }, act: act && { ...act }, read: { ...(state.read[scene.id] || {}) }, people: persons.map((p) => ({ id: p.def.id, i: p.i, x: p.x, y: p.y })) }),
  };
}
