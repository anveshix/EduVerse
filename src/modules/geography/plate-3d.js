// Builds / updates hyper-clear textured Three.js meshes for T02 plate-boundary profiles.
// Uses procedural PBR rock/mantle/basalt textures, eliminates Z-fighting, and applies smart label de-overlapping.
import { t } from '../../core/i18n.js';
import { pbrMat, enableShadow } from '../../components/diorama/materials.js';
import { placeLabelsSmart, buildArrow3d } from '../../components/diorama/props.js';

const DEPTH = 6.2;

export function createPlateView(api, labelHost) {
  const { THREE, scene } = api;
  const group = new THREE.Group();
  scene.add(group);
  api.setAtmosphere?.('daylight');

  const mats = {};
  const makeMat = (kind) => {
    if (mats[kind]) return mats[kind];
    if (kind === 'mantle') {
      mats[kind] = pbrMat(THREE, 'mantle', {
        color: 0xff8040, fallback: 0xe8691e, rough: 0.72, repeat: [2, 1], bump: 0.06,
        emissive: 0xcc3300, emissiveIntensity: 0.52,
      });
    } else if (kind === 'magma') {
      mats[kind] = pbrMat(THREE, 'mantle', {
        color: 0xffa840, fallback: 0xff5a1f, rough: 0.35, repeat: [1, 2], bump: 0.04,
        emissive: 0xff4500, emissiveIntensity: 1.05,
      });
    } else if (kind === 'oceanic') {
      mats[kind] = pbrMat(THREE, 'basalt', { color: 0x6f97bf, fallback: 0x4b6e91, rough: 0.85, repeat: [2, 1], bump: 0.07 });
    } else if (kind === 'continental') {
      mats[kind] = pbrMat(THREE, 'strata', { color: 0xe0c098, fallback: 0xb98c5a, rough: 0.88, repeat: [2, 1], bump: 0.07 });
    } else if (kind === 'continental2') {
      mats[kind] = pbrMat(THREE, 'granite', { color: 0xcba87d, fallback: 0xa57a4f, rough: 0.9, repeat: [2, 1], bump: 0.07 });
    } else if (kind === 'newcrust') {
      mats[kind] = pbrMat(THREE, 'basalt', { color: 0x4b3f4e, fallback: 0x3b2f3a, rough: 0.82, repeat: [1, 1], bump: 0.06 });
    } else if (kind === 'water') {
      mats[kind] = pbrMat(THREE, 'water', {
        color: 0x38bdf8, fallback: 0x0ea5e9, rough: 0.14, metal: 0.14, repeat: [2, 2], bump: 0.04,
        transparent: true, opacity: 0.5, depthWrite: false,
      });
    } else {
      mats[kind] = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.85 });
    }
    return mats[kind];
  };

  const clearGroup = () => {
    api.clearPickables?.();
    for (const c of [...group.children]) {
      group.remove(c);
      c.traverse((o) => { o.geometry?.dispose?.(); });
    }
  };

  let labels = [];
  const arrowMats = [];
  const extraMats = [];

  function update(p, { showLabels = true } = {}) {
    clearGroup();
    arrowMats.length = 0;
    const plan = p.view === 'plan';

    for (const sh of p.shapes) {
      const shape = plan
        ? new THREE.Shape(sh.pts.map(([a, b]) => new THREE.Vector2(a, -b)))
        : new THREE.Shape(sh.pts.map(([a, b]) => new THREE.Vector2(a, b)));
      // Slightly recess mantle & water in Z so adjacent faces never Z-fight
      const d = sh.kind === 'mantle' ? DEPTH - 0.12 : sh.kind === 'water' ? DEPTH - 0.24 : DEPTH;
      const geo = new THREE.ExtrudeGeometry(shape, { depth: plan ? 1.2 : d, bevelEnabled: false, steps: 1 });
      if (plan) {
        geo.rotateX(-Math.PI / 2);
        geo.translate(0, -1.2, 0);
      } else {
        geo.translate(0, 0, -d / 2);
      }
      const m = new THREE.Mesh(geo, makeMat(sh.kind));
      if (sh.kind === 'water') m.renderOrder = 3;
      else { m.castShadow = true; m.receiveShadow = true; }
      group.add(m);

      const KIND_LABEL = {
        mantle: ['Convecting Mantle', 'संवहनी मैंटल'],
        magma: ['Rising Magma', 'उठता मैग्मा'],
        oceanic: ['Dense Oceanic Crust', 'सघन समुद्री पर्पटी'],
        continental: ['Continental Crust', 'महाद्वीपीय पर्पटी'],
        continental2: ['Continental Crust', 'महाद्वीपीय पर्पटी'],
        newcrust: ['New Volcanic Crust', 'नई ज्वालामुखी पर्पटी'],
      };
      if (KIND_LABEL[sh.kind]) api.markPickable?.(m, { en: KIND_LABEL[sh.kind][0], hi: KIND_LABEL[sh.kind][1] });
    }

    if (plan) {
      const mg = new THREE.Mesh(new THREE.BoxGeometry(17, 2.5, 8.2), makeMat('mantle'));
      mg.position.set(0, -2.48, 0); group.add(mg);
      const st = p.stress ?? 0;
      const col = new THREE.Color(0x2563eb).lerp(new THREE.Color(0xef4444), st);
      const stripMat = new THREE.MeshBasicMaterial({ color: col });
      extraMats.push(stripMat);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 8.15), stripMat);
      strip.position.set(0, 0.08, 0); group.add(strip);
    }

    for (const line of p.strata) {
      const pts = line.map(([a, b]) => (plan ? new THREE.Vector3(a, 0.06, b) : new THREE.Vector3(a, b, DEPTH / 2 + 0.04)));
      const lineMat = new THREE.LineBasicMaterial({ color: plan ? 0xdc2626 : 0x3b2615 });
      extraMats.push(lineMat);
      group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lineMat));
      if (plan) {
        const rMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.7 });
        extraMats.push(rMat);
        const ribbon = new THREE.Mesh(new THREE.BoxGeometry(Math.max(0.1, Math.abs(line[1][0] - line[0][0])), 0.06, 0.24), rMat);
        ribbon.position.set((line[0][0] + line[1][0]) / 2, 0.06, line[0][1]);
        group.add(ribbon);
      }
    }

    const coneMat = pbrMat(THREE, 'basalt', { color: 0x7c5a40, fallback: 0x6b4a2f, rough: 0.9, bump: 0.06 });
    const lavaMat = new THREE.MeshStandardMaterial({ color: 0xff7020, emissive: 0xff3d00, emissiveIntensity: 1.5, roughness: 0.2 });
    const smokeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.45, roughness: 0.95 });
    extraMats.push(coneMat, lavaMat, smokeMat);

    for (const c of p.cones) {
      if (c.h <= 0.01) continue;
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(c.r * 0.2, c.r, c.h, 20), coneMat);
      cone.position.set(c.x, c.y + c.h / 2, 0);
      cone.castShadow = true; cone.receiveShadow = true;
      const lava = new THREE.Mesh(new THREE.SphereGeometry(c.r * 0.22, 12, 10), lavaMat);
      lava.position.set(c.x, c.y + c.h + 0.02, 0);
      const puff = new THREE.Mesh(new THREE.SphereGeometry(c.r * 0.34, 10, 8), smokeMat);
      puff.position.set(c.x + 0.12, c.y + c.h + 0.55, 0);
      group.add(cone, lava, puff);
      api.markPickable?.(cone, { en: 'Volcanic Arc Cone', hi: 'ज्वालामुखी शंकु' });
    }

    const focusMat = new THREE.MeshStandardMaterial({ color: 0xff3b30, emissive: 0xdc2626, emissiveIntensity: 1.2, roughness: 0.2 });
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xfca5a5, transparent: true, opacity: 0.8 });
    extraMats.push(focusMat, ringMat);
    for (const f of p.foci) {
      const s = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 10), focusMat);
      s.position.set(f.x, f.y, DEPTH / 2 + 0.1);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 6, 20), ringMat);
      ring.position.set(f.x, f.y, DEPTH / 2 + 0.11);
      group.add(s, ring);
    }

    for (const a of p.arrows) {
      const col = a.kind === 'mantle' ? 0xfef08a : 0xffffff;
      const g = plan
        ? buildArrow3d(THREE, new THREE.Vector3(0, 0, a.zdir), col, 2.2, 0.095)
        : buildArrow3d(THREE, new THREE.Vector3(a.dir, 0, 0), col, a.small ? 1.2 : 1.8, 0.085);
      if (plan) g.position.set(a.x, 0.38, 0);
      else g.position.set(a.x, a.y, DEPTH / 2 + 0.16);
      group.add(g);
    }

    enableShadow(group, { cast: true, receive: true });

    labels = p.labels.map((l) => ({
      key: l.key,
      v: plan ? new THREE.Vector3(l.x, 0.72, l.y) : new THREE.Vector3(l.x, l.y, DEPTH / 2 + 0.25),
    }));
    labelHost.replaceChildren(...labels.map((l) => {
      const e = document.createElement('span');
      e.className = 'gl-lbl';
      e.dataset.key = l.key;
      e.textContent = t(l.key);
      e.hidden = !showLabels;
      l.el = e;
      return e;
    }));
    api.invalidate();
  }

  function place(showLabels = true) {
    placeLabelsSmart(api, labelHost, labels, showLabels);
  }

  const relabel = () => labels.forEach((l) => { l.el.textContent = t(l.key); });

  return {
    update, place, relabel, group,
    dispose() {
      clearGroup();
      scene.remove(group);
      Object.values(mats).forEach((m) => m.dispose());
      extraMats.forEach((m) => m.dispose());
      extraMats.length = 0;
    },
  };
}
