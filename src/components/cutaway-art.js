// Shared living pen-and-watercolour SVG primitives for EduVerse cutaways across all disciplines.
// Pure string builders (zero DOM, zero <text> so bilingual EN/HI switching never needs a redraw).
// Coordinate system: 1 SVG unit = 1 metre (or scaled schematic unit); y grows downward.
export const INK = '#3b2b1d';
export const f = (n) => Math.round(n * 100) / 100;

export const DEFS = `<defs>
<linearGradient id="cutSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4d5e8"/><stop offset=".65" stop-color="#e8eff2"/><stop offset="1" stop-color="#f9edd2"/></linearGradient>
<linearGradient id="cutSkyWarm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7c6a5"/><stop offset=".55" stop-color="#f6dec0"/><stop offset="1" stop-color="#fbf1dc"/></linearGradient>
<linearGradient id="cutSkyDusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6084a8"/><stop offset=".55" stop-color="#a8bfd4"/><stop offset="1" stop-color="#f3dfc1"/></linearGradient>
<linearGradient id="cutSkyMonsoon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e8ca0"/><stop offset=".6" stop-color="#a3b8c6"/><stop offset="1" stop-color="#d8e1e6"/></linearGradient>
<linearGradient id="cutDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9bf8c"/><stop offset="1" stop-color="#8c7248"/></linearGradient>
<linearGradient id="cutRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a29384"/><stop offset=".5" stop-color="#7c6f64"/><stop offset="1" stop-color="#574e47"/></linearGradient>
<linearGradient id="cutSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9a574"/><stop offset="1" stop-color="#7c5d3a"/></linearGradient>
<linearGradient id="cutSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4e9ec2"/><stop offset="1" stop-color="#1e5c82"/></linearGradient>
<pattern id="cutBrick" width="1.6" height=".8" patternUnits="userSpaceOnUse"><rect width="1.6" height=".8" fill="#c46a43"/><path d="M0 .4H1.6M.8 0V.4M0 .4V.8M1.6 .4V.8" stroke="#7d3b20" stroke-width=".07" fill="none"/></pattern>
<pattern id="cutStone" width="2.8" height="1.4" patternUnits="userSpaceOnUse"><rect width="2.8" height="1.4" fill="#b49a79"/><path d="M0 .7H2.8M1.4 0V.7M0 .7V1.4M2.8 .7V1.4" stroke="#6f583f" stroke-width=".08" fill="none"/></pattern>
<pattern id="cutMud" width="1.8" height=".9" patternUnits="userSpaceOnUse"><rect width="1.8" height=".9" fill="#d3b27a"/><path d="M0 .45H1.8M.9 0V.45M0 .45V.9M1.8 .45V.9" stroke="#a5834d" stroke-width=".07" fill="none"/></pattern>
<pattern id="cutEarth" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#d6bb88"/><circle cx=".6" cy=".7" r=".12" fill="#a8895a"/><circle cx="2.1" cy="1.6" r=".1" fill="#a8895a"/><circle cx="1.2" cy="2.5" r=".13" fill="#b79a68"/></pattern>
<pattern id="cutWater" width="3" height="1.2" patternUnits="userSpaceOnUse"><rect width="3" height="1.2" fill="#77b6d6"/><path d="M0 .6Q.75 .1 1.5 .6T3 .6" stroke="#fff" stroke-opacity=".58" stroke-width=".11" fill="none"/></pattern>
<pattern id="cutField" width="1.4" height="1" patternUnits="userSpaceOnUse"><rect width="1.4" height="1" fill="#8a6a3d"/><path d="M0 .5H1.4" stroke="#5d4527" stroke-width=".12"/></pattern>
<pattern id="cutWheat" width="1.2" height="2.4" patternUnits="userSpaceOnUse"><path d="M.3 2.4V.5M.9 2.4V.7" stroke="#b8923a" stroke-width=".1"/><ellipse cx=".3" cy=".45" rx=".14" ry=".4" fill="#d9b24c"/><ellipse cx=".9" cy=".65" rx=".14" ry=".4" fill="#d9b24c"/></pattern>
<pattern id="cutRoof" width="1.4" height=".8" patternUnits="userSpaceOnUse"><rect width="1.4" height=".8" fill="#a94a2e"/><path d="M0 .4Q.35 .8 .7 .4T1.4 .4" stroke="#6f2d1b" stroke-width=".08" fill="none"/></pattern>
<pattern id="cutHatch" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="2" stroke="#3b2b1d" stroke-opacity=".16" stroke-width=".2"/></pattern>
</defs>`;

