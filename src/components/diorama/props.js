// Shared hyper-clear museum diorama asset builders & smart non-overlapping label placement.
// Keeps part1.js, part2.js, and bespoke 3D chapters richly detailed without duplicating geometry logic.
import * as i18n from '../../core/i18n.js';
import { pbrMat, enableShadow } from './materials.js';

// Smart 2D label placement: projects 3D anchors, clamps inside canvas, and gently separates overlapping pills.
export function placeLabelsSmart(api, labelHost, labels, showLabels = true) {
  if (!labelHost || !labels?.length) return;
  const W = labelHost.clientWidth || 0;
  const H = labelHost.clientHeight || 0;
  const active = [];

  for (const l of labels) {
    const q = api.project(l.v);
    if (!showLabels || !q.visible) {
      l.el.hidden = true;
      continue;
    }
    l.el.hidden = false;
    const w = Math.min(l.el.offsetWidth || 140, Math.max(80, (W || 400) - 16));
    const h = l.el.offsetHeight || 24;
    active.push({ l, x: q.x, y: q.y, w, h });
  }

  // Push overlapping labels cleanly apart vertically/horizontally (3 fast passes)
  for (let pass = 0; pass < 4; pass++) {
    for (let i = 0; i < active.length; i++) {
      for (let j = i + 1; j < active.length; j++) {
        const a = active[i], b = active[j];
        const padX = (a.w + b.w) * 0.5 + 6;
        const padY = (a.h + b.h) * 0.5 + 5;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        if (Math.abs(dx) < padX && Math.abs(dy) < padY) {
          const pushY = (padY - Math.abs(dy)) * 0.52;
          if (dy >= 0) { a.y -= pushY; b.y += pushY; }
          else { a.y += pushY; b.y -= pushY; }
        }
      }
    }
    // Keep strictly inside stage bounds after repulsion
    if (W && H) {
      for (const p of active) {
        const hx = Math.min(p.w, W - 12) * 0.5 + 6;
        const hy = p.h * 0.5 + 8;
        p.x = Math.max(hx, Math.min(W - hx, p.x));
        p.y = Math.max(hy, Math.min(H - hy, p.y));
      }
    }
  }

  for (const p of active) {
    p.l.el.style.transform = `translate(${p.x.toFixed(0)}px,${p.y.toFixed(0)}px) translate(-50%,-50%)`;
  }
}

// Compact museum-grade layered plinth: walnut/slate chamfered tray + geological soil cross-section + textured top deck
export function buildMuseumPlinth(THREE, group, {
  w = 15.6, d = 10.6, topKind = 'grass', topColor = 0xffffff, topFallback = 0x5ca05b,
  sideKind = 'soil', baseColor = 0x3b2f28, repeat = [3, 2], yTop = -1.88,
} = {}) {
  const g = new THREE.Group();
  // Bottom chamfered museum frame
  const baseMat = new THREE.MeshStandardMaterial({ color: baseColor, roughness: 0.65, metalness: 0.14 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(w + 0.45, 0.34, d + 0.45), baseMat);
  base.position.y = yTop - 1.18;
  g.add(base);

  // Subsurface geological cross-section cutaway block
  const sideMat = pbrMat(THREE, sideKind, { color: 0xffffff, fallback: 0x6b4e3d, rough: 0.92, repeat: [2, 1], bump: 0.05 });
  const core = new THREE.Mesh(new THREE.BoxGeometry(w, 0.84, d), sideMat);
  core.position.y = yTop - 0.62;
  g.add(core);

  // Textured top surface slab
  const topMat = topKind
    ? pbrMat(THREE, topKind, { color: topColor, fallback: topFallback, rough: 0.88, repeat, bump: 0.045 })
    : new THREE.MeshStandardMaterial({ color: topFallback, roughness: 0.88 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(w + 0.12, 0.24, d + 0.12), topMat);
  top.position.y = yTop - 0.12;
  g.add(top);

  // Subtle brass plaque strip on front edge
  const brass = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.14, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.28, metalness: 0.82 }),
  );
  brass.position.set(0, yTop - 1.18, (d + 0.45) / 2 + 0.02);
  g.add(brass);

  enableShadow(g, { cast: true, receive: true });
  group.add(g);
  return g;
}

