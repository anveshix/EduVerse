// Pure learner levels & chapter badges. Derived from progress only (never stored); no DOM, no imports.
// Levels reward solved learning objects (>=1 correct exit answer each), not mastery claims.
export const LEVELS = [
  { id: 'L1', at: 0, name: { en: 'Explorer', hi: 'अन्वेषक' } },
  { id: 'L2', at: 0.1, name: { en: 'Navigator', hi: 'मार्गदर्शक' } },
  { id: 'L3', at: 0.3, name: { en: 'Analyst', hi: 'विश्लेषक' } },
  { id: 'L4', at: 0.6, name: { en: 'Cartographer', hi: 'मानचित्रकार' } },
  { id: 'L5', at: 0.9, name: { en: 'EduVerse Scholar', hi: 'एडुवर्स विद्वान' } },
];

/** @returns {{level:object, index:number, next:object|null, needed:number, pct:number}} */
export function levelFor(solved, total) {
  const s = Math.max(0, Number(solved) || 0), n = Math.max(0, Number(total) || 0);
  const frac = n ? Math.min(1, s / n) : 0;
  let index = 0;
  LEVELS.forEach((l, i) => { if (frac >= l.at) index = i; });
  const next = LEVELS[index + 1] || null;
  const needed = next ? Math.max(1, Math.ceil(next.at * n - 1e-9) - s) : 0;
  return { level: LEVELS[index], index, next, needed, pct: Math.round(frac * 100) };
}

/** Chapter badges: one per theme whose every LO has a correct exit answer. */
export function chapterBadges(themes, solvedFn) {
  return themes.map((th) => ({ id: th.id, title: th.title, earned: !!solvedFn(th).done }));
}