export const SK = `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`;
const ink = (extra = '') => `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke" ${extra}`;
export const R = (x, y, w, h, fill, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" ${extra}/>`;
export const BR = (x, y, w, h, fill = 'url(#cutBrick)', extra = '') => R(x, y, w, h, fill, `${ink()} ${extra}`);
export const P = (pts, fill, extra = '') => `<polygon points="${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' ')}" fill="${fill}" ${ink(extra)}/>`;
export const L = (d, stroke = INK, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="1" vector-effect="non-scaling-stroke" ${extra}/>`;
export const C = (cx, cy, r, fill, extra = '') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" ${ink(extra)}/>`;
export const E = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${ink(extra)}/>`;
export const G = (layer, body, extra = '') => `<g data-layer="${layer}" ${extra}>${body}</g>`;
export const HID = 'style="opacity:0;visibility:hidden"';
/** Dashed outline = reconstructed / hypothetical / unexcavated structure. */
export const RECON = 'stroke-dasharray="5 3" fill-opacity=".72"';

/** Animated flame / furnace / oil lamp glow. */
export const FLAME = (x, y, s = 1) => `<g class="cut-anim-flame" style="transform-box:fill-box;transform-origin:50% 100%"><path d="M${f(x)} ${f(y)}q${f(-0.5 * s)} ${f(-1 * s)} 0 ${f(-2 * s)}q${f(0.2 * s)} ${f(0.6 * s)} ${f(0.5 * s)} ${f(0.9 * s)}q${f(0.2 * s)} ${f(0.6 * s)} ${f(-0.5 * s)} ${f(1.1 * s)}z" fill="#f08a24" stroke="#c4501b" stroke-width=".8" vector-effect="non-scaling-stroke"/></g>`;

/** Gently rising curl of smoke above kilns, hearths, or chimneys. */
export const SMOKE = (x, y, s = 1, delay = 0) => `<g class="cut-anim-smoke" style="animation-delay:${f(delay)}s"><path d="M${f(x)} ${f(y)}q${f(-1.2 * s)} ${f(-2.6 * s)} ${f(0.6 * s)} ${f(-5 * s)}t${f(-0.4 * s)} ${f(-5 * s)}" stroke="#7e7971" stroke-width="${f(2.2 * s)}" stroke-linecap="round" fill="none" opacity=".48" vector-effect="non-scaling-stroke"/></g>`;

/** Slowly drifting watercolour cloud. */
export const CLOUD = (x, y, s = 1, delay = 0, col = '#ffffff') => `<g class="cut-anim-drift" style="animation-delay:${f(delay)}s" opacity=".78"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(9 * s)}" ry="${f(2.6 * s)}" fill="${col}"/><ellipse cx="${f(x - 4 * s)}" cy="${f(y + 0.6 * s)}" rx="${f(5.5 * s)}" ry="${f(2 * s)}" fill="${col}"/><ellipse cx="${f(x + 4.5 * s)}" cy="${f(y + 0.5 * s)}" rx="${f(5.2 * s)}" ry="${f(1.9 * s)}" fill="${col}"/></g>`;

/** Subtle drifting bird V-silhouette. */
export const BIRD = (x, y, s = 1, delay = 0) => `<path class="cut-anim-drift" style="animation-delay:${f(delay)}s" d="M${f(x - 1.6 * s)} ${f(y)}q${f(0.8 * s)} ${f(-1 * s)} ${f(1.6 * s)} ${f(0.2 * s)}q${f(0.8 * s)} ${f(-1.2 * s)} ${f(1.6 * s)} ${f(-0.2 * s)}" fill="none" stroke="${INK}" stroke-width="1" opacity=".55" vector-effect="non-scaling-stroke"/>`;

/** Fluttering pennant / fort banner on a pole. */
export const FLAG = (x, y, h = 7, col = '#c2410c', dir = 1) => `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x)}" y2="${f(y - h)}" stroke="${INK}" stroke-width="1.3" vector-effect="non-scaling-stroke"/><g class="cut-anim-flag" style="transform-box:fill-box;transform-origin:${dir > 0 ? '0%' : '100%'} 50%"><polygon points="${f(x)},${f(y - h)} ${f(x + dir * 5.2)},${f(y - h + 1.1)} ${f(x + dir * 3.8)},${f(y - h + 2.1)} ${f(x + dir * 5.2)},${f(y - h + 3.1)} ${f(x)},${f(y - h + 3.3)}" fill="${col}" stroke="${INK}" stroke-width=".7" vector-effect="non-scaling-stroke"/></g>`;

/** Slowly rotating spoked wheel (Persian wheel rahat / waterwheel / mill / chakra). */
export function WHEEL(cx, cy, r = 4, spokes = 8, col = '#8b5a2b', buckets = false, dur = 16) {
  let sp = '';
  for (let i = 0; i < spokes; i++) {
    const a = (i / spokes) * Math.PI * 2;
    const x2 = cx + Math.cos(a) * r, y2 = cy + Math.sin(a) * r;
    sp += `<line x1="${f(cx)}" y1="${f(cy)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${col}" stroke-width="1.2" vector-effect="non-scaling-stroke"/>`;
    if (buckets) sp += POT(x2, y2 + 0.35, 0.55, '#a24d2b');
  }
  return `<g class="cut-anim-wheel" style="transform-box:fill-box;transform-origin:50% 50%;animation-duration:${f(dur)}s">${sp}<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * 0.16)}" fill="${INK}"/></g>`;
}

/** Animated marching-dash directional flow path (water, trade, cash, complaint escalation). */
export const FLOW = (d, col = '#1f6fb2', w = 2.6, extra = '') => `<path class="cut-anim-flow" d="${d}" fill="none" stroke="${col}" stroke-width="${f(w)}" stroke-dasharray="4 3" stroke-linecap="round" vector-effect="non-scaling-stroke" ${extra}/>`;

/** Buoyant rocking boat/ship wrapper. */
export const BOB = (body, delay = 0) => `<g class="cut-anim-bob" style="transform-box:fill-box;transform-origin:50% 80%;animation-delay:${f(delay)}s">${body}</g>`;

/** Gentle wind-swaying leafy tree (banyan / neem / mango). */
export const TREE = (x, gy, h = 9, col = '#538243', delay = 0) => `<g class="cut-anim-sway" style="transform-box:fill-box;transform-origin:50% 100%;animation-delay:${f(delay)}s"><path d="M${f(x)} ${f(gy)}L${f(x)} ${f(gy - h * 0.55)}" stroke="#6b4a2a" stroke-width="${f(Math.max(0.55, h * 0.08))}" stroke-linecap="round"/>${E(x, gy - h * 0.72, h * 0.42, h * 0.3, col, 'opacity=".92"')}${E(x - h * 0.25, gy - h * 0.6, h * 0.24, h * 0.2, '#447036', 'stroke="none" opacity=".75"')}${E(x + h * 0.24, gy - h * 0.62, h * 0.22, h * 0.18, '#669952', 'stroke="none" opacity=".75"')}</g>`;

/** Gentle swaying palm tree. */
export const PALM = (x, gy, h = 10, delay = 0) => `<g class="cut-anim-sway" style="transform-box:fill-box;transform-origin:50% 100%;animation-delay:${f(delay)}s"><path d="M${f(x)} ${f(gy)}Q${f(x + 0.8)} ${f(gy - h * 0.5)} ${f(x + 0.2)} ${f(gy - h)}" stroke="#6b4a2a" stroke-width=".7" fill="none"/>${[-45, -18, 18, 45].map((a) => `<ellipse cx="${f(x + 0.2)}" cy="${f(gy - h)}" rx="${f(h * 0.3)}" ry=".55" fill="#4f8a3a" transform="rotate(${a} ${f(x + 0.2)} ${f(gy - h)})" stroke="${INK}" stroke-width=".06"/>`).join('')}</g>`;

/** Monsoon rain streaks inside a bounding box (pure SVG lines with animated drop). */
export function RAIN(x, y, w, h, n = 22) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const rx = x + ((i * 37) % 100) / 100 * w;
    const ry = y + ((i * 53) % 100) / 100 * (h * 0.6);
    const delay = (i % 7) * 0.18;
    out += `<line class="cut-anim-rain" style="animation-delay:${f(delay)}s" x1="${f(rx)}" y1="${f(ry)}" x2="${f(rx - 2)}" y2="${f(ry + 5.5)}" stroke="#3f86b5" stroke-width="1.2" stroke-linecap="round" opacity=".68" vector-effect="non-scaling-stroke"/>`;
  }
  return out;
}

