// Cutaway finishing pass: ambient sky, soil strata and light, added around a scene's own art so every scene gets depth without redrawing it.
// Pure string builders (no DOM). The scene art contains no text, so nothing here needs relabelling.
const f = (n) => Math.round(n * 100) / 100;
const rng = (seed) => { let s = seed >>> 0; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };

function clouds(w) {
  const r = rng(7), out = [];
  const n = Math.max(4, Math.round(w / 70));
  for (let i = 0; i < n; i++) {
    const x = (i + 0.3 + r() * 0.5) * (w / n), y = 3 + r() * 9, s = 0.8 + r() * 1.2, dur = 70 + Math.round(r() * 80);
    out.push(`<g class="cut-cloud" style="animation-duration:${dur}s;animation-delay:-${Math.round(r() * dur)}s" opacity="${f(0.5 + r() * 0.25)}"><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(7 * s)}" ry="${f(1.5 * s)}" fill="#fff"/><ellipse cx="${f(x - 3 * s)}" cy="${f(y - 1 * s)}" rx="${f(4 * s)}" ry="${f(1.5 * s)}" fill="#fff"/><ellipse cx="${f(x + 3 * s)}" cy="${f(y - 1.2 * s)}" rx="${f(4.5 * s)}" ry="${f(1.7 * s)}" fill="#fff"/></g>`);
  }
  const birds = [0.18, 0.46, 0.74].map((k, i) => { const x = w * k, y = 8 + i * 3.5; return `<path class="cut-bird" style="animation-duration:${34 + i * 9}s;animation-delay:-${i * 11}s" d="M${f(x)} ${y}q.9-.9 1.8 0q.9-.9 1.8 0" fill="none" stroke="#3b2b1d" stroke-width=".9" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`; });
  return `<g class="cut-sky-fx" pointer-events="none">${out.join('')}${birds.join('')}</g>`;
}

function strata(w, y0, hgt) {
  const r = rng(11), out = [];
  for (let k = 1; k <= 5; k++) {
    const y = y0 + (hgt * k) / 6; let d = `M-20 ${f(y)}`;
    for (let x = -20; x <= w + 20; x += 14) d += `Q${f(x + 7)} ${f(y + (r() - 0.5) * 1.6)} ${f(x + 14)} ${f(y + (r() - 0.5) * 0.8)}`;
    out.push(`<path d="${d}" fill="none" stroke="#5a3f22" stroke-opacity="${f(0.16 + k * 0.03)}" stroke-width="1" vector-effect="non-scaling-stroke"/>`);
  }
  const tones = ['#a8895a', '#8c7248', '#c9ad78', '#70573a', '#d9bf8c'];
  for (let i = 0; i < Math.round(w * 0.55); i++) {
    const x = r() * w, y = y0 + 0.8 + r() * (hgt - 1.2), s = 0.12 + r() * 0.34;
    out.push(`<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(s * 1.4)}" ry="${f(s)}" fill="${tones[i % 5]}" fill-opacity=".8" transform="rotate(${Math.round(r() * 60 - 30)} ${f(x)} ${f(y)})"/>`);
  }
  for (let i = 0; i < Math.round(w / 9); i++) { const x = r() * w, y = y0 + 1 + r() * (hgt * 0.7); out.push(`<path d="M${f(x)} ${f(y)}q.5.9 1.2 1.1M${f(x + 0.4)} ${f(y + 0.6)}q-.3.7-1 .9" fill="none" stroke="#5a3f22" stroke-opacity=".35" stroke-width=".8" vector-effect="non-scaling-stroke"/>`); }
  // grass fringe along the ground line
  let g = '';
  for (let x = 0; x < w; x += 1.7 + r() * 1.4) { const hh = 0.35 + r() * 0.5; g += `M${f(x)} ${f(y0 + 0.1)}q${f((r() - 0.3) * 0.5)} ${f(-hh * 0.6)} ${f((r() - 0.4) * 0.8)} ${f(-hh)}`; }
  out.push(`<path d="${g}" fill="none" stroke="#6f7f3a" stroke-opacity=".55" stroke-width="1" vector-effect="non-scaling-stroke"/>`);
  return `<g class="cut-strata" pointer-events="none">${out.join('')}</g>`;
}

function light(w, h) {
  return `<defs><linearGradient id="cutLight" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2c8" stop-opacity=".30"/><stop offset=".45" stop-color="#fff2c8" stop-opacity="0"/><stop offset="1" stop-color="#2a2140" stop-opacity=".22"/></linearGradient>
<linearGradient id="cutDepthG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#1c1208" stop-opacity=".32"/></linearGradient></defs>
<rect class="cut-light" x="-400" y="-200" width="${w + 800}" height="${h + 400}" fill="url(#cutLight)" pointer-events="none"/>`;
}

function hills(w, gy, sc) {
  const r = rng(23); let out = '';
  [[0.55, '#9db8c4', 0.55], [0.32, '#86a6a3', 0.6]].forEach(([k, col, op], layer) => {
    let d = `M-400 ${f(gy)}`; const amp = 3.2 * sc * k * 2;
    for (let x = -400; x <= w + 400; x += 22 + r() * 18) d += `L${f(x)} ${f(gy - (0.3 + r()) * amp - layer * 0.6)}`;
    out += `<path d="${d}L${f(w + 400)} ${f(gy)}Z" fill="${col}" opacity="${op}" pointer-events="none"/>`;
  });
  return `<g class="cut-hills">${out}</g>`;
}

/** Wrap a scene's art string: clouds/birds just after the sky rect, soil strata just after the ground rect, and a warm light overlay on top. */
export function decorate(svg, world, opt = {}) {
  let out = svg.replace(/<(rect|polygon)\b[^>]*fill="url\(#cutWater\)"[^>]*\/>/g, (m) => m + m.replace('url(#cutWater)', '#ffffff').replace(/^<(\w+)/, '<$1 class="cut-shimmer" pointer-events="none"').replace(/ stroke="[^"]*"/, ' stroke="none"').replace(/ opacity="[^"]*"/, ''));
  const sky = out.indexOf('url(#cutSky)');
  if (sky >= 0) { const end = out.indexOf('/>', sky) + 2; out = out.slice(0, end) + clouds(world.w) + out.slice(end); }
  let m = null;
  for (const q of out.matchAll(/<rect x="[\d.]+" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="url\(#cutDeep\)"[^>]*\/>/g)) { if (!m || +q[2] > +m[2]) m = q; }
  if (m) m = Object.assign([m[0], m[1], m[3]], { index: m.index }); // [match, y, height]
  if (m) { const end = m.index + m[0].length; out = out.slice(0, end) + strata(world.w, +m[1], +m[2]) + out.slice(end); }
  const gy = m ? +m[1] + +m[2] : world.h;
  if (m) { const at = m.index; out = out.slice(0, at) + hills(world.w, opt.hillsY ?? +m[1], Math.max(1, world.h / 60)) + out.slice(at); }
  out += `<rect x="-400" y="${f(gy - 6)}" width="${f(world.w + 800)}" height="${f(world.h - gy + 226)}" fill="url(#cutDepthG)" pointer-events="none"/>` + light(world.w, world.h);
  return out;
}
