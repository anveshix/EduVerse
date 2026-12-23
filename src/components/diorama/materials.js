// Zero-network, cached procedural PBR texture & material factory for EduVerse 3D dioramas.
// All generated CanvasTextures are marked `userData.shared = true` so scene disposal never corrupts the cache.
// Gracefully degrades to clean untextured PBR materials when 2D canvas is unavailable (e.g. JSDOM tests).

const texCache = new Map();

function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w = 256, h = 256) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext?.('2d');
  return ctx ? { c, ctx } : null;
}

function toTex(THREE, canvas, { repeatX = 1, repeatY = 1, srgb = true, wrap = true } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb && THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
  if (wrap) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.anisotropy = 4;
  tex.userData.shared = true;
  tex.needsUpdate = true;
  return tex;
}

function speckle(ctx, w, h, seed, count, colors, minR = 1, maxR = 3.5, alpha = 0.25) {
  const r = rng(seed);
  ctx.globalAlpha = alpha;
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(r() * colors.length)];
    const x = r() * w, y = r() * h, rad = minR + r() * (maxR - minR);
    ctx.beginPath(); ctx.arc(x, y, rad, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}

const GENERATORS = {
  grass(ctx, w, h) {
    const r = rng(101);
    ctx.fillStyle = '#4e8a43'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 102, 220, ['#3d7335', '#64a34f', '#5a9447', '#35662e'], 3, 14, 0.35);
    for (let i = 0; i < 900; i++) {
      const x = r() * w, y = r() * h, len = 3 + r() * 7;
      ctx.strokeStyle = r() < 0.5 ? '#6db356' : '#3a6f30';
      ctx.globalAlpha = 0.4; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (r() - 0.5) * 4, y - len); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  },
  dryGrass(ctx, w, h) {
    ctx.fillStyle = '#a48d52'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 111, 300, ['#8e7844', '#bba466', '#9b834b', '#c9b578'], 2, 12, 0.38);
    speckle(ctx, w, h, 112, 500, ['#736035', '#d6c48a'], 0.8, 2.2, 0.35);
  },
  moss(ctx, w, h) {
    ctx.fillStyle = '#336c3e'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 121, 300, ['#275530', '#448249', '#2f6237', '#5a7038'], 3, 16, 0.4);
    speckle(ctx, w, h, 122, 420, ['#6b5239', '#7d9e54'], 1, 3, 0.25);
  },
  soil(ctx, w, h) {
    ctx.fillStyle = '#6e4e37'; ctx.fillRect(0, 0, w, h);
    // Layered geological soil cutaway: topsoil -> subsoil -> fractured bedrock
    const bands = [
      [0, 0.14, '#4e7c3e'],
      [0.14, 0.34, '#6b4428'],
      [0.34, 0.66, '#7c5c42'],
      [0.66, 0.84, '#5e5046'],
      [0.84, 1.0, '#3e3a38'],
    ];
    for (const [a, b, col] of bands) {
      ctx.fillStyle = col;
      ctx.fillRect(0, a * h, w, (b - a) * h + 1);
    }
    const r = rng(131);
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = 'rgba(20,16,12,0.22)'; ctx.lineWidth = 2;
      ctx.beginPath();
      const base = h * [0.14, 0.34, 0.66, 0.84, 0.5, 0.74][i];
      for (let x = 0; x <= w; x += 8) {
        const y = base + Math.sin(x * 0.05 + i * 2) * 3.5 + (r() - 0.5) * 1.5;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    speckle(ctx, w, h, 132, 340, ['#9c8468', '#46372c', '#8a7a6a', '#2b2623'], 1, 4.5, 0.32);
  },
  strata(ctx, w, h) {
    const r = rng(141);
    const cols = ['#b88d60', '#966b47', '#c9a97c', '#7a614a', '#a9855e', '#6f5f50', '#d1b588', '#8d6643'];
    let y = 0;
    while (y < h) {
      const th = 14 + Math.floor(r() * 24);
      ctx.fillStyle = cols[Math.floor(r() * cols.length)];
      ctx.fillRect(0, y, w, th + 2);
      ctx.fillStyle = 'rgba(30,20,12,0.16)';
      ctx.fillRect(0, y + th - 2, w, 2);
      y += th;
    }
    speckle(ctx, w, h, 142, 420, ['#4d3826', '#ead8b8', '#68513c'], 0.8, 2.8, 0.25);
  },
  sandstone(ctx, w, h) {
    const r = rng(151);
    ctx.fillStyle = '#cfa97a'; ctx.fillRect(0, 0, w, h);
    const rows = 8, rh = h / rows;
    for (let row = 0; row < rows; row++) {
      const off = (row % 2) * 32;
      for (let x = -32; x < w + 32; x += 64) {
        const bw = 62, bh = rh - 2;
        const shade = Math.floor((r() - 0.5) * 26);
        ctx.fillStyle = `rgb(${208 + shade},${168 + shade},${120 + shade})`;
        ctx.fillRect(x + off + 1, row * rh + 1, bw, bh);
        ctx.strokeStyle = 'rgba(92,62,36,0.28)'; ctx.lineWidth = 1.4;
        ctx.strokeRect(x + off + 1, row * rh + 1, bw, bh);
      }
    }
    speckle(ctx, w, h, 152, 320, ['#8e6843', '#ebd2ad', '#aa8155'], 1, 3, 0.22);
  },
  redSandstone(ctx, w, h) {
    const r = rng(161);
    ctx.fillStyle = '#a85336'; ctx.fillRect(0, 0, w, h);
    const rows = 8, rh = h / rows;
    for (let row = 0; row < rows; row++) {
      const off = (row % 2) * 32;
      for (let x = -32; x < w + 32; x += 64) {
        const shade = Math.floor((r() - 0.5) * 28);
        ctx.fillStyle = `rgb(${172 + shade},${84 + Math.round(shade * 0.7)},${54 + Math.round(shade * 0.5)})`;
        ctx.fillRect(x + off + 1, row * rh + 1, 62, rh - 2);
      }
    }
    speckle(ctx, w, h, 162, 300, ['#6d2c19', '#d27c5b', '#873d24'], 1, 3.2, 0.24);
  },
  brick(ctx, w, h) {
    const r = rng(171);
    ctx.fillStyle = '#b99c7c'; ctx.fillRect(0, 0, w, h); // mortar
    const rows = 12, rh = h / rows, bw = 42;
    for (let row = 0; row < rows; row++) {
      const off = (row % 2) * (bw / 2);
      for (let x = -bw; x < w + bw; x += bw) {
        const s = Math.floor((r() - 0.5) * 34);
        ctx.fillStyle = `rgb(${188 + s},${106 + Math.round(s * 0.65)},${66 + Math.round(s * 0.45)})`;
        ctx.fillRect(x + off + 1.5, row * rh + 1.5, bw - 3, rh - 3);
        ctx.fillStyle = 'rgba(255,225,190,0.08)';
        ctx.fillRect(x + off + 1.5, row * rh + 1.5, bw - 3, 2);
      }
    }
    speckle(ctx, w, h, 172, 260, ['#5f331c', '#d58c5f', '#734a31'], 0.8, 2.5, 0.2);
  },
  darkBrick(ctx, w, h) {
    const r = rng(181);
    ctx.fillStyle = '#735a46'; ctx.fillRect(0, 0, w, h);
    const rows = 12, rh = h / rows, bw = 42;
    for (let row = 0; row < rows; row++) {
      const off = (row % 2) * (bw / 2);
      for (let x = -bw; x < w + bw; x += bw) {
        const s = Math.floor((r() - 0.5) * 28);
        ctx.fillStyle = `rgb(${144 + s},${78 + Math.round(s * 0.6)},${48 + Math.round(s * 0.45)})`;
        ctx.fillRect(x + off + 1.5, row * rh + 1.5, bw - 3, rh - 3);
      }
    }
    speckle(ctx, w, h, 182, 220, ['#3d2316', '#9b6040'], 1, 2.6, 0.2);
  },
  fortStone(ctx, w, h) {
    const r = rng(191);
    ctx.fillStyle = '#6f6255'; ctx.fillRect(0, 0, w, h);
    const rows = 10, rh = h / rows;
    for (let row = 0; row < rows; row++) {
      let x = -((row % 2) * 22);
      while (x < w + 24) {
        const bw = 28 + Math.floor(r() * 34);
        const s = Math.floor((r() - 0.5) * 38);
        ctx.fillStyle = `rgb(${156 + s},${128 + Math.round(s * 0.85)},${96 + Math.round(s * 0.72)})`;
        ctx.fillRect(x + 1.5, row * rh + 1.5, bw - 3, rh - 3);
        ctx.fillStyle = 'rgba(255,244,225,0.1)';
        ctx.fillRect(x + 1.5, row * rh + 1.5, bw - 3, 2);
        x += bw;
      }
    }
    speckle(ctx, w, h, 192, 340, ['#4d4238', '#bfa380', '#586246'], 1, 3.8, 0.26);
  },
  basalt(ctx, w, h) {
    ctx.fillStyle = '#3b4958'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 201, 460, ['#28323e', '#506174', '#1f2832', '#64768a'], 1.5, 9, 0.35);
    speckle(ctx, w, h, 202, 260, ['#1b232b', '#7b8c9d'], 0.8, 2.5, 0.32);
  },
  granite(ctx, w, h) {
    ctx.fillStyle = '#9c8f7d'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 211, 680, ['#665b4c', '#d0c4b2', '#837664', '#4d4439', '#e3d8c5'], 0.8, 3.6, 0.48);
  },
  limestone(ctx, w, h) {
    ctx.fillStyle = '#c8c1b2'; ctx.fillRect(0, 0, w, h);
    const r = rng(221);
    for (let y = 0; y < h; y += 22) {
      ctx.fillStyle = r() < 0.5 ? 'rgba(90,85,74,0.12)' : 'rgba(255,250,240,0.14)';
      ctx.fillRect(0, y, w, 10 + r() * 12);
    }
    speckle(ctx, w, h, 222, 380, ['#8e887a', '#e4dfd2', '#6f695c'], 1, 3.2, 0.26);
  },
  mantle(ctx, w, h) {
    const r = rng(231);
    ctx.fillStyle = '#b4340e'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 42; i++) {
      ctx.strokeStyle = i % 2 ? '#ff7b24' : '#ffcf48';
      ctx.globalAlpha = 0.25 + r() * 0.45;
      ctx.lineWidth = 4 + r() * 10;
      ctx.beginPath();
      const y0 = r() * h;
      ctx.moveTo(0, y0);
      ctx.bezierCurveTo(w * 0.33, y0 + (r() - 0.5) * 90, w * 0.66, y0 + (r() - 0.5) * 90, w, y0 + (r() - 0.5) * 60);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    speckle(ctx, w, h, 232, 180, ['#5c1205', '#ffdf70', '#d9480f'], 3, 18, 0.28);
  },
  sand(ctx, w, h) {
    ctx.fillStyle = '#dfc189'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 12) {
      ctx.strokeStyle = y % 24 === 0 ? 'rgba(148,108,52,0.22)' : 'rgba(255,244,214,0.25)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const yy = y + Math.sin((x / w) * Math.PI * 4) * 3.5;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    speckle(ctx, w, h, 241, 450, ['#c39f62', '#f2dcb0', '#b28c50'], 0.8, 2, 0.26);
  },
  ice(ctx, w, h) {
    ctx.fillStyle = '#d4f0fc'; ctx.fillRect(0, 0, w, h);
    const r = rng(251);
    for (let i = 0; i < 28; i++) {
      ctx.strokeStyle = i % 2 ? 'rgba(56,152,210,0.24)' : 'rgba(255,255,255,0.55)';
      ctx.lineWidth = 2 + r() * 4;
      const x = r() * w;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + (r() - 0.5) * 40, h); ctx.stroke();
    }
    speckle(ctx, w, h, 252, 220, ['#ffffff', '#8ecae6'], 2, 8, 0.25);
  },
  water(ctx, w, h) {
    const r = rng(261);
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#0c7fb0'); g.addColorStop(0.5, '#0f95c4'); g.addColorStop(1, '#096d9b');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 36; i++) {
      ctx.strokeStyle = 'rgba(220,248,255,0.26)';
      ctx.lineWidth = 1.5 + r() * 2.5;
      const y = (i / 36) * h;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const yy = y + Math.sin((x / w) * Math.PI * 4 + i * 0.9) * 3;
        if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    speckle(ctx, w, h, 262, 160, ['#e0f7ff', '#074f74'], 2, 10, 0.16);
  },
  wheat(ctx, w, h) {
    ctx.fillStyle = '#cfa12b'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 16) {
      ctx.fillStyle = '#8b6318'; ctx.fillRect(0, y, w, 4);
      ctx.fillStyle = '#ebc24b'; ctx.fillRect(0, y + 4, w, 8);
      ctx.fillStyle = '#f8df7c'; ctx.fillRect(0, y + 5, w, 3);
    }
    speckle(ctx, w, h, 271, 300, ['#a67c1d', '#fce99f'], 0.8, 2.2, 0.32);
  },
  crops(ctx, w, h) {
    ctx.fillStyle = '#5c4128'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 22) {
      ctx.fillStyle = '#2d7a36'; ctx.fillRect(0, y + 3, w, 12);
      ctx.fillStyle = '#4cb050'; ctx.fillRect(0, y + 5, w, 6);
    }
    speckle(ctx, w, h, 281, 240, ['#1e5e26', '#7bd36d', '#c93c20'], 1.2, 3.2, 0.32);
  },
  wood(ctx, w, h) {
    const r = rng(291);
    ctx.fillStyle = '#8c5a34'; ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) {
      const s = Math.floor(Math.sin(y * 0.25) * 16 + (r() - 0.5) * 12);
      ctx.fillStyle = `rgb(${140 + s},${90 + Math.round(s * 0.7)},${52 + Math.round(s * 0.5)})`;
      ctx.fillRect(0, y, w, 3);
    }
    for (let y = 0; y < h; y += 64) {
      ctx.fillStyle = 'rgba(40,22,10,0.35)'; ctx.fillRect(0, y, w, 2);
    }
  },
  terracotta(ctx, w, h) {
    const r = rng(301);
    ctx.fillStyle = '#a84428'; ctx.fillRect(0, 0, w, h);
    const cols = 10, tw = w / cols, rows = 8, rh = h / rows;
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const s = Math.floor((r() - 0.5) * 24);
        ctx.fillStyle = `rgb(${182 + s},${74 + Math.round(s * 0.6)},${42 + Math.round(s * 0.4)})`;
        ctx.fillRect(col * tw + 1, row * rh + 1, tw - 2, rh - 2);
        ctx.fillStyle = 'rgba(255,220,180,0.16)';
        ctx.fillRect(col * tw + 2, row * rh + 1, 4, rh - 2);
      }
    }
  },
  solar(ctx, w, h) {
    ctx.fillStyle = '#0f2d6e'; ctx.fillRect(0, 0, w, h);
    const cellsX = 6, cellsY = 4, cw = w / cellsX, ch = h / cellsY;
    for (let y = 0; y < cellsY; y++) {
      for (let x = 0; x < cellsX; x++) {
        const g = ctx.createLinearGradient(x * cw, y * ch, (x + 1) * cw, (y + 1) * ch);
        g.addColorStop(0, '#123e96'); g.addColorStop(1, '#1d54c0');
        ctx.fillStyle = g;
        ctx.fillRect(x * cw + 2, y * ch + 2, cw - 4, ch - 4);
        ctx.strokeStyle = 'rgba(200,225,255,0.45)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(x * cw + cw * 0.5, y * ch + 2); ctx.lineTo(x * cw + cw * 0.5, (y + 1) * ch - 2); ctx.stroke();
      }
    }
    ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3;
    ctx.strokeRect(1.5, 1.5, w - 3, h - 3);
  },
  marble(ctx, w, h) {
    const r = rng(311);
    ctx.fillStyle = '#eee9de'; ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 18; i++) {
      ctx.strokeStyle = 'rgba(130,124,112,0.22)';
      ctx.lineWidth = 1 + r() * 2.5;
      ctx.beginPath();
      const y0 = r() * h;
      ctx.moveTo(0, y0);
      ctx.bezierCurveTo(w * 0.3, y0 + (r() - 0.5) * 70, w * 0.7, y0 + (r() - 0.5) * 70, w, y0 + (r() - 0.5) * 50);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(120,112,96,0.22)'; ctx.lineWidth = 1.5;
    for (let x = 0; x <= w; x += 64) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y <= h; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  },
  cobble(ctx, w, h) {
    const r = rng(321);
    ctx.fillStyle = '#90887b'; ctx.fillRect(0, 0, w, h);
    const rows = 10, rh = h / rows;
    for (let row = 0; row < rows; row++) {
      let x = -((row % 2) * 16);
      while (x < w + 16) {
        const bw = 20 + Math.floor(r() * 14);
        const s = Math.floor((r() - 0.5) * 32);
        ctx.fillStyle = `rgb(${194 + s},${180 + s},${156 + s})`;
        ctx.beginPath();
        ctx.roundRect?.(x + 1.5, row * rh + 1.5, bw - 3, rh - 3, 4);
        if (!ctx.roundRect) ctx.rect(x + 1.5, row * rh + 1.5, bw - 3, rh - 3);
        ctx.fill();
        x += bw;
      }
    }
  },
  asphalt(ctx, w, h) {
    ctx.fillStyle = '#2d3748'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 331, 680, ['#1e2533', '#475569', '#374151', '#64748b'], 0.8, 2.2, 0.35);
    // Subtle crisp center lane dashes
    ctx.fillStyle = 'rgba(241,245,249,0.7)';
    for (let x = 16; x < w; x += 64) ctx.fillRect(x, h * 0.48, 30, h * 0.04);
  },
  plaster(ctx, w, h) {
    ctx.fillStyle = '#efe0c6'; ctx.fillRect(0, 0, w, h);
    speckle(ctx, w, h, 341, 260, ['#d7c4a5', '#faf0dd', '#cbb490'], 2, 10, 0.25);
  },
  awning(ctx, w, h) {
    const sw = 32;
    for (let x = 0; x < w; x += sw) {
      ctx.fillStyle = (x / sw) % 2 === 0 ? '#c2410c' : '#fff7ed';
      ctx.fillRect(x, 0, sw, h);
    }
  },
};