// Organic Indian trees: 'sal', 'banyan', 'palm', 'pine', 'gold'
export function buildDetailedTree(THREE, x, y, z, { s = 1, kind = 'sal', col = 0x2f7d32 } = {}) {
  const g = new THREE.Group();
  const trunkMat = pbrMat(THREE, 'wood', { color: 0x8f6b4b, fallback: 0x6d4c41, rough: 0.92, repeat: [1, 2], bump: 0.06 });
  if (kind === 'palm') {
    const segs = 4;
    for (let i = 0; i < segs; i++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry((0.08 - i * 0.01) * s, (0.11 - i * 0.01) * s, 0.55 * s, 8), trunkMat);
      seg.position.set(i * 0.06 * s, (0.28 + i * 0.48) * s, 0);
      seg.rotation.z = -0.09;
      g.add(seg);
    }
    const frondMat = new THREE.MeshStandardMaterial({ color: col || 0x2f853c, roughness: 0.72, side: THREE.DoubleSide });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.18 * s, 1.15 * s, 4), frondMat);
      frond.scale.set(1, 1, 0.25);
      frond.position.set(0.24 * s + Math.cos(a) * 0.45 * s, 2.05 * s, Math.sin(a) * 0.45 * s);
      frond.rotation.order = 'YXZ';
      frond.rotation.y = -a + Math.PI / 2;
      frond.rotation.x = 1.2;
      g.add(frond);
    }
  } else if (kind === 'pine') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * s, 0.14 * s, 0.75 * s, 8), trunkMat);
    trunk.position.y = 0.37 * s;
    g.add(trunk);
    const leafCol = [0x1e5c33, 0x26703c, 0x2e8247];
    for (let i = 0; i < 3; i++) {
      const tier = new THREE.Mesh(
        new THREE.ConeGeometry((0.68 - i * 0.16) * s, (0.95 - i * 0.1) * s, 9),
        new THREE.MeshStandardMaterial({ color: leafCol[i], roughness: 0.85 }),
      );
      tier.position.y = (0.92 + i * 0.52) * s;
      tier.rotation.y = i * 0.4;
      g.add(tier);
    }
  } else if (kind === 'banyan') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2 * s, 0.32 * s, 1.15 * s, 10), trunkMat);
    trunk.position.y = 0.56 * s;
    g.add(trunk);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.025 * s, 0.03 * s, 1.1 * s, 6), trunkMat);
      root.position.set(Math.cos(a) * 0.62 * s, 0.52 * s, Math.sin(a) * 0.62 * s);
      g.add(root);
    }
    const baseCol = new THREE.Color(col);
    const clusters = [[0, 1.48, 0, 0.82], [-0.55, 1.26, 0.25, 0.56], [0.58, 1.28, -0.2, 0.58], [0.15, 1.25, 0.55, 0.52], [-0.22, 1.24, -0.52, 0.5]];
    for (const [cx, cy, cz, r] of clusters) {
      const m = new THREE.MeshStandardMaterial({ color: baseCol.clone().offsetHSL(0, 0, (r - 0.6) * 0.08), roughness: 0.84 });
      const lobe = new THREE.Mesh(new THREE.DodecahedronGeometry(r * s, 1), m);
      lobe.scale.set(1.12, 0.72, 1.05);
      lobe.position.set(cx * s, cy * s, cz * s);
      g.add(lobe);
    }
  } else {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * s, 0.16 * s, 0.9 * s, 8), trunkMat);
    trunk.position.y = 0.45 * s;
    g.add(trunk);
    const baseCol = new THREE.Color(kind === 'gold' ? 0xe6a817 : col);
    const clusters = [[0, 1.18, 0, 0.54], [0.3, 1.0, 0.18, 0.39], [-0.28, 1.02, -0.15, 0.41], [0.05, 1.48, -0.05, 0.36]];
    for (const [cx, cy, cz, r] of clusters) {
      const m = new THREE.MeshStandardMaterial({
        color: baseCol.clone().offsetHSL((r - 0.4) * 0.04, 0, (cy - 1.1) * 0.08),
        roughness: kind === 'gold' ? 0.55 : 0.82,
        emissive: kind === 'gold' ? 0x784a00 : 0x000000,
        emissiveIntensity: kind === 'gold' ? 0.25 : 0,
      });
      const lobe = new THREE.Mesh(new THREE.IcosahedronGeometry(r * s, 1), m);
      lobe.scale.set(1.06, 0.9, 1.04);
      lobe.position.set(cx * s, cy * s, cz * s);
      g.add(lobe);
    }
  }
  g.position.set(x, y, z);
  enableShadow(g, { cast: true, receive: true });
  return g;
}

