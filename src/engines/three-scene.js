import { startWebXRSession } from './xr.js';
let tp, ap;
export const loadThree = () => (tp ??= import('../../vendor/three/three.module.min.js'));
const loadAtm = () => (ap ??= import('./three-atmosphere.js'));
const freeMat = (m) => { if (!m) return; for (const k of ['map','bumpMap','normalMap','roughnessMap','metalnessMap','emissiveMap','alphaMap']) if (m[k] && !m[k].userData?.shared) m[k].dispose?.(); m.dispose?.(); };
export async function createScene(host, { lowGraphics = false, reducedMotion = false, onTick, onAfterRender, onPick, view: iv, autoRotate = false, vrStage = false, atmosphere } = {}) {
  const THREE = await loadThree(), R = new THREE.WebGLRenderer({ antialias: !lowGraphics, alpha: true, powerPreference: lowGraphics ? 'low-power' : 'high-performance' });
  R.setPixelRatio(lowGraphics ? 1 : Math.min(2, window.devicePixelRatio || 1));
  if (THREE.SRGBColorSpace) R.outputColorSpace = THREE.SRGBColorSpace;
  if (THREE.ACESFilmicToneMapping) { R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.08; }
  if (!lowGraphics && R.shadowMap) { R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; }
  const el = R.domElement; el.className = 'gl'; el.tabIndex = 0; el.style.cssText = 'cursor:grab;touch-action:none'; host.append(el);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(38, 1, 0.1, 260), stereo = new THREE.StereoCamera(); stereo.aspect = 0.5; stereo.eyeSep = 0.064;
  const d0 = new THREE.Vector3(0, -0.55, 0), target = d0.clone(), gT = d0.clone(), iA = iv?.az ?? 0.58, iP = iv?.pol ?? 1.12, iR = iv?.r ?? 20.5;
  const v = { az: iA, pol: iP, r: iR }, g = { az: iA, pol: iP, r: iR };
  let raf = 0, dirty = true, tw = null, dead = false, lost = false, rot = autoRotate && !reducedMotion, stOn = false, xr = null, gB = null, gOn = false, drag = false, hov = 0, sL = true, rig = null, aM = atmosphere || (vrStage ? 'daylight' : 'transparent');
  const own = [], pks = [], rc = new THREE.Raycaster(), ptr = new THREE.Vector2(), sz = () => [host.clientWidth || 600, host.clientHeight || 380];
  const hemi = new THREE.HemisphereLight(0xdfeeff, 0x7c694e, 0.9), sun = new THREE.DirectionalLight(0xfff3dc, 2.05), rim = new THREE.DirectionalLight(0x8ac4ff, 0.52);
  sun.position.set(11, 18, 12); rim.position.set(-12, 8, -11);
  if (!lowGraphics) { sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { near: 2, far: 52, left: -13.5, right: 13.5, top: 13.5, bottom: -13.5 }); sun.shadow.bias = -5e-4; sun.shadow.normalBias = 0.03; sun.shadow.radius = 2.5; }
  scene.add(hemi, sun, rim);
  const sched = () => { if (!raf && !dead && !xr && !lost) raf = requestAnimationFrame(frame); };
  const setAtm = (m) => { aM = m; if (rig) { rig.apply(m); dirty = true; sched(); return; } if (!vrStage && m === 'transparent') return; loadAtm().then((x) => { if (!dead) { rig = x.createAtmosphereRig({ THREE, scene, renderer: R, hemi, sun, rim, vrStage, lowGraphics }); rig.apply(aM); dirty = true; sched(); } }).catch(() => {}); };
  if (vrStage || atmosphere) setAtm(aM);
  const put = () => { const s = Math.sin(v.pol); camera.position.set(target.x + v.r * s * Math.sin(v.az), target.y + v.r * Math.cos(v.pol), target.z + v.r * s * Math.cos(v.az)); camera.lookAt(target); };
  const resize = () => { const [w, h] = sz(); R.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = true; sched(); };
  const ro = new ResizeObserver(resize); ro.observe(host); let last = performance.now();
  const render = () => {
    if (lost) return; put();
    if (stOn && !xr) { const [w, h] = sz(), hw = w >> 1; camera.updateMatrixWorld(); stereo.update(camera); R.setScissorTest(true); R.setScissor(0, 0, hw, h); R.setViewport(0, 0, hw, h); R.render(scene, stereo.cameraL); R.setScissor(hw, 0, w - hw, h); R.setViewport(hw, 0, w - hw, h); R.render(scene, stereo.cameraR); R.setScissorTest(false); R.setViewport(0, 0, w, h); }
    else { R.setScissorTest(false); R.render(scene, camera); }
    onAfterRender?.(stOn, sL);
  };
  function frame(now = performance.now()) {
    raf = 0; if (dead) return; const dt = Math.min(0.08, Math.max(1e-3, (now - last) / 1e3)); last = now; let damp = false;
    if (tw) { const k = Math.min(1, (now - tw.t0) / tw.d), e = 1 - (1 - k) ** 3; for (const a of ['az','pol','r']) { v[a] = g[a] = tw.f[a] + (tw.t[a] - tw.f[a]) * e; } target.lerpVectors(tw.tf, tw.tt, e); gT.copy(target); if (k >= 1) tw = null; dirty = true; }
    else if (!reducedMotion) { const al = 1 - Math.exp(-11 * dt); if (Math.abs(g.az - v.az) > 4e-4 || Math.abs(g.pol - v.pol) > 4e-4 || Math.abs(g.r - v.r) > 4e-3 || target.distanceTo(gT) > 3e-3) { for (const a of ['az','pol','r']) v[a] += (g[a] - v[a]) * al; target.lerp(gT, al); damp = dirty = true; } else { Object.assign(v, g); target.copy(gT); } }
    if (rot && !tw && !reducedMotion && !drag) { v.az = g.az += dt * 0.22; dirty = true; }
    onTick?.(now, dt); if (dirty || api.playing) { render(); dirty = false; } if (tw || damp || api.playing || rot || stOn) sched();
  }
  const onGyro = (e) => { if (!gOn || e.alpha == null || e.beta == null) return; gB ??= { a: e.alpha, b: e.beta, az: g.az, pol: g.pol }; g.az = gB.az - (e.alpha - gB.a) * Math.PI / 180; g.pol = Math.min(3.04, Math.max(0.15, gB.pol + (e.beta - gB.b) * Math.PI / 300)); dirty = true; sched(); };
  const onLost = (e) => { e.preventDefault(); lost = true; cancelAnimationFrame(raf); raf = 0; }, onRest = () => { lost = false; dirty = true; sched(); };
  el.addEventListener('webglcontextlost', onLost); el.addEventListener('webglcontextrestored', onRest);
  const pickAt = (cx, cy, s) => { const r = el.getBoundingClientRect(); let nx = (cx - r.left) / Math.max(1, r.width) * 2 - 1; if (s) nx = nx < 0 ? (nx + 0.5) * 2 : (nx - 0.5) * 2; ptr.set(nx, -((cy - r.top) / Math.max(1, r.height)) * 2 + 1); rc.setFromCamera(ptr, camera); let o = rc.intersectObjects(pks, true)[0]?.object; while (o && !o.userData?.pickInfo) o = o.parent; return o?.userData?.pickInfo || null; };
  const api = {
    THREE, scene, camera, renderer: R, target, playing: false, lowGraphics, setAtmosphere: setAtm,
    setShowLabels: (x) => (sL = !!x, dirty = true, sched(), sL), isShowLabels: () => sL,
    invalidate: () => { dirty = true; sched(); }, track: (o) => (own.push(o), o),
    markPickable: (m, info) => (m.userData.pickInfo = info, pks.push(m), m), clearPickables: () => { pks.length = 0; },
    setPlaying: (x) => { api.playing = !!x; if (x) sched(); }, setAutoRotate: (x) => { rot = !!x && !reducedMotion; if (rot) sched(); }, isAutoRotate: () => rot,
    setStereo: (x) => { stOn = !!x; gOn = stOn && typeof window.DeviceOrientationEvent !== 'undefined'; gB = null; window[gOn ? 'addEventListener' : 'removeEventListener']('deviceorientation', onGyro); dirty = true; sched(); return stOn; }, isStereo: () => stOn,
    flyTo: (tv, d = 800) => { const t = { az: tv.az ?? g.az, pol: tv.pol ?? g.pol, r: tv.r ?? g.r }, td = tv.target ? new THREE.Vector3(tv.target.x ?? gT.x, tv.target.y ?? gT.y, tv.target.z ?? gT.z) : gT.clone(); if (reducedMotion || d <= 0) { Object.assign(v, t); Object.assign(g, t); target.copy(td); gT.copy(td); tw = null; dirty = true; sched(); } else { tw = { f: { ...v }, t, tf: target.clone(), tt: td, t0: performance.now(), d }; sched(); } },
    async enterWebXR(onEnd) { if (xr) { await xr.end().catch(() => {}); return false; } const s = await startWebXRSession(R, () => { xr = null; R.setAnimationLoop(null); dirty = true; sched(); onEnd?.(); }); if (!s) return false; xr = s; cancelAnimationFrame(raf); raf = 0; R.setAnimationLoop((n) => { onTick?.(n || performance.now(), 0.016); R.render(scene, camera); }); return true; },
    preset: (p) => api.flyTo({ ...({ overview: { az: iA, pol: iP, r: iR }, close: { az: 0.34, pol: 1.18, r: Math.max(10, iR * 0.62) }, section: { az: 0, pol: 1.53, r: iR * 0.96 }, top: { az: 0, pol: 0.24, r: iR * 0.94 } }[p] || { az: iA, pol: iP, r: iR }), target: { x: d0.x, y: d0.y, z: d0.z } }, 580),
    project: (v3) => { const q = v3.clone().project(camera), [w, h] = sz(); return { x: (q.x * 0.5 + 0.5) * (stOn ? w / 2 : w), y: (-q.y * 0.5 + 0.5) * h, visible: q.z > -1 && q.z < 1 }; },
    dispose: () => { dead = true; cancelAnimationFrame(raf); ro.disconnect(); el.removeEventListener('webglcontextlost', onLost); el.removeEventListener('webglcontextrestored', onRest); window.removeEventListener('deviceorientation', onGyro); if (xr) { try { xr.end(); } catch {} xr = null; } R.setAnimationLoop(null); scene.traverse((o) => { o.geometry?.dispose?.(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach(freeMat); }); rig?.dispose?.(); own.forEach((o) => o.dispose?.()); R.dispose(); R.forceContextLoss?.(); el.remove(); },
  };
  const pm = new Map(); let pin = 0, dn = null;
  el.addEventListener('pointerdown', (e) => { el.setPointerCapture(e.pointerId); pm.set(e.pointerId, { x: e.clientX, y: e.clientY }); dn = { x: e.clientX, y: e.clientY }; drag = true; tw = null; el.style.cursor = 'grabbing'; if (pm.size === 2) { const [a, b] = [...pm.values()]; pin = Math.hypot(a.x - b.x, a.y - b.y); } });
  el.addEventListener('pointermove', (e) => {
    const p = pm.get(e.pointerId);
    if (!p) { if (onPick && pks.length && e.pointerType === 'mouse' && performance.now() - hov > 90) { hov = performance.now(); el.style.cursor = pickAt(e.clientX, e.clientY, false) ? 'pointer' : 'grab'; } return; }
    if (pm.size === 1) { g.az -= (e.clientX - p.x) * 72e-4; g.pol = Math.min(3.04, Math.max(0.14, g.pol - (e.clientY - p.y) * 72e-4)); if (reducedMotion) { v.az = g.az; v.pol = g.pol; } }
    p.x = e.clientX; p.y = e.clientY;
    if (pm.size === 2) { const [a, b] = [...pm.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pin) { g.r = Math.min(36, Math.max(7.2, g.r * (pin / d))); if (reducedMotion) v.r = g.r; } pin = d; }
    api.invalidate();
  });
  const end = (e) => { if (dn && pm.size === 1 && onPick && pks.length && Math.hypot(e.clientX - dn.x, e.clientY - dn.y) < 6) { const i = pickAt(e.clientX, e.clientY, stOn); if (i) onPick(i); } dn = null; pm.delete(e.pointerId); pin = 0; if (!pm.size) { drag = false; el.style.cursor = 'grab'; } };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  el.addEventListener('wheel', (e) => { e.preventDefault(); g.r = Math.min(36, Math.max(7.2, g.r * (1 + Math.sign(e.deltaY) * 0.09))); if (reducedMotion) v.r = g.r; api.invalidate(); }, { passive: false });
  el.addEventListener('keydown', (e) => { const k = { ArrowLeft: () => (g.az -= 0.14), ArrowRight: () => (g.az += 0.14), ArrowUp: () => (g.pol = Math.max(0.14, g.pol - 0.12)), ArrowDown: () => (g.pol = Math.min(3.04, g.pol + 0.12)), '+': () => (g.r = Math.max(7.2, g.r * 0.9)), '-': () => (g.r = Math.min(36, g.r * 1.1)), r: () => api.preset('overview'), R: () => api.preset('overview') }[e.key]; if (k) { e.preventDefault(); k(); if (reducedMotion) Object.assign(v, g); api.invalidate(); } });
  resize(); put(); if (rot) sched(); return api;
}
