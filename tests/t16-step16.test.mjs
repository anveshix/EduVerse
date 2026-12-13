import test from 'node:test';
import assert from 'node:assert/strict';
import { riskReturn, taxFlow, interest } from '../src/modules/economics/t16-specs.js';

const hi = (o) => assert.ok(o?.en && /[\u0900-\u097f]/.test(o.hi), `Missing Hindi: ${JSON.stringify(o)}`);
test('T16 fraud shield covers all four scenarios in both languages and repairs state', () => {
  for (const scam of ['collect', 'otp', 'returns', 'link']) {
    const v = riskReturn.view({ ...riskReturn.init(), scam }); const line = v.lines.find((l) => /Fraud shield/.test(l.en));
    assert.ok(line, scam); hi(line); assert.match(line.en, /1930/); assert.doesNotMatch(JSON.stringify(v), /NaN|Infinity|undefined/);
  }
  const S = { horizon: 5, scam: 'nope' }; riskReturn.prepareState(S); assert.equal(S.scam, 'collect');
  const S2 = { ...riskReturn.init() }; assert.equal(riskReturn.predictions[1].run(S2), 'hang'); assert.equal(S2.scam, 'otp');
  assert.equal(riskReturn.exit[1].correct, 'send');
});
test('T16 investment/insurance limits are stated and the 8% example is no longer mislabelled', () => {
  assert.match(riskReturn.note.en, /can lose value for years/); assert.match(riskReturn.note.en, /real insurers also charge/);
  const pts = JSON.stringify(interest.view(interest.init()));
  assert.doesNotMatch(pts, /Doubles ×2\.2/); assert.match(JSON.stringify(interest.view(interest.init())), /4\.7 times/);
});
test('T16 tax lab says income tax is not the only public revenue', () => {
  const v = taxFlow.view({ incomeUnits: 14, progressivity: 0 }); assert.match(v.lines[0].en, /other taxes/);
  assert.match(taxFlow.exit[0].explain.en, /several taxes/);
});
