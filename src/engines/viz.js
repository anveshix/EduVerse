// Open-source visualization & icon toolkit powered by vendored d3 (geo, scale, shape, force, array),
// topojson-client, world-atlas, datta07/INDIAN-SHAPEFILES, and lucide.
import * as d3 from '../../vendor/d3/d3-viz.esm.js';
import { iconEl, iconSvg } from './icons.js';
import { esc } from '../core/dom.js';
import { pair as P } from '../core/i18n.js';

export { d3, iconEl, iconSvg };

export const GEO = { india: null, world: null, countries: null, borders: null, land: null, plates: null };
let geoPromise = null;

export function loadGeoAll() {
  if (geoPromise) return geoPromise;
  const base = new URL('../../data/geo/', import.meta.url);
  const safeJson = (file) => fetch(new URL(file, base)).then((r) => (r.ok ? r.json() : null)).catch(() => null);
  geoPromise = Promise.all([
    safeJson('india.simplified.json'),
    safeJson('countries-110m.json'),
    safeJson('land.simplified.json'),
    safeJson('plates.simplified.json'),
  ]).then(([india, world, land, plates]) => {
    GEO.india = india;
    GEO.world = world;
    if (world?.objects?.countries) {
      GEO.countries = d3.feature(world, world.objects.countries);
      GEO.borders = d3.mesh(world, world.objects.countries, (a, b) => a !== b);
    }
    GEO.land = land?.land || null;
    GEO.plates = plates?.plates || null;
    return GEO;
  });
  return geoPromise;
}

const INDIA_BOX = {
  type: 'Feature',
  geometry: {
    type: 'Polygon',
    coordinates: [[[68.1, 6.7], [68.1, 37.1], [97.4, 37.1], [97.4, 6.7], [68.1, 6.7]]],
  },
};

export function indiaProjection(w = 640, h = 440, pad = 18) {
  const target = GEO.india || INDIA_BOX;
  return d3.geoMercator().fitExtent([[pad, pad], [w - pad, h - pad]], target);
}

/**
 * Render an India map SVG using d3.geoMercator + simplified Indian state boundaries.
 * stateColors: Map/object mapping state STNAME_SH or code -> fill color.
 * markers: [{ lon, lat, r, fill, label:{en,hi}, badge?, pulse? }]
 * paths: [{ coords:[[lon,lat],...], stroke, width, dash?, label? }]
 */
