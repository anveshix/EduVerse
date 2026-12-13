import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

test('worksheet builder: bilingual, blank for students, answer key only for teachers', async () => {
  const dom = new JSDOM('<!doctype html><body></body>', { url: 'http://localhost/' });
  globalThis.window = dom.window; globalThis.document = dom.window.document; globalThis.localStorage = dom.window.localStorage;
  const { buildWorksheet } = await import('../src/components/worksheet.js');
  const T12 = await import('../src/modules/history/t12-specs.js');
  const sections = [T12.fortBuilder, T12.bhaktiNetwork].map((d) => ({ id: d.id, tab: { en: d.id, hi: d.id }, objective: d.objective, predictions: d.predictions.map((q) => ({ stem: q.stem, options: q.options })), exit: d.exit.map((q) => ({ stem: q.stem, options: q.options, correct: q.correct })), reflect: d.reflect }));
  const stu = buildWorksheet({ themeId: 'T12', title: { en: 'Resistance', hi: 'प्रतिरोध' }, sections, teacher: false });
  assert.ok(!stu.querySelector('.ws-key')); assert.ok(stu.querySelectorAll('.ws-q').length >= 4); assert.ok(stu.querySelectorAll('.ws-line').length >= 2);
  assert.doesNotMatch(stu.textContent, /undefined|NaN/); assert.match(stu.textContent, /Name|नाम/);
  const tea = buildWorksheet({ themeId: 'T12', title: { en: 'Resistance', hi: 'प्रतिरोध' }, sections, teacher: true });
  assert.ok(tea.querySelector('.ws-key')); assert.match(tea.querySelector('.ws-key').textContent, /: [A-D]/);
});
