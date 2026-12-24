// Lazy-loaded atmospheric sky dome, lighting mood presets, procedural PMREM IBL & museum floor shadow disc.
// Kept separate from src/engines/three-scene.js so Home's initial static boot closure stays lean.

export const ATMOSPHERES = {
  daylight: {
    top: '#4e8fd1', mid: '#9fd0f2', bot: '#eaf5fc', fog: 0xdcedf7, fogD: 0.009,
    hemiSky: 0xdfeeff, hemiGround: 0x7c694e, hemiI: 0.88,
    sun: 0xfff3dc, sunI: 2.15, sunPos: [11, 18, 12],
    rim: 0x8ac4ff, rimI: 0.52, rimPos: [-12, 8, -11],
    exposure: 1.08, disc: 0xcbd5e1, discOp: 0.34,
  },
  heritage: {
    top: '#5b8bbd', mid: '#d8be98', bot: '#f7ebd8', fog: 0xeee1ca, fogD: 0.0095,
    hemiSky: 0xffe8c2, hemiGround: 0x78593c, hemiI: 0.85,
    sun: 0xffe2b5, sunI: 2.35, sunPos: [13, 15, 11],
    rim: 0x8dbde8, rimI: 0.48, rimPos: [-12, 8, -10],
    exposure: 1.06, disc: 0xb8a388, discOp: 0.36,
  },
  monsoon: {
    top: '#2e4e6e', mid: '#6e90a8', bot: '#cfdce5', fog: 0xbfd0dc, fogD: 0.011,
    hemiSky: 0xc3d8ea, hemiGround: 0x45584a, hemiI: 0.9,
    sun: 0xf4f0e4, sunI: 1.65, sunPos: [9, 17, 10],
    rim: 0x79b8e0, rimI: 0.65, rimPos: [-11, 9, -9],
    exposure: 1.05, disc: 0x94a8b8, discOp: 0.3,
  },
  forest: {
    top: '#3f7fb5', mid: '#a2d2ca', bot: '#e7f2ea', fog: 0xd9eae0, fogD: 0.01,
    hemiSky: 0xdff5ee, hemiGround: 0x4f6342, hemiI: 0.88,
    sun: 0xfff0cc, sunI: 2.25, sunPos: [10, 18, 11],
    rim: 0x8bd6b8, rimI: 0.5, rimPos: [-11, 8, -10],
    exposure: 1.05, disc: 0x99b3a1, discOp: 0.32,
  },
  arid: {
    top: '#4e8bc4', mid: '#e2cba5', bot: '#f7ebd2', fog: 0xefe0c3, fogD: 0.0085,
    hemiSky: 0xffefd2, hemiGround: 0xa47d4e, hemiI: 0.92,
    sun: 0xffe8c0, sunI: 2.45, sunPos: [14, 17, 9],
    rim: 0x9ac8f2, rimI: 0.45, rimPos: [-12, 7, -10],
    exposure: 1.04, disc: 0xc8b290, discOp: 0.34,
  },
  ocean: {
    top: '#0c2c4a', mid: '#1f648e', bot: '#a6d5ec', fog: 0x2a6990, fogD: 0.0075,
    hemiSky: 0x9cdbff, hemiGround: 0x163850, hemiI: 0.95,
    sun: 0xeaf7ff, sunI: 2.1, sunPos: [9, 19, 12],
    rim: 0x40bfff, rimI: 0.65, rimPos: [-12, 8, -9],
    exposure: 1.08, disc: 0x3b769b, discOp: 0.25,
  },
  twilight: {
    top: '#080e24', mid: '#16284f', bot: '#324872', fog: 0x142442, fogD: 0.01,
    hemiSky: 0x4968a6, hemiGround: 0x1c2233, hemiI: 0.62,
    sun: 0xbdd2ff, sunI: 0.85, sunPos: [-10, 15, 10],
    rim: 0xffb970, rimI: 0.5, rimPos: [10, 5, -9],
    exposure: 1.16, disc: 0x2c3f63, discOp: 0.3,
  },
  space: {
    top: '#030816', mid: '#091930', bot: '#122947', fog: 0x071324, fogD: 0.0,
    hemiSky: 0x7cb8ff, hemiGround: 0x10243d, hemiI: 0.72,
    sun: 0xfff7ea, sunI: 2.45, sunPos: [14, 10, 14],
    rim: 0x38bdf8, rimI: 0.8, rimPos: [-12, 6, -12],
    exposure: 1.08, disc: 0x1e3a5f, discOp: 0.16,
  },
  civic: {
    top: '#396ea5', mid: '#97bee0', bot: '#ecf2f8', fog: 0xdee8f2, fogD: 0.008,
    hemiSky: 0xe6f0ff, hemiGround: 0x7a6a58, hemiI: 0.9,
    sun: 0xfff5e4, sunI: 2.15, sunPos: [11, 19, 12],
    rim: 0x99ccff, rimI: 0.5, rimPos: [-12, 8, -11],
    exposure: 1.06, disc: 0xb8c5d6, discOp: 0.34,
  },
  transparent: {
    top: null, fogD: 0,
    hemiSky: 0xdff0ff, hemiGround: 0x5c5344, hemiI: 0.9,
    sun: 0xfff3de, sunI: 2.0, sunPos: [10, 14, 11],
    rim: 0x7fc8ff, rimI: 0.58, rimPos: [-11, 7, -10],
    exposure: 1.08, disc: null, discOp: 0,
  },
};