export function indiaMapSvg({
  w = 640, h = 440, stateColors = {}, selectedState = '', markers = [], paths = [],
  bgClass = 'sea-fill', aria = 'Map of India', extraSvg = '',
} = {}) {
  const proj = indiaProjection(w, h, 20);
  const pathGen = d3.geoPath(proj);
  let g = `<defs><linearGradient id="viz-sea" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#cfe9fb"/><stop offset="100%" stop-color="#e8f5fe"/></linearGradient><filter id="viz-sh" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="1" dy="2" stdDeviation="2" flood-color="#0b3052" flood-opacity=".18"/></filter></defs>`;
  g += `<rect class="${bgClass}" x="0" y="0" width="${w}" height="${h}" rx="12" style="fill:url(#viz-sea)"/>`;

  // Graticule grid over India
  for (let lon = 70; lon <= 95; lon += 5) {
    const [x] = proj([lon, 22]);
    if (x > 20 && x < w - 20) g += `<line class="grid" x1="${x.toFixed(1)}" y1="10" x2="${x.toFixed(1)}" y2="${h - 10}" opacity=".45"/><text class="txt sm mut" x="${x.toFixed(1)}" y="${h - 6}" text-anchor="middle">${lon}°E</text>`;
  }
  for (let lat = 10; lat <= 35; lat += 5) {
    const [, y] = proj([80, lat]);
    if (y > 14 && y < h - 14) g += `<line class="grid" x1="10" y1="${y.toFixed(1)}" x2="${w - 10}" y2="${y.toFixed(1)}" opacity=".45"/><text class="txt sm mut" x="8" y="${(y - 3).toFixed(1)}">${lat}°N</text>`;
  }

  if (GEO.india?.features) {
    for (const f of GEO.india.features) {
      const name = f.properties.name;
      const code = f.properties.code;
      const d = pathGen(f) || '';
      const fill = stateColors[name] || stateColors[code] || '#dce7cf';
      const sel = selectedState && (selectedState === name || selectedState === code);
      g += `<path class="india-state${sel ? ' sel' : ''}" data-state="${esc(name)}" d="${d}" fill="${esc(fill)}" stroke="${sel ? 'var(--pri)' : '#5f6f52'}" stroke-width="${sel ? '2.2' : '0.85'}"/>`;
    }
  } else {
    // Graceful vector silhouette fallback before async GeoJSON fetch finishes
    const approx = [[74.8, 34.1], [77.5, 35.5], [79.0, 32.5], [81.0, 30.2], [88.5, 27.6], [96.5, 28.9], [94.8, 24.0], [92.5, 22.0], [88.2, 21.6], [85.0, 19.5], [80.3, 13.0], [77.5, 8.1], [75.8, 11.2], [72.8, 19.0], [69.0, 22.8], [71.0, 27.5], [74.5, 31.8]];
    const d = 'M' + approx.map((c) => proj(c).map((v) => v.toFixed(1)).join(',')).join('L') + 'Z';
    g += `<path class="land-fill" d="${d}" opacity=".65"/>`;
  }

  for (const p of paths) {
    const pts = p.coords.map((c) => proj(c));
    const d = d3.line().curve(d3.curveMonotoneX)(pts);
    if (d) g += `<path d="${d}" fill="none" stroke="${esc(p.stroke || 'var(--pri)')}" stroke-width="${p.width || 3}" ${p.dash ? `stroke-dasharray="${p.dash}"` : ''} stroke-linecap="round"/>`;
  }

  for (const m of markers) {
    const pt = proj([m.lon, m.lat]);
    if (!pt) continue;
    const [x, y] = pt;
    const r = m.r || 6;
    if (m.pulse) g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r + 5}" fill="${esc(m.fill || 'var(--pri)')}" opacity=".25"/>`;
    g += `<circle class="map-pin" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${esc(m.fill || 'var(--pri)')}" stroke="#fff" stroke-width="2"/>`;
    if (m.label) {
      const txt = typeof m.label === 'string' ? m.label : P(m.label.en, m.label.hi);
      const anchor = m.anchor || (x > w * 0.72 ? 'end' : 'start');
      const dx = anchor === 'end' ? -(r + 4) : (r + 4);
      g += `<text class="txt sm b" x="${(x + dx).toFixed(1)}" y="${(y + (m.dy ?? 4)).toFixed(1)}" text-anchor="${anchor}" style="paint-order:stroke;stroke:var(--card);stroke-width:3px">${esc(txt)}</text>`;
    }
  }

  if (extraSvg) g += extraSvg;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart geomap" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
}

/**
 * Render a world map using d3-geo (NaturalEarth1 or Orthographic globe) + world-atlas countries.
 */
