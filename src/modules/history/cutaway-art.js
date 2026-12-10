// Shared pen-and-watercolour drawing helpers for history cutaways. Pure string builders; 1 unit = 1 metre; y grows downward.
// No text is drawn inside scenes: every label is a bilingual pin, so language switching never needs a redraw.
export const INK = '#3b2b1d';
const f = (n) => Math.round(n * 100) / 100;

export const DEFS = `<defs>
<linearGradient id="cutSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8e8"/><stop offset="1" stop-color="#f8ecce"/></linearGradient>
<linearGradient id="cutDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9bf8c"/><stop offset="1" stop-color="#8c7248"/></linearGradient>
<pattern id="cutBrick" width="3.2" height="1.6" patternUnits="userSpaceOnUse"><rect width="3.2" height="1.6" fill="#c46a43"/><rect x=".05" y=".05" width="1.5" height=".7" fill="#cf7650"/><rect x="1.65" y=".05" width="1.5" height=".7" fill="#b85d38"/><rect x="-.75" y=".85" width="1.5" height=".7" fill="#b95f3a"/><rect x=".85" y=".85" width="1.5" height=".7" fill="#d07a52"/><rect x="2.45" y=".85" width="1.5" height=".7" fill="#bd6440"/><path d="M0 .8H3.2M1.6 0V.8M.8 .8V1.6M2.4 .8V1.6M0 1.6H3.2" stroke="#7d3b20" stroke-width=".09" fill="none"/><path d="M.1 .1H1.4M1.7 .1H3M.9 .9H2.2" stroke="#e29a74" stroke-width=".05" opacity=".6"/></pattern>
<pattern id="cutMud" width="3.6" height="1.8" patternUnits="userSpaceOnUse"><rect width="3.6" height="1.8" fill="#d3b27a"/><rect x=".05" y=".05" width="1.7" height=".8" fill="#dcbd88"/><rect x="1.85" y=".05" width="1.7" height=".8" fill="#c9a76d"/><rect x="-.85" y=".95" width="1.7" height=".8" fill="#caa86e"/><rect x=".95" y=".95" width="1.7" height=".8" fill="#d9ba84"/><rect x="2.75" y=".95" width="1.7" height=".8" fill="#cfae75"/><path d="M0 .9H3.6M1.8 0V.9M.9 .9V1.8M2.7 .9V1.8M0 1.8H3.6" stroke="#a5834d" stroke-width=".09" fill="none"/><path d="M.3 .3l.4.1M2.2 .5l.5-.1M1.2 1.3l.4.1M3.1 1.5l.3-.1" stroke="#8c6d3a" stroke-width=".06"/></pattern>
<pattern id="cutStone" width="9" height="3" patternUnits="userSpaceOnUse"><rect width="9" height="3" fill="#e2cd9b"/><rect x=".08" y=".08" width="4.3" height="1.35" fill="#ebd8a8"/><rect x="4.55" y=".08" width="4.3" height="1.35" fill="#d8c18c"/><rect x="-2.2" y="1.58" width="4.3" height="1.35" fill="#dcc590"/><rect x="2.3" y="1.58" width="4.3" height="1.35" fill="#e8d4a2"/><rect x="6.8" y="1.58" width="4.3" height="1.35" fill="#d6be88"/><path d="M0 1.5H9M4.47 0V1.5M2.2 1.5V3M6.7 1.5V3M0 3H9" stroke="#9c8250" stroke-width=".12" fill="none"/><path d="M.2 .2H4.2M4.7 .2H8.7M2.4 1.7H6.5" stroke="#fff6dc" stroke-width=".08" opacity=".7"/></pattern>
<pattern id="cutEarth" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#d6bb88"/><circle cx=".6" cy=".7" r=".12" fill="#a8895a"/><circle cx="2.1" cy="1.6" r=".1" fill="#a8895a"/><circle cx="1.2" cy="2.5" r=".13" fill="#b79a68"/></pattern>
<pattern id="cutWater" width="3" height="1.2" patternUnits="userSpaceOnUse"><rect width="3" height="1.2" fill="#8ec2dc"/><path d="M0 .6Q.75 .1 1.5 .6T3 .6" stroke="#fff" stroke-opacity=".55" stroke-width=".1" fill="none"/></pattern>
<pattern id="cutField" width="1.4" height="1" patternUnits="userSpaceOnUse"><rect width="1.4" height="1" fill="#8a6a3d"/><path d="M0 .5H1.4" stroke="#5d4527" stroke-width=".12"/></pattern>
<pattern id="cutWheat" width="1.2" height="2.4" patternUnits="userSpaceOnUse"><path d="M.3 2.4V.5M.9 2.4V.7" stroke="#b8923a" stroke-width=".1"/><ellipse cx=".3" cy=".45" rx=".14" ry=".4" fill="#d9b24c"/><ellipse cx=".9" cy=".65" rx=".14" ry=".4" fill="#d9b24c"/></pattern>
</defs>`;