export function getTexture(THREE, kind, { repeatX = 1, repeatY = 1, srgb = true, w = 256, h = 256 } = {}) {
  const key = `${kind}:${repeatX}x${repeatY}:${srgb ? 1 : 0}`;
  if (texCache.has(key)) return texCache.get(key);
  const gen = GENERATORS[kind];
  if (!gen) return null;
  const made = makeCanvas(w, h);
  if (!made) return null;
  gen(made.ctx, w, h);
  const tex = toTex(THREE, made.c, { repeatX, repeatY, srgb });
  texCache.set(key, tex);
  return tex;
}

export function pbrMat(THREE, kind, { color = 0xffffff, rough = 0.8, metal = 0.05, repeat = [1, 1], bump = 0.04, ...rest } = {}) {
  const map = getTexture(THREE, kind, { repeatX: repeat[0], repeatY: repeat[1], srgb: true });
  const bumpMap = bump > 0 && map ? getTexture(THREE, kind, { repeatX: repeat[0], repeatY: repeat[1], srgb: false }) : null;
  const opts = { color: map ? color : (rest.fallback ?? color), roughness: rough, metalness: metal, ...rest };
  delete opts.fallback;
  if (map) opts.map = map;
  if (bumpMap) { opts.bumpMap = bumpMap; opts.bumpScale = bump; }
  return new THREE.MeshStandardMaterial(opts);
}

// Reusable cached loader for bundled Natural Earth SVG texture (`assets/images/globe-world.svg`)
const urlTexCache = new Map();
export function loadSharedTexture(THREE, url, onReady) {
  if (urlTexCache.has(url)) {
    const t = urlTexCache.get(url);
    onReady?.(t);
    return t;
  }
  if (typeof Image === 'undefined') return null;
  try {
    const tex = new THREE.TextureLoader().load(url, (loaded) => {
      if (THREE.SRGBColorSpace) loaded.colorSpace = THREE.SRGBColorSpace;
      loaded.anisotropy = 4;
      loaded.userData.shared = true;
      onReady?.(loaded);
    }, undefined, () => {});
    tex.userData.shared = true;
    urlTexCache.set(url, tex);
    return tex;
  } catch {
    return null;
  }
}

export function enableShadow(obj, { cast = true, receive = true } = {}) {
  obj.traverse?.((o) => {
    if (o.isMesh) {
      o.castShadow = cast;
      o.receiveShadow = receive;
    }
  });
  return obj;
}
