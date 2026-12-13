import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('PWA manifest is valid, linked from index.html, and its icons exist and are precached', () => {
  const m = JSON.parse(fs.readFileSync('manifest.webmanifest', 'utf8'));
  assert.ok(m.name && m.short_name && m.start_url && m.display === 'standalone' && /^#[0-9a-f]{6}$/i.test(m.theme_color));
  assert.ok(m.icons.some((i) => i.sizes === '192x192') && m.icons.some((i) => i.sizes === '512x512') && m.icons.some((i) => i.purpose === 'maskable'));
  for (const i of m.icons) assert.ok(fs.existsSync(i.src), i.src);
  const html = fs.readFileSync('index.html', 'utf8');
  assert.match(html, /<link rel="manifest" href="manifest\.webmanifest">/); assert.match(html, /name="theme-color"/); assert.match(html, /apple-touch-icon/);
  const sw = fs.readFileSync('sw.js', 'utf8');
  for (const f of ['manifest.webmanifest', ...m.icons.map((i) => i.src)]) assert.ok(sw.includes(`"${f}"`), `${f} not precached`);
});