const ink = (extra = '') => `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke" ${extra}`;
export const R = (x, y, w, h, fill, extra = '') => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" ${extra}/>`;
export const BR = (x, y, w, h, fill = 'url(#cutBrick)', extra = '') => R(x, y, w, h, fill, `${ink()} ${extra}`);
export const P = (pts, fill, extra = '') => `<polygon points="${pts.map(([x, y]) => `${f(x)},${f(y)}`).join(' ')}" fill="${fill}" ${ink(extra)}/>`;
export const L = (d, stroke = INK, extra = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="1" vector-effect="non-scaling-stroke" ${extra}/>`;
export const C = (cx, cy, r, fill, extra = '') => `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="${fill}" ${ink(extra)}/>`;
export const E = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}" ${ink(extra)}/>`;
export const G = (layer, body, extra = '') => `<g data-layer="${layer}" ${extra}>${body}</g>`;
/** Dashed outline = reconstructed (not surviving) structure. */
export const RECON = 'stroke-dasharray="5 3" fill-opacity=".72"';
/** Flame / hot glow. */
/** Slow rising smoke wisps (animated in CSS; static when reduced motion is on). */
export const SMOKE = (x, y, s = 1) => [0, 1, 2].map((k) => `<circle class="cut-smoke" cx="${f(x + (k - 1) * 0.25 * s)}" cy="${f(y)}" r="${f((0.35 + k * 0.12) * s)}" fill="#6d6a66" style="animation-delay:-${k * 1.3}s"/>`).join('');
export const FLAME = (x, y, s = 1) => `<g class="cut-flame">` + `<path d="M${f(x)} ${f(y)}q${f(-0.5 * s)} ${f(-1 * s)} 0 ${f(-2 * s)}q${f(0.2 * s)} ${f(0.6 * s)} ${f(0.5 * s)} ${f(0.9 * s)}q${f(0.2 * s)} ${f(0.6 * s)} ${f(-0.5 * s)} ${f(1.1 * s)}z" fill="#f08a24" stroke="#c4501b" stroke-width=".8" vector-effect="non-scaling-stroke"/>` + `</g>` + SMOKE(x, y - 2.2 * s, s);
/** A bullock (zebu) in side view, ~1.4 m at the hump. */
export const OX = (x, y, dir = 1, col = '#e8e0cf') => `<g transform="translate(${f(x)} ${f(y)}) scale(${dir} 1)">${E(0, -1.0, 1.1, .55, col)}${C(1.25, -1.35, .3, col)}${E(-.15, -1.62, .35, .28, col)}<path d="M-.8 -.6V0M-.35 -.6V0M.5 -.6V0M.95 -.6V0" stroke="${INK}" stroke-width=".13"/><path d="M1.5 -1.5l.3 -.3" stroke="${INK}" stroke-width=".09"/></g>`;
/** Solid-disc cart wheel and bed (terracotta-model type). */
export const CART = (x, y, dir = 1, load = '') => `<g transform="translate(${f(x)} ${f(y)}) scale(${dir} 1)">${C(0, -.5, .5, '#8b5a2b')}${C(0, -.5, .1, '#3b2b1d')}${R(-1.6, -1.35, 3.2, .35, '#a8743c', ink())}${load}<path d="M1.6 -1.2L3.5 -.9" stroke="${INK}" stroke-width=".12"/></g>`;
/** Pot (round jar). */
export const POT = (x, y, s = 1, col = '#b9552f') => `<path d="M${f(x - .35 * s)} ${f(y)}q${f(-.2 * s)} ${f(-.5 * s)} ${f(.05 * s)} ${f(-.8 * s)}h${f(.6 * s)}q${f(.25 * s)} ${f(.3 * s)} ${f(.05 * s)} ${f(.8 * s)}z" fill="${col}" ${ink()}/>`;
/** A mud-brick/brick wall with a surviving base and a reconstructed upper part; returns [survive, recon]. */
export function wallParts(x, w, top, base, surviveTo, fillLow = 'url(#cutBrick)', fillUp = 'url(#cutMud)') {
  return [BR(x, surviveTo, w, base - surviveTo, fillLow), BR(x, top, w, surviveTo - top, fillUp, RECON)];
}

/** Give every pin a display slot in the sky (px, py) so numbered pins never overlap at full-scene zoom; the kit draws a leader line
 *  and snaps pins back onto their feature (x, y) when the learner zooms in. Mutates and returns the array. */
export function spreadPins(pins, worldW, rows = [6, 15]) {
  const order = [...pins].sort((a, b) => a.x - b.x), step = (worldW - 24) / Math.max(1, order.length - 1);
  order.forEach((p, i) => { p.px = Math.round((12 + i * step) * 10) / 10; p.py = rows[i % rows.length]; });
  return pins;
}

/** Seamless extension of sky and earth beyond the world rectangle, so wide stages never show empty paper above or below a scene. */
export const BG = (w, h) => `<rect x="-400" y="-200" width="${w + 800}" height="200.5" fill="#bcd8e8"/><rect x="-400" y="${h - 0.5}" width="${w + 800}" height="220" fill="#8c7248"/>`;

/** A schematic standing person (about 1.6 m at s=1), for background crowds and props. */
export const MAN = (x, y, col = '#8b5a2b', s = 1, carry = false) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})"><path d="M-.12 -.8L-.14 0M.12 -.8L.14 0" stroke="#6b4a2a" stroke-width=".16" stroke-linecap="round"/><path d="M-.3 -1.5Q-.36 -1 -.3 -.7L.3 -.7Q.36 -1 .3 -1.5Z" fill="${col}" stroke="#2b2b2b" stroke-width=".04"/><path d="M-.28 -.85h.56l-.04 -.42h-.48z" fill="#efe6d2"/><circle cx="0" cy="-1.74" r=".24" fill="#c68b5a" stroke="#2b2b2b" stroke-width=".04"/><path d="M-.25 -1.78Q-.2 -2.04 .05 -2Q.26 -1.96 .25 -1.74Q.1 -1.86 -.25 -1.78Z" fill="#2b1d12"/>${carry ? '<path d="M-.5 -1.7q.5 -.5 1 0" stroke="#8b5a2b" stroke-width=".12" fill="none"/><ellipse cx="0" cy="-2.1" rx=".5" ry=".28" fill="#b9552f" stroke="#2b2b2b" stroke-width=".04"/>' : ''}</g>`;
/** A tree with a rounded crown that sways gently (CSS). */
export const TREE = (x, y, s = 1, col = '#5f8a3c') => `<g class="cut-sway" style="transform-origin:${f(x)}px ${f(y)}px"><path d="M${f(x)} ${f(y)}q.2 ${f(-2.6 * s)} 0 ${f(-4.2 * s)}" stroke="#6b4a2a" stroke-width="${f(0.5 * s)}" fill="none" stroke-linecap="round"/><ellipse cx="${f(x)}" cy="${f(y - 5.4 * s)}" rx="${f(2.6 * s)}" ry="${f(2.2 * s)}" fill="${col}" stroke="${INK}" stroke-width=".7" vector-effect="non-scaling-stroke"/><ellipse cx="${f(x - 1.3 * s)}" cy="${f(y - 4.8 * s)}" rx="${f(1.6 * s)}" ry="${f(1.3 * s)}" fill="#7aa64b" fill-opacity=".7"/></g>`;
/** A sheaf / haystack. */
export const SHEAF = (x, y, s = 1) => `<path d="M${f(x - 0.5 * s)} ${f(y)}Q${f(x - 0.6 * s)} ${f(y - 1.1 * s)} ${f(x)} ${f(y - 1.6 * s)}Q${f(x + 0.6 * s)} ${f(y - 1.1 * s)} ${f(x + 0.5 * s)} ${f(y)}Z" fill="#d9b24a" stroke="${INK}" stroke-width=".6" vector-effect="non-scaling-stroke"/><path d="M${f(x - 0.3 * s)} ${f(y - 0.7 * s)}h${f(0.6 * s)}" stroke="#8b5a2b" stroke-width=".6" vector-effect="non-scaling-stroke"/>`;
/** Reeds at a water's edge. */
export const REED = (x, y, n = 5) => Array.from({ length: n }, (_, i) => `<path d="M${f(x + i * 0.5)} ${f(y)}q${f((i % 2 ? 1 : -1) * 0.4)} -1.4 ${f((i % 2 ? 1 : -1) * 0.2)} ${f(-2.4 - (i % 3) * 0.5)}" stroke="#6f8a3a" stroke-width=".8" fill="none" vector-effect="non-scaling-stroke"/>`).join('');
/** A faint far shore of small houses and trees, for depth behind the main section (alpha-lowered). */
export function FAR_TOWN(x0, x1, y, seed = 3) {
  let s = seed >>> 0; const r = () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); let out = '';
  for (let x = x0; x < x1; x += 5 + r() * 6) {
    const w = 3 + r() * 3.5, h = 1.4 + r() * 1.8;
    out += r() < 0.28 ? `<ellipse cx="${f(x + 1)}" cy="${f(y - 2.2)}" rx="1.5" ry="1.7" fill="#6f8a5a"/>` : `<rect x="${f(x)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" fill="#b98f66"/><rect x="${f(x - 0.2)}" y="${f(y - h - 0.35)}" width="${f(w + 0.4)}" height=".35" fill="#8b6a46"/>`;
  }
  return `<g opacity=".55" pointer-events="none">${out}</g>`;
}
