// Shared pen-and-watercolour drawing helpers for history cutaways. Pure string builders; 1 unit = 1 metre; y grows downward.
// No text is drawn inside scenes: every label is a bilingual pin, so language switching never needs a redraw.
export const INK = '#3b2b1d';
const f = (n) => Math.round(n * 100) / 100;

export const DEFS = `<defs>
<linearGradient id="cutSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd8e8"/><stop offset="1" stop-color="#f8ecce"/></linearGradient>
<linearGradient id="cutDeep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9bf8c"/><stop offset="1" stop-color="#8c7248"/></linearGradient>
<pattern id="cutBrick" width="1.6" height=".8" patternUnits="userSpaceOnUse"><rect width="1.6" height=".8" fill="#c46a43"/><path d="M0 .4H1.6M.8 0V.4M0 .4V.8M1.6 .4V.8" stroke="#7d3b20" stroke-width=".07" fill="none"/></pattern>
<pattern id="cutMud" width="1.8" height=".9" patternUnits="userSpaceOnUse"><rect width="1.8" height=".9" fill="#d3b27a"/><path d="M0 .45H1.8M.9 0V.45M0 .45V.9M1.8 .45V.9" stroke="#a5834d" stroke-width=".07" fill="none"/></pattern>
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
/** Flame / hot glow with gentle living flicker. */
export const FLAME = (x, y, s = 1) => `<g class="cut-anim-flame" style="transform-box:fill-box;transform-origin:50% 100%"><path d="M${f(x)} ${f(y)}q${f(-0.5 * s)} ${f(-1 * s)} 0 ${f(-2 * s)}q${f(0.2 * s)} ${f(0.6 * s)} ${f(0.5 * s)} ${f(0.9 * s)}q${f(0.2 * s)} ${f(0.6 * s)} ${f(-0.5 * s)} ${f(1.1 * s)}z" fill="#f08a24" stroke="#c4501b" stroke-width=".8" vector-effect="non-scaling-stroke"/></g>`;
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
