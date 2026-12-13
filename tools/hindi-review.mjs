// Hindi teacher-review workflow. Scans src/**/*.js for Devanagari `hi:` strings, tracks sign-off by content hash in docs/hindi-review.json.
// Usage: node tools/hindi-review.mjs [--export] | --approve <path-substring> --by "Name"
// Editing an approved string changes its hash, so it returns to "pending" automatically.
import { readdirSync, readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const LEDGER = join(ROOT, 'docs/hindi-review.json');
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : p.endsWith('.js') ? [p] : []; });
const RE = /["']?\bhi["']?\s*:\s*(?:'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`)/g;
export const hash = (s) => createHash('sha1').update(s).digest('hex').slice(0, 10);

/** Pure: extract Devanagari hi strings from source text. */
export function scanSource(src) {
  const out = [];
  for (const m of src.matchAll(RE)) {
    const text = m[1] ?? m[2] ?? m[3] ?? '';
    if (!/[ऀ-ॿ]/.test(text)) continue;
    out.push({ line: src.slice(0, m.index).split('\n').length, text, hash: hash(text) });
  }
  return out;
}
export function scanAll(root = join(ROOT, 'src')) {
  return Object.fromEntries(walk(root).map((f) => [relative(ROOT, f), scanSource(readFileSync(f, 'utf8'))]).filter(([, v]) => v.length));
}
const readLedger = () => (existsSync(LEDGER) ? JSON.parse(readFileSync(LEDGER, 'utf8')) : { approved: {} });

export function report(all, ledger) {
  return Object.entries(all).map(([file, items]) => {
    const ok = ledger.approved || {};
    const pending = items.filter((i) => !ok[i.hash]);
    return { file, total: items.length, pending: pending.length, items: pending };
  });
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  const args = process.argv.slice(2), all = scanAll(), ledger = readLedger();
  const ai = args.indexOf('--approve');
  if (ai >= 0) {
    const sub = args[ai + 1], by = args[args.indexOf('--by') + 1];
    if (!sub || !by || args.indexOf('--by') < 0) { console.error('CANNOT: --approve <path-substring> --by "Name" required'); process.exit(1); }
    ledger.approved ||= {}; const date = new Date().toISOString().slice(0, 10); let n = 0;
    for (const [f, items] of Object.entries(all)) if (f.includes(sub)) for (const i of items) if (!ledger.approved[i.hash]) { ledger.approved[i.hash] = { by, date }; n++; }
    writeFileSync(LEDGER, JSON.stringify(ledger, null, 1) + '\n'); console.log(`approved ${n} strings in *${sub}* by ${by}`);
  } else {
    const rows = report(all, ledger);
    for (const r of rows) console.log(`${String(r.pending).padStart(5)} pending / ${String(r.total).padStart(5)}  ${r.file}`);
    console.log(`TOTAL pending ${rows.reduce((a, r) => a + r.pending, 0)} / ${rows.reduce((a, r) => a + r.total, 0)}`);
    if (args.includes('--export')) {
      mkdirSync(join(ROOT, 'docs/hindi-review'), { recursive: true });
      const q = (s) => `"${s.replace(/"/g, '""')}"`;
      const csv = ['file,line,hash,hindi,verdict,correction', ...rows.flatMap((r) => r.items.map((i) => [r.file, i.line, i.hash, q(i.text), '', ''].join(',')))].join('\n');
      writeFileSync(join(ROOT, 'docs/hindi-review/pending.csv'), csv + '\n'); console.log('wrote docs/hindi-review/pending.csv');
    }
  }
}