export function makeGradientTex(THREE, top, mid, bot) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 4; c.height = 512;
  const ctx = c.getContext?.('2d');
  if (!ctx) return null;
  const g = ctx.createLinearGradient(0, 0, 0, c.height);
  g.addColorStop(0, top); g.addColorStop(0.54, mid); g.addColorStop(1, bot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, c.width, c.height);
  const tex = new THREE.CanvasTexture(c);
  if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function makeStarfield(THREE) {
  const count = 420;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  let seed = 1337;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < count; i++) {
    const r = 72 + rnd() * 14;
    const th = rnd() * Math.PI * 2;
    const ph = Math.acos(2 * rnd() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.cos(ph);
    pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    const bright = 0.65 + rnd() * 0.35;
    const tint = rnd() < 0.22;
    col[i * 3] = tint ? bright * 0.72 : bright;
    col[i * 3 + 1] = tint ? bright * 0.88 : bright;
    col[i * 3 + 2] = bright;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ size: 0.45, vertexColors: true, transparent: true, opacity: 0.88, sizeAttenuation: true, depthWrite: false, fog: false });
  return new THREE.Points(geo, mat);
}

export function makeEnvMap(THREE, renderer) {
  if (typeof document === 'undefined' || !THREE.PMREMGenerator) return null;
  try {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128;
    const ctx = c.getContext?.('2d');
    if (!ctx) return null;
    const g = ctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0, '#cfe8ff'); g.addColorStop(0.32, '#f6f9ff');
    g.addColorStop(0.5, '#fff4df'); g.addColorStop(0.56, '#b09a7c'); g.addColorStop(1, '#4a3d30');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 128);
    const spot = (x, y, r, col) => {
      const rg = ctx.createRadialGradient(x, y, 2, x, y, r);
      rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    };
    spot(190, 26, 38, 'rgba(255,248,225,0.95)');
    spot(64, 34, 32, 'rgba(180,225,255,0.72)');
    const eq = new THREE.CanvasTexture(c);
    eq.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.SRGBColorSpace) eq.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envRT = pmrem.fromEquirectangular(eq);
    eq.dispose(); pmrem.dispose();
    return envRT;
  } catch { return null; }
}