/** Round pot / amphora / jar. */
export const POT = (x, y, s = 1, col = '#b9552f') => `<path d="M${f(x - 0.35 * s)} ${f(y)}q${f(-0.2 * s)} ${f(-0.5 * s)} ${f(0.05 * s)} ${f(-0.8 * s)}h${f(0.6 * s)}q${f(0.25 * s)} ${f(0.3 * s)} ${f(0.05 * s)} ${f(0.8 * s)}z" fill="${col}" ${ink()}/>`;

/** Stack of coins (rupees / savings / tax). */
export function COINS(x, y, n = 4, col = '#e6b422', r = 1.2) {
  let s = '';
  for (let i = 0; i < n; i++) s += E(x, y - i * 0.72, r, r * 0.36, col, `stroke="${INK}" stroke-width=".6" vector-effect="non-scaling-stroke"`);
  return s;
}

/** A bullock (zebu) in side view, ~1.4 m at the hump. */
export const OX = (x, y, dir = 1, col = '#e8e0cf') => `<g transform="translate(${f(x)} ${f(y)}) scale(${dir} 1)">${E(0, -1.0, 1.1, 0.55, col)}${C(1.25, -1.35, 0.3, col)}${E(-0.15, -1.62, 0.35, 0.28, col)}<path d="M-.8 -.6V0M-.35 -.6V0M.5 -.6V0M.95 -.6V0" stroke="${INK}" stroke-width=".13"/><path d="M1.5 -1.5l.3 -.3" stroke="${INK}" stroke-width=".09"/></g>`;

