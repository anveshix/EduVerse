import test from 'node:test';
import assert from 'node:assert/strict';
import { levelFor, chapterBadges, LEVELS } from '../src/core/levels.js';
test('levels monotonic and safe at extremes', () => {
  assert.equal(levelFor(0, 78).level.id, 'L1');
  assert.equal(levelFor(78, 78).level.id, 'L5');
  assert.equal(levelFor(78, 78).next, null);
  assert.equal(levelFor(0, 0).pct, 0);
  assert.equal(levelFor(NaN, undefined).index, 0);
  assert.equal(levelFor(999, 78).pct, 100);
  let prev = 0; for (let i = 0; i <= 78; i++) { const ix = levelFor(i, 78).index; assert.ok(ix >= prev); prev = ix; }
  const l = levelFor(0, 78); assert.ok(l.needed >= 1 && l.next.id === 'L2');
  for (const x of LEVELS) assert.ok(/[ऀ-ॿ]/.test(x.name.hi));
});
test('chapter badges follow done flag', () => {
  const b = chapterBadges([{ id: 'T01', title: {} }, { id: 'T02', title: {} }], (th) => ({ done: th.id === 'T02' }));
  assert.deepEqual(b.map((x) => x.earned), [false, true]);
});