export function worldMapSvg({
  w = 640, h = 340, mode = 'natural', rotate = [-78, -20], bounds = null,
  countryFills = {}, markers = [], arcs = [], aria = 'World map', extraSvg = '',
} = {}) {
  let proj;
  if (mode === 'ortho') {
    proj = d3.geoOrthographic().scale(Math.min(w, h) * 0.44).translate([w / 2, h / 2]).rotate(rotate).clipAngle(90);
  } else if (bounds) {
    proj = d3.geoNaturalEarth1().fitExtent([[12, 12], [w - 12, h - 12]], bounds);
  } else {
    proj = d3.geoNaturalEarth1().scale(w / 5.7).translate([w / 2, h / 2 + 10]);
  }
  const pathGen = d3.geoPath(proj);
  let g = '';
  if (mode === 'ortho') {
    g += `<path d="${pathGen({ type: 'Sphere' })}" class="sea-fill" stroke="var(--line)" stroke-width="1.5"/>`;
  } else {
    g += `<rect class="sea-fill" x="0" y="0" width="${w}" height="${h}" rx="10"/>`;
  }
  g += `<path d="${pathGen(d3.geoGraticule10()) || ''}" fill="none" stroke="var(--line)" stroke-width="0.6" opacity=".6"/>`;

  if (GEO.countries?.features) {
    for (const f of GEO.countries.features) {
      const d = pathGen(f);
      if (!d) continue;
      const fill = countryFills[f.id] || countryFills[f.properties?.name] || '#c9d7b8';
      g += `<path d="${d}" fill="${esc(fill)}" stroke="#6e7c61" stroke-width="0.55"/>`;
    }
  } else if (GEO.land) {
    const d = pathGen({ type: 'MultiPolygon', coordinates: GEO.land });
    if (d) g += `<path d="${d}" fill="#c9d7b8" stroke="#6e7c61" stroke-width="0.6"/>`;
  }

  for (const a of arcs) {
    const geoArc = { type: 'LineString', coordinates: a.coords };
    const d = pathGen(geoArc);
    if (d) g += `<path d="${d}" fill="none" stroke="${esc(a.stroke || 'var(--pri)')}" stroke-width="${a.width || 2.8}" ${a.dash ? `stroke-dasharray="${a.dash}"` : ''} stroke-linecap="round"/>`;
  }

  for (const m of markers) {
    const pt = proj([m.lon, m.lat]);
    if (!pt) continue;
    // If orthographic, check visibility on front hemisphere
    if (mode === 'ortho') {
      const vis = d3.geoPath(proj)({ type: 'Point', coordinates: [m.lon, m.lat] });
      if (!vis) continue;
    }
    const [x, y] = pt;
    const r = m.r || 6;
    g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${esc(m.fill || 'var(--d)')}" stroke="#fff" stroke-width="2"/>`;
    if (m.label) {
      const txt = typeof m.label === 'string' ? m.label : P(m.label.en, m.label.hi);
      g += `<text class="txt sm b" x="${(x + r + 4).toFixed(1)}" y="${(y + (m.dy ?? 4)).toFixed(1)}" style="paint-order:stroke;stroke:var(--card);stroke-width:3px">${esc(txt)}</text>`;
    }
  }
  if (extraSvg) g += extraSvg;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart geomap" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;
}

/**
 * Split a bilingual label into { primary, secondary } lines for clean, non-truncated rendering.
 */
function splitBiLabel(label) {
  if (label && typeof label === 'object') {
    const en = String(label.en ?? '').trim();
    const hi = String(label.hi ?? '').trim();
    if (!hi || hi === en) return { primary: P(en, hi), secondary: '' };
    const mode = P('__EN__', '__HI__');
    if (mode === '__EN__') return { primary: en, secondary: '' };
    if (mode === '__HI__') return { primary: hi, secondary: '' };
    return { primary: en, secondary: hi };
  }
  const s = String(label ?? '').trim();
  const mode = P('__EN__', '__HI__');
  if (mode !== '__EN__' && mode !== '__HI__') {
    const m = s.match(/^(.+?)\s*\(([^()]*[\u0900-\u097f][^()]*)\)$/);
    if (m) return { primary: m[1].trim(), secondary: m[2].trim() };
  }
  return { primary: s, secondary: '' };
}

function estTextWidth(str, fontSize) {
  let u = 0;
  for (const ch of str) {
    const code = ch.codePointAt(0) || 0;
    if (code >= 0x0900 && code <= 0x097f) {
      // Combining marks take negligible advance width; base Devanagari glyphs are slightly narrower than uppercase Latin.
      if ((code >= 0x0900 && code <= 0x0903) || (code >= 0x093a && code <= 0x094f) || (code >= 0x0951 && code <= 0x0957) || (code >= 0x0962 && code <= 0x0963)) continue;
      u += 0.62;
    } else if (ch >= 'A' && ch <= 'Z') u += 0.66;
    else if (ch === ' ' || ch === 'i' || ch === 'l' || ch === 'I' || ch === '.' || ch === ',') u += 0.32;
    else u += 0.56;
  }
  return Math.ceil(u * fontSize);
}