export function makeFloorDiscTex(THREE) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 256; c.height = 256;
  const ctx = c.getContext?.('2d');
  if (!ctx) return null;
  const rg = ctx.createRadialGradient(128, 128, 22, 128, 128, 126);
  rg.addColorStop(0, 'rgba(15,23,42,0.38)'); rg.addColorStop(0.56, 'rgba(15,23,42,0.16)');
  rg.addColorStop(0.84, 'rgba(15,23,42,0.04)'); rg.addColorStop(1, 'rgba(15,23,42,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

export function createAtmosphereRig({ THREE, scene, renderer, hemi, sun, rim, vrStage, lowGraphics }) {
  let skyMesh = null, skyTex = null, shadowDisc = null, discTex = null, floorRing = null, stars = null;
  let envRT = null;
  if (!lowGraphics) {
    envRT = makeEnvMap(THREE, renderer);
    if (envRT) scene.environment = envRT.texture;
  }
  return {
    apply(mode) {
      const cfg = ATMOSPHERES[mode] || ATMOSPHERES.daylight;
      hemi.color.setHex(cfg.hemiSky); hemi.groundColor.setHex(cfg.hemiGround); hemi.intensity = cfg.hemiI;
      sun.color.setHex(cfg.sun); sun.intensity = cfg.sunI; sun.position.set(...cfg.sunPos);
      rim.color.setHex(cfg.rim); rim.intensity = cfg.rimI; rim.position.set(...cfg.rimPos);
      if (THREE.ACESFilmicToneMapping) renderer.toneMappingExposure = cfg.exposure;
      if (cfg.top) {
        const nextTex = makeGradientTex(THREE, cfg.top, cfg.mid, cfg.bot);
        if (!skyMesh) {
          skyMesh = new THREE.Mesh(
            new THREE.SphereGeometry(95, 28, 18),
            new THREE.MeshBasicMaterial({ map: nextTex, side: THREE.BackSide, depthWrite: false, fog: false }),
          );
          scene.add(skyMesh);
        } else {
          skyTex?.dispose?.();
          skyMesh.material.map = nextTex;
          skyMesh.material.needsUpdate = true;
        }
        skyTex = nextTex;
        skyMesh.visible = true;
      } else if (skyMesh) {
        skyMesh.visible = false;
      }
      const needStars = mode === 'space' || mode === 'twilight';
      if (needStars && !stars) {
        stars = makeStarfield(THREE);
        scene.add(stars);
      }
      if (stars) stars.visible = needStars;
      scene.fog = cfg.fogD > 0 ? new THREE.FogExp2(cfg.fog, cfg.fogD) : null;
      if (vrStage && cfg.disc != null) {
        if (!shadowDisc) {
          discTex = makeFloorDiscTex(THREE);
          shadowDisc = new THREE.Mesh(
            new THREE.CircleGeometry(14.5, 48),
            new THREE.MeshBasicMaterial({ map: discTex, transparent: true, opacity: 0.72, depthWrite: false }),
          );
          shadowDisc.rotation.x = -Math.PI / 2; shadowDisc.position.y = -3.03;
          scene.add(shadowDisc);
        }
        if (!floorRing) {
          floorRing = new THREE.Mesh(
            new THREE.RingGeometry(11.6, 11.78, 72),
            new THREE.MeshBasicMaterial({ color: cfg.disc, transparent: true, opacity: cfg.discOp, side: THREE.DoubleSide, depthWrite: false }),
          );
          floorRing.rotation.x = -Math.PI / 2; floorRing.position.y = -3.02;
          scene.add(floorRing);
        } else {
          floorRing.material.color.setHex(cfg.disc);
          floorRing.material.opacity = cfg.discOp;
        }
        shadowDisc.visible = mode !== 'space';
        floorRing.visible = true;
      } else if (floorRing) {
        floorRing.visible = false;
        if (shadowDisc) shadowDisc.visible = false;
      }
    },
    dispose() {
      skyTex?.dispose?.();
      discTex?.dispose?.();
      envRT?.dispose?.();
    },
  };
}
