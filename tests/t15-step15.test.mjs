import test from 'node:test';
import assert from 'node:assert/strict';
import * as D from '../src/engines/domain/startup.js';
import { pnl, ecosystemMap, planBuilder, creativeDestruction } from '../src/modules/economics/t15-specs.js';

const hi = (o) => assert.ok(o?.en && /[\u0900-\u097f]/.test(o.hi), `Missing Hindi: ${JSON.stringify(o)}`);
test('balanceSheet: assets = liabilities + equity, negative equity flagged, bad input safe', () => {
  const b = D.balanceSheet({ cash: 6000, stock: 4000, machines: 15000, loan: 10000 });
  assert.deepEqual([b.assets, b.liabilities, b.equity, b.balanced, b.underwater], [25000, 10000, 15000, true, false]);
  const u = D.balanceSheet({ cash: 2000, stock: 2000, machines: 10000, loan: 20000 }); assert.equal(u.equity, -6000); assert.ok(u.underwater && u.balanced);
  const z = D.balanceSheet({ cash: NaN, stock: -5, machines: undefined, loan: Infinity }); assert.ok(Number.isFinite(z.assets) && z.assets === 0);
});
test('T15.L5 balance-sheet view is finite and bilingual at control extremes', () => {
  const base = pnl.init();
  for (const ex of [{}, { cash: 0, stock: 0, machines: 0, loan: 0 }, { cash: 20000, stock: 20000, machines: 40000, loan: 40000 }, { cash: 0, stock: 0, machines: 0, loan: 40000 }]) {
    const v = pnl.view({ ...base, statement: 'bs', ...ex }); v.lines.forEach(hi);
    assert.doesNotMatch(JSON.stringify(v), /NaN|Infinity|undefined/);
  }
  const S = { statement: 'weird' }; pnl.prepareState(S); assert.equal(S.statement, 'pnl');
  assert.match(pnl.view({ ...base, statement: 'bs', loan: 40000, cash: 0, stock: 0, machines: 0 }).lines[0].cls, /warn/);
});
test('T15.L5 p2 and e2 are correct; P&L view still works', () => {
  const S = { ...pnl.init() }; assert.equal(pnl.predictions[1].run(S), 'same'); hi(pnl.predictions[1].explain());
  assert.equal(pnl.exit[1].correct, 'a'); assert.ok(pnl.view(pnl.init()).svg.includes('PROFIT') || pnl.view(pnl.init()).svg.includes('लाभ'));
  assert.match(pnl.note.en, /incomplete in the source/);
});
test('T15 hubs are honest: no Jaipur/Morbi at wrong coordinates, Patna story is fictional', () => {
  assert.doesNotMatch(JSON.stringify(D.STARTUP_HUBS), /Jaipur|Morbi/);
  const v = ecosystemMap.view({ focus: 'hubs', hubIdx: 5 }); assert.match(JSON.stringify(v.lines), /Local story \(fictional\)/);
  assert.doesNotMatch(JSON.stringify(ecosystemMap.view({ focus: 'hubs', hubIdx: 0 }).lines), /Local story/);
  assert.match(planBuilder.note.en, /does not predict/); assert.match(creativeDestruction.note.en, /not forecasts/);
});
