import * as i18n from '../../core/i18n.js';
const freeObj = (o) => { o.geometry?.dispose?.(); const m = o.material; if (!m) return; for (const x of Array.isArray(m) ? m : [m]) { if (!x) continue; for (const k of ['map','bumpMap','normalMap','roughnessMap','metalnessMap','emissiveMap']) if (x[k] && !x[k].userData?.shared) x[k].dispose?.(); x.dispose?.(); } };
export function makeToolkit(api, labelHost) {
  const { THREE, scene } = api, group = new THREE.Group(); scene.add(group);
  let labels = [], animated = [];
  const clear = () => { api.clearPickables?.(); animated = []; for (const c of [...group.children]) { group.remove(c); c.traverse(freeObj); } labelHost?.replaceChildren(); labels = []; };
  const mat = (color, { rough = 0.72, metal = 0.08, ...rest } = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...rest });
  const mk = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
  const box = (w, h, d, m, x, y, z) => mk(new THREE.BoxGeometry(w, h, d), m, x, y, z);
  const cyl = (rt, rb, h, s, m, x, y, z) => mk(new THREE.CylinderGeometry(rt, rb, h, s), m, x, y, z);
  const cone = (r, h, s, m, x, y, z) => mk(new THREE.ConeGeometry(r, h, s), m, x, y, z);
  const sph = (r, m, x, y, z, s = 18) => mk(new THREE.SphereGeometry(r, s, Math.round(s * 0.75)), m, x, y, z);
  function addTree(x, y, z, s = 1, col = 0x2e7d32) { const g = new THREE.Group(); g.add(cyl(0.11 * s, 0.16 * s, 0.8 * s, 8, mat(0x6d4c41), 0, 0.4 * s, 0), sph(0.55 * s, mat(col), 0, 1.05 * s, 0, 14), sph(0.42 * s, mat(col + 0x0a140a), 0.25 * s, 0.9 * s, 0.12 * s, 12)); g.position.set(x, y, z); group.add(g); return g; }
  function addHouse(x, y, z, wC = 0xebd4b0, rC = 0xb8522d, s = 1, glow = false) { const g = new THREE.Group(), r = cone(0.82 * s, 0.52 * s, 4, mat(rC), 0, s, 0); r.rotation.y = Math.PI / 4; g.add(box(s, 0.75 * s, 0.9 * s, mat(wC, glow ? { emissive: 0xffb74d, emissiveIntensity: 0.45 } : {}), 0, 0.375 * s, 0), r); g.position.set(x, y, z); group.add(g); return g; }
  function addLabel(v, en, hi, sel = false) { if (!labelHost) return; const el = document.createElement('span'); el.className = sel ? 'gl-lbl is-selected' : 'gl-lbl'; el.innerHTML = i18n.pairHtml(en, hi, { block: true }); labelHost.append(el); labels.push({ v, el, en, hi, w: 0, h: 0 }); }
  function place(show = true) {
    if (!labelHost || !labels.length) return; const W = labelHost.clientWidth || 0, H = labelHost.clientHeight || 0, act = [];
    for (const l of labels) { const q = api.project(l.v); if (!show || !q.visible) { l.el.hidden = true; continue; } l.el.hidden = false; l.w ||= l.el.offsetWidth || 110; l.h ||= l.el.offsetHeight || 28; act.push({ l, x: q.x, y: q.y, w: Math.min(l.w, Math.max(80, (W || 400) - 16)), h: l.h }); }
    for (let p = 0; p < 5; p++) {
      for (let i = 0; i < act.length; i++) for (let j = i + 1; j < act.length; j++) { const a = act[i], b = act[j], px = (a.w + b.w) * 0.5 + 8, py = (a.h + b.h) * 0.5 + 6; if (Math.abs(b.x - a.x) < px && Math.abs(b.y - a.y) < py) { const d = (py - Math.abs(b.y - a.y)) * 0.54; if (b.y >= a.y) { a.y -= d; b.y += d; } else { a.y += d; b.y -= d; } } }
      if (W && H) for (const q of act) { const hx = Math.min(q.w, W - 12) * 0.5 + 6, hy = q.h * 0.5 + 8; q.x = Math.max(hx, Math.min(W - hx, q.x)); q.y = Math.max(hy, Math.min(H - hy, q.y)); }
    }
    for (const q of act) q.l.el.style.transform = `translate(${q.x.toFixed(0)}px,${q.y.toFixed(0)}px) translate(-50%,-50%)`;
  }
  const addPlinth = (tC = 0x6ba368, rC = 0x6e533e, w = 15, d = 10) => { group.add(box(w, 0.9, d, mat(rC, { rough: 0.92 }), 0, -2.55, 0), box(w - 0.3, 0.25, d - 0.3, mat(tC, { rough: 0.88 }), 0, -2, 0)); };
  return { THREE, scene, group, api, clear, mat, box, cyl, cone, sph, addTree, addHouse, addLabel, addPlinth, place, relabel: () => labels.forEach((l) => { l.el.innerHTML = i18n.pairHtml(l.en, l.hi, { block: true }); l.w = 0; l.h = 0; }), pick: (m, en, hi, x = {}) => api.markPickable?.(m, { en, hi, ...x }), setAtmosphere: (m) => api.setAtmosphere?.(m), animated, tick: (now) => { for (const a of animated) a.fn(now * 0.001); if (animated.length) api.invalidate(); }, dispose: () => { clear(); scene.remove(group); } };
}
export const wrapDioramaBuilder = (fn) => (api, labelHost) => { const tk = makeToolkit(api, labelHost); let sig0 = ''; return { update(S = {}) { const s = JSON.stringify(S); if (s === sig0) return; sig0 = s; tk.clear(); fn(tk, S); if (tk.animated.length) api.setPlaying(true); api.invalidate(); }, place: tk.place, relabel: tk.relabel, tick: tk.tick, dispose: tk.dispose }; };
