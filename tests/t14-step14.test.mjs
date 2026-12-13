import test from 'node:test';
import assert from 'node:assert/strict';
import { kautilyaExplorer, authorityMap, authorityTimeline, authorityTypes, citizenScenario } from '../src/modules/politics/labs-authority.js';

const hi = (o) => assert.ok(o?.en && /[\u0900-\u097f]/.test(o.hi), `Missing Hindi: ${JSON.stringify(o)}`);
test('T14 sliders and percentages are labelled as invented teaching models', () => {
  assert.equal(kautilyaExplorer.note.kind, 'schematic'); assert.match(kautilyaExplorer.note.en, /invented teaching model/);
  assert.match(authorityTypes.note.en, /invented/); assert.match(citizenScenario.note.en, /day thresholds are invented/);
  [kautilyaExplorer, authorityMap, authorityTimeline, authorityTypes, citizenScenario].forEach((l) => hi(l.note));
});
test('T14 school-rule test works for each rule and old state is repaired', () => {
  for (const rule of ['late', 'team', 'phone']) {
    const v = authorityMap.view({ focus: 'law', citizenVoice: true, rule });
    assert.ok(v.lines.length >= 3); v.lines.forEach(hi); assert.doesNotMatch(JSON.stringify(v), /NaN|Infinity|undefined/);
  }
  assert.match(authorityMap.view({ focus: 'law', citizenVoice: true, rule: 'phone' }).lines[2].en, /Article 21/);
  const S = { focus: 'law', citizenVoice: true }; authorityMap.prepareState(S); assert.equal(S.rule, 'late');
  const S2 = { rule: 'zzz' }; authorityMap.prepareState(S2); assert.equal(S2.rule, 'late');
});
test('T14 grievance workflow no longer presents an invented success rate', () => {
  for (const [daysWaited, escalated] of [[1, false], [15, false], [30, true], [35, false]]) {
    const v = citizenScenario.view({ issue: 'water', daysWaited, escalated });
    assert.doesNotMatch(JSON.stringify(v), /resolution likelihood|90%|NaN|undefined/);
    assert.match(v.lines[0].en, /does not guarantee/);
  }
  assert.doesNotMatch(JSON.stringify(citizenScenario.view({ issue: 'water', daysWaited: 30, escalated: true })), /Ombudsperson/);
});
test('T14 timeline note gives adoption and commencement dates and admits omissions', () => {
  assert.match(authorityTimeline.note.en, /26 November 1949/); assert.match(authorityTimeline.note.en, /left out/);
});