// Authentic Indian rural/civic house with plinth, plastered walls, terracotta roof, eaves, recessed door & glowing windows
export function buildDetailedHouse(THREE, x, y, z, {
  wallCol = 0xf2e1c4, roofCol = 0xb84a2a, s = 1, glow = false, awningCol = null,
} = {}) {
  const g = new THREE.Group();
  const stonePlinth = new THREE.Mesh(
    new THREE.BoxGeometry(1.22 * s, 0.16 * s, 1.06 * s),
    pbrMat(THREE, 'sandstone', { color: 0xddd0bd, fallback: 0xa89a84, rough: 0.92 }),
  );
  stonePlinth.position.y = 0.08 * s;
  g.add(stonePlinth);

  const wallMat = pbrMat(THREE, 'plaster', { color: wallCol, fallback: wallCol, rough: 0.88, bump: 0.02 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.08 * s, 0.72 * s, 0.92 * s), wallMat);
  body.position.y = 0.52 * s;
  g.add(body);

  // Sloped pitched terracotta tiled roof with eaves
  const roofMat = pbrMat(THREE, 'terracotta', { color: roofCol, fallback: roofCol, rough: 0.78, repeat: [2, 1], bump: 0.05 });
  const roofShape = new THREE.Shape([
    new THREE.Vector2(-0.74 * s, 0),
    new THREE.Vector2(0, 0.5 * s),
    new THREE.Vector2(0.74 * s, 0),
  ]);
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 1.18 * s, bevelEnabled: false });
  roofGeo.translate(0, 0, -0.59 * s);
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.position.y = 0.86 * s;
  roof.rotation.y = Math.PI / 2;
  g.add(roof);

  // Ridge beam
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(1.22 * s, 0.06 * s, 0.08 * s), new THREE.MeshStandardMaterial({ color: 0x6b2f1c, roughness: 0.85 }));
  ridge.position.y = 1.37 * s;
  g.add(ridge);

  // Carved timber door
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(0.24 * s, 0.42 * s, 0.04 * s),
    pbrMat(THREE, 'wood', { color: 0x6b4423, fallback: 0x5c3a21, rough: 0.85 }),
  );
  door.position.set(0, 0.37 * s, 0.465 * s);
  g.add(door);

  // Shuttered windows (glowing warmly if inhabited / lit / tax-funded)
  const winMat = new THREE.MeshStandardMaterial({
    color: glow ? 0xffe49e : 0x334155,
    emissive: glow ? 0xffae34 : 0x000000,
    emissiveIntensity: glow ? 1.15 : 0,
    roughness: glow ? 0.3 : 0.45,
  });
  for (const wx of [-0.34, 0.34]) {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.21 * s, 0.21 * s, 0.04 * s), new THREE.MeshStandardMaterial({ color: 0x5c4028, roughness: 0.9 }));
    frame.position.set(wx * s, 0.56 * s, 0.46 * s);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(0.15 * s, 0.15 * s, 0.05 * s), winMat);
    pane.position.set(wx * s, 0.56 * s, 0.462 * s);
    g.add(frame, pane);
  }

  // Optional colorful market awning
  if (awningCol != null) {
    const aw = new THREE.Mesh(
      new THREE.BoxGeometry(1.12 * s, 0.05 * s, 0.46 * s),
      pbrMat(THREE, 'awning', { color: awningCol, fallback: awningCol, rough: 0.85, repeat: [2, 1], bump: 0 }),
    );
    aw.position.set(0, 0.72 * s, 0.65 * s);
    aw.rotation.x = 0.28;
    g.add(aw);
  }

  g.position.set(x, y, z);
  enableShadow(g, { cast: true, receive: true });
  return g;
}

// Soft multi-lobe volumetric-looking clouds
export function buildCloudCluster(THREE, x, y, z, s = 1, tint = 0xffffff, opacity = 0.9) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: tint, roughness: 0.95, metalness: 0, transparent: opacity < 1, opacity });
  const puffs = [[0, 0, 0, 0.62], [-0.55, -0.08, 0.1, 0.46], [0.58, -0.06, -0.08, 0.48], [0.22, 0.26, 0.1, 0.44], [-0.24, 0.2, -0.1, 0.38]];
  for (const [px, py, pz, r] of puffs) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r * s, 14, 10), mat);
    m.scale.set(1.22, 0.78, 0.95);
    m.position.set(px * s, py * s, pz * s);
    g.add(m);
  }
  g.position.set(x, y, z);
  return g;
}