/**
 * Intersect a ray from rectangle center (cx, cy) toward (tx, ty) with the rounded rect edge.
 */
function rectAnchor(cx, cy, rw, rh, tx, ty, pad = 2) {
  const dx = tx - cx;
  const dy = ty - cy;
  if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) return [cx, cy];
  const hw = rw / 2 + pad;
  const hh = rh / 2 + pad;
  const sx = Math.abs(dx) > 0.001 ? hw / Math.abs(dx) : Infinity;
  const sy = Math.abs(dy) > 0.001 ? hh / Math.abs(dy) : Infinity;
  const t = Math.min(sx, sy);
  return [cx + dx * t, cy + dy * t];
}

function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh, gap = 6) {
  return Math.abs(ax - bx) < (aw + bw) / 2 + gap && Math.abs(ay - by) < (ah + bh) / 2 + gap;
}

/**
 * Deterministic, collision-free concept/network layout rendered to clean interactive SVG.
 * Uses 2-line bilingual pills, rectangular edge clipping, haloed non-overlapping edge labels,
 * and optional click-to-select via `setKey` (e.g. 'focus').
 */
export function forceGraphSvg({
  w = 640, h = 360, nodes = [], links = [], activeId = '', aria = 'Concept network', setKey = '',
} = {}) {
  const count = Math.max(1, nodes.length);
  const simNodes = nodes.map((n, i) => {
    const lbl = splitBiLabel(n.label);
    const w1 = estTextWidth(lbl.primary, 12.5);
    const w2 = lbl.secondary ? estTextWidth(lbl.secondary, 10.5) : 0;
    const minW = Math.max(n.rw || 110, Math.max(w1, w2) + 28);
    const rw = Math.min(Math.max(minW, 110), Math.max(150, w * 0.28));
    const rh = lbl.secondary ? 48 : 36;
    const ang = -Math.PI / 2 + (i / count) * Math.PI * 2;
    const rx = Math.max(110, w / 2 - rw / 2 - 22);
    const ry = Math.max(66, h / 2 - rh / 2 - 22);
    return {
      ...n,
      _lbl: lbl,
      _rw: rw,
      _rh: rh,
      _fixed: typeof n.fx === 'number' && typeof n.fy === 'number',
      x: n.fx ?? (w / 2 + Math.cos(ang) * rx),
      y: n.fy ?? (h / 2 + Math.sin(ang) * ry),
    };
  });

  const byId = new Map(simNodes.map((n) => [n.id, n]));
  const simLinks = links
    .map((l) => ({ ...l, source: byId.get(l.source) || l.source, target: byId.get(l.target) || l.target }))
    .filter((l) => l.source && l.target && l.source.id !== l.target.id);

  // Only relax non-fixed nodes slightly with rectangular separation so structured layouts stay clean.
  const allFixed = simNodes.every((n) => n._fixed);
  if (!allFixed) {
    for (let iter = 0; iter < 40; iter++) {
      for (let i = 0; i < simNodes.length; i++) {
        for (let j = i + 1; j < simNodes.length; j++) {
          const a = simNodes[i];
          const b = simNodes[j];
          const px = (a._rw + b._rw) / 2 + 24;
          const py = (a._rh + b._rh) / 2 + 24;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          if (Math.abs(dx) < px && Math.abs(dy) < py) {
            const ox = px - Math.abs(dx);
            const oy = py - Math.abs(dy);
            if (ox < oy) {
              const push = ox * 0.52 * (dx >= 0 ? 1 : -1);
              if (!a._fixed) a.x -= push;
              if (!b._fixed) b.x += push;
            } else {
              const push = oy * 0.52 * (dy >= 0 ? 1 : -1);
              if (!a._fixed) a.y -= push;
              if (!b._fixed) b.y += push;
            }
          }
        }
      }
      for (const n of simNodes) {
        if (n._fixed) continue;
        n.x = Math.max(n._rw / 2 + 12, Math.min(w - n._rw / 2 - 12, n.x));
        n.y = Math.max(n._rh / 2 + 12, Math.min(h - n._rh / 2 - 12, n.y));
      }
    }
  } else {
    for (const n of simNodes) {
      n.x = Math.max(n._rw / 2 + 8, Math.min(w - n._rw / 2 - 8, n.x));
      n.y = Math.max(n._rh / 2 + 8, Math.min(h - n._rh / 2 - 8, n.y));
    }
  }

  let edgesSvg = '';
  const edgeLabelBoxes = [];

  for (const l of simLinks) {
    const hi = activeId && (l.source.id === activeId || l.target.id === activeId);
    const dim = activeId && !hi;
    const [sx, sy] = rectAnchor(l.source.x, l.source.y, l.source._rw, l.source._rh, l.target.x, l.target.y, 1);
    const [tx, ty] = rectAnchor(l.target.x, l.target.y, l.target._rw, l.target._rh, l.source.x, l.source.y, 5);
    const dx = tx - sx;
    const dy = ty - sy;
    const len = Math.hypot(dx, dy) || 1;
    // Slight arc away from center only when edge isn't already short/clean
    const nx = -dy / len;
    const ny = dx / len;
    const midX = (sx + tx) / 2;
    const midY = (sy + ty) / 2;
    const outDot = nx * (midX - w / 2) + ny * (midY - h / 2);
    const curveSign = outDot >= 0 ? 1 : -1;
    const curveAmt = Math.min(18, len * 0.08) * curveSign;
    const cx = midX + nx * curveAmt;
    const cy = midY + ny * curveAmt;

    const strokeCol = hi ? 'var(--pri)' : 'var(--line)';
    const marker = hi ? 'url(#fg-ar-on)' : 'url(#fg-ar)';
    edgesSvg += `<path d="M${sx.toFixed(1)},${sy.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${tx.toFixed(1)},${ty.toFixed(1)}" fill="none" stroke="${strokeCol}" stroke-width="${hi ? 2.6 : 1.7}" opacity="${dim ? 0.55 : 1}" marker-end="${marker}"/>`;

    if (l.label) {
      const lbl = splitBiLabel(l.label);
      const twoLine = !!lbl.secondary;
      const lw = Math.max(estTextWidth(lbl.primary, 10.5), twoLine ? estTextWidth(lbl.secondary, 9.5) : 0) + 14;
      const lh = twoLine ? 28 : 18;
      // Start at quadratic curve midpoint t=0.5
      let lx = 0.25 * sx + 0.5 * cx + 0.25 * tx;
      let ly = 0.25 * sy + 0.5 * cy + 0.25 * ty;
      // Clamp cleanly inside canvas
      lx = Math.max(lw / 2 + 4, Math.min(w - lw / 2 - 4, lx));
      ly = Math.max(lh / 2 + 4, Math.min(h - lh / 2 - 4, ly));
      // Gentle nudge away from any node rect or already-placed edge label
      for (let step = 0; step < 10; step++) {
        let hit = false;
        for (const n of simNodes) {
          if (rectsOverlap(lx, ly, lw, lh, n.x, n.y, n._rw, n._rh, 4)) {
            const vy = ly - n.y;
            const vx = lx - n.x;
            if (Math.abs(vy) >= Math.abs(vx) * 0.5) ly += (vy >= 0 ? 1 : -1) * 10;
            else lx += (vx >= 0 ? 1 : -1) * 12;
            hit = true;
          }
        }
        for (const b of edgeLabelBoxes) {
          if (rectsOverlap(lx, ly, lw, lh, b.x, b.y, b.w, b.h, 3)) {
            ly += (ly >= b.y ? 1 : -1) * 9;
            hit = true;
          }
        }
        lx = Math.max(lw / 2 + 4, Math.min(w - lw / 2 - 4, lx));
        ly = Math.max(lh / 2 + 4, Math.min(h - lh / 2 - 4, ly));
        if (!hit) break;
      }
      edgeLabelBoxes.push({ x: lx, y: ly, w: lw, h: lh });
      edgesSvg += `<g class="fg-edge-lbl" opacity="${dim ? 0.62 : 1}">`
        + `<rect x="${(lx - lw / 2).toFixed(1)}" y="${(ly - lh / 2).toFixed(1)}" width="${lw}" height="${lh}" rx="${twoLine ? 7 : 9}" fill="var(--card)" stroke="${hi ? 'var(--pri)' : 'var(--line)'}" stroke-width="${hi ? 1.2 : 0.8}" opacity="0.96"/>`;
      if (twoLine) {
        edgesSvg += `<text x="${lx.toFixed(1)}" y="${(ly - 2.5).toFixed(1)}" text-anchor="middle" fill="${hi ? 'var(--pri)' : 'var(--ink)'}" font-size="10.2" font-weight="${hi ? '700' : '600'}">${esc(lbl.primary)}</text>`
          + `<text x="${lx.toFixed(1)}" y="${(ly + 9.5).toFixed(1)}" text-anchor="middle" fill="var(--mut)" font-size="9.2">${esc(lbl.secondary)}</text>`;
      } else {
        edgesSvg += `<text x="${lx.toFixed(1)}" y="${(ly + 3.5).toFixed(1)}" text-anchor="middle" fill="${hi ? 'var(--pri)' : 'var(--mut)'}" font-size="10.2" font-weight="${hi ? '700' : '600'}">${esc(lbl.primary)}</text>`;
      }
      edgesSvg += `</g>`;
    }
  }

  let nodesSvg = '';
  for (const n of simNodes) {
    const on = n.id === activeId;
    const rw = n._rw;
    const rh = n._rh;
    const fill = on ? 'var(--pri)' : (n.fill || 'var(--card)');
    const stroke = on ? 'var(--pri)' : (n.stroke || 'var(--ink)');
    const txtCol = on ? 'var(--pri-ink)' : 'var(--ink)';
    const subCol = on ? 'var(--pri-ink)' : 'var(--mut)';
    const interactiveAttr = setKey
      ? ` data-set='${esc(JSON.stringify({ [setKey]: n.id }))}' role="button" tabindex="0" aria-pressed="${on ? 'true' : 'false'}" style="cursor:pointer"`
      : '';
    nodesSvg += `<g class="fg-node${on ? ' on' : ''}" data-id="${esc(n.id)}"${interactiveAttr}>`
      + `<rect x="${(n.x - rw / 2).toFixed(1)}" y="${(n.y - rh / 2).toFixed(1)}" width="${rw}" height="${rh}" rx="11" fill="${esc(fill)}" stroke="${esc(stroke)}" stroke-width="${on ? 2.8 : 1.7}"/>`;
    if (n._lbl.secondary) {
      nodesSvg += `<text x="${n.x.toFixed(1)}" y="${(n.y - 4.5).toFixed(1)}" text-anchor="middle" fill="${esc(txtCol)}" font-size="12.2" font-weight="${on ? '700' : '600'}">${esc(n._lbl.primary)}</text>`
        + `<text x="${n.x.toFixed(1)}" y="${(n.y + 12.5).toFixed(1)}" text-anchor="middle" fill="${esc(subCol)}" font-size="10.5" opacity="${on ? 0.92 : 0.88}">${esc(n._lbl.secondary)}</text>`;
    } else {
      nodesSvg += `<text x="${n.x.toFixed(1)}" y="${(n.y + 4).toFixed(1)}" text-anchor="middle" fill="${esc(txtCol)}" font-size="12.5" font-weight="${on ? '700' : '600'}">${esc(n._lbl.primary)}</text>`;
    }
    nodesSvg += `</g>`;
  }

  const defs = `<defs>`
    + `<marker id="fg-ar" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" fill="var(--mut)"/></marker>`
    + `<marker id="fg-ar-on" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto"><path d="M0,0 L8,3 L0,6 z" fill="var(--pri)"/></marker>`
    + `</defs>`;

  return `<svg viewBox="0 0 ${w} ${h}" class="chart fg-chart" role="img" aria-label="${esc(aria)}" xmlns="http://www.w3.org/2000/svg">${defs}${edgesSvg}${nodesSvg}</svg>`;
}