/** Solid-disc cart wheel and bed. */
export const CART = (x, y, dir = 1, load = '') => `<g transform="translate(${f(x)} ${f(y)}) scale(${dir} 1)">${C(0, -0.5, 0.5, '#8b5a2b')}${C(0, -0.5, 0.1, '#3b2b1d')}${R(-1.6, -1.35, 3.2, 0.35, '#a8743c', ink())}${load}<path d="M1.6 -1.2L3.5 -.9" stroke="${INK}" stroke-width=".12"/></g>`;

/** Small ship/dhow silhouette in side view. */
export const DHOW = (x, y, dir = 1, sailCol = '#f4e7c8', hullCol = '#7c4d25', cargo = '') => `<g transform="translate(${f(x)} ${f(y)}) scale(${dir} 1)"><path d="M-10 0q10 3.8 20 0l3 -4h-26z" fill="${hullCol}" ${SK}/><path d="M-10 -4H13" stroke="${INK}" stroke-width=".3"/><path d="M0 -4V-16" stroke="${INK}" stroke-width=".32"/><path d="M.4 -15.4L9.2 -7L.4 -6.4Z" fill="${sailCol}" ${SK}/>${cargo}</g>`;

/** A mud-brick/brick wall with a surviving base and a reconstructed upper part; returns [survive, recon]. */
export function wallParts(x, w, top, base, surviveTo, fillLow = 'url(#cutBrick)', fillUp = 'url(#cutMud)') {
  return [BR(x, surviveTo, w, base - surviveTo, fillLow), BR(x, top, w, surviveTo - top, fillUp, RECON)];
}

/** Spread pins across sky rows so numbered pins never overlap at full-scene overview; snaps back on zoom. */
export function spreadPins(pins, worldW, rows = [6, 15]) {
  const order = [...pins].sort((a, b) => a.x - b.x);
  const step = (worldW - 24) / Math.max(1, order.length - 1);
  order.forEach((p, i) => {
    p.px = Math.round((12 + i * step) * 10) / 10;
    p.py = rows[i % rows.length];
  });
  return pins;
}

/** Seamless sky & earth bleed beyond the world rectangle so wide monitors never show blank gaps. */
export const BG = (w, h, sky = '#b4d5e8', earth = '#8c7248') => `<rect x="-400" y="-200" width="${w + 800}" height="200.5" fill="${sky}"/><rect x="-400" y="${h - 0.5}" width="${w + 800}" height="220" fill="${earth}"/>`;