// Fluted sandstone/marble classical pillar with base plinth and capital
export function buildPillar(THREE, x, y, z, h = 2.6, r = 0.2, kind = 'sandstone', color = 0xffffff) {
  const g = new THREE.Group();
  const m = pbrMat(THREE, kind, { color, fallback: 0xd9b88c, rough: kind === 'marble' ? 0.38 : 0.78, repeat: [1, 2], bump: 0.035 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(r * 2.9, r * 0.85, r * 2.9), m);
  base.position.y = r * 0.425;
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.86, r * 1.0, h, 14), m);
  shaft.position.y = r * 0.85 + h / 2;
  const cap = new THREE.Mesh(new THREE.BoxGeometry(r * 2.75, r * 0.72, r * 2.75), m);
  cap.position.y = r * 0.85 + h + r * 0.36;
  g.add(base, shaft, cap);
  g.position.set(x, y, z);
  enableShadow(g, { cast: true, receive: true });
  return g;
}

// Miniature historical Indian wooden dhow / Chola merchant vessel with curved hull, mast & lateen sail
export function buildDhowShip(THREE, s = 1, sailColor = 0xfff5db) {
  const g = new THREE.Group();
  const hullMat = pbrMat(THREE, 'wood', { color: 0x6e3b1b, fallback: 0x5c3317, rough: 0.82 });
  const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.16 * s, 0.08 * s, 0.56 * s, 10), hullMat);
  hull.scale.set(0.8, 1, 0.45);
  hull.rotation.z = Math.PI / 2;
  hull.position.y = 0.04 * s;
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.018 * s, 0.022 * s, 0.55 * s, 6), hullMat);
  mast.position.set(0.03 * s, 0.3 * s, 0);
  const sailShape = new THREE.Shape([
    new THREE.Vector2(-0.18 * s, 0.04 * s),
    new THREE.Vector2(0.05 * s, 0.46 * s),
    new THREE.Vector2(0.24 * s, 0.08 * s),
  ]);
  const sail = new THREE.Mesh(
    new THREE.ShapeGeometry(sailShape),
    new THREE.MeshStandardMaterial({ color: sailColor, side: THREE.DoubleSide, roughness: 0.72, emissive: 0x452b00, emissiveIntensity: 0.25 }),
  );
  sail.position.set(0.0, 0.1 * s, 0.01 * s);
  g.add(hull, mast, sail);
  enableShadow(g, { cast: true, receive: false });
  return g;
}

// Clean animated water plane with scrolling ripples
export function buildWaterPlane(THREE, w, d, { color = 0x0ea5e9, opacity = 0.84, y = 0, x = 0, z = 0, repeat = [3, 2] } = {}) {
  const mat = pbrMat(THREE, 'water', {
    color, fallback: color, rough: 0.16, metal: 0.12, repeat, bump: 0.04, transparent: opacity < 1, opacity,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d, 1, 1), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  mesh.userData.waterMap = mat.map;
  return mesh;
}

// Sculpted brass arrow with shaft, collar and crisp beveled arrowhead
export function buildArrow3d(THREE, dirVec, color = 0xffffff, len = 1.6, radius = 0.085) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.25, emissive: color, emissiveIntensity: 0.2 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 10), mat);
  const head = new THREE.Mesh(new THREE.ConeGeometry(radius * 2.55, 0.46, 14), mat);
  head.position.y = len / 2 + 0.22;
  g.add(shaft, head);
  g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec.clone().normalize());
  return g;
}

// Create a crisp Fresnel atmospheric rim glow sphere around a globe
export function buildAtmosphereGlow(THREE, radius, colorHex = 0x56ccf2, intensity = 0.65) {
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      cColor: { value: new THREE.Color(colorHex) },
      cIntensity: { value: intensity },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform vec3 cColor;
      uniform float cIntensity;
      varying vec3 vNormal;
      varying vec3 vView;
      void main() {
        float rim = pow(clamp(1.0 - max(0.0, dot(vNormal, -vView)), 0.0, 1.0), 3.0);
        gl_FragColor = vec4(cColor, rim * cIntensity);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    depthWrite: false,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(radius, 42, 28), mat);
}

// Re-export helper so callers can safely relabel bilingual spans
export const makeLabelEl = (en, hi, cls = 'gl-lbl') => {
  const el = document.createElement('span');
  el.className = cls;
  el.textContent = i18n.pair(en, hi);
  return el;
};
