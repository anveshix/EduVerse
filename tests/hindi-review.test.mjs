import test from 'node:test';
import assert from 'node:assert/strict';
import { scanSource, report, hash } from '../tools/hindi-review.mjs';
test('scanner finds Devanagari hi strings only and ledger hashes gate pending', () => {
  const src = "const a = { en: 'Hi', hi: 'नमस्ते' };\nconst b = { \"hi\": \"धन्यवाद\" };\nconst c = { hi: 'latin only' };";
  const f = scanSource(src);
  assert.deepEqual(f.map((x) => x.text), ['नमस्ते', 'धन्यवाद']);
  assert.equal(f[1].line, 2);
  const r = report({ 'x.js': f }, { approved: { [hash('नमस्ते')]: { by: 't' } } });
  assert.equal(r[0].pending, 1); assert.equal(r[0].items[0].text, 'धन्यवाद');
});
