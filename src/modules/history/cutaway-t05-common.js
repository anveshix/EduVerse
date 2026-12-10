// Shared helpers for the T05 (State and Society) living cutaways. Pure builders; 1 unit = 1 m; y down.
import { C, R, INK } from './cutaway-art.js';

export const b = (en, hi) => ({ en, hi });
export const stop = (x, y, t1, t2, en, hi, lo) => ({ x, y, time: b(t1, t2), text: b(en, hi), lo });
export const SK = `stroke="${INK}" stroke-width="1" vector-effect="non-scaling-stroke"`;
export const HID = 'style="opacity:0;visibility:hidden"';
export const MG = 40;
/** Build a pin; text arguments are [en, hi] pairs. */
export const pin = (id, n, x, y, zoom, tag, lo, t, body, fact, src) => ({ id, n, x, y, zoom, tag, lo, title: b(...t), body: b(...body), fact: b(...fact), src });
/** A schematic standing person (about 1.6 m). */
export const MAN = (x, y, col = '#8b5a2b', s = 1) => C(x, y - 1.5 * s, 0.22 * s, '#e0b890', 'stroke-width=".8"') + R(x - 0.25 * s, y - 1.28 * s, 0.5 * s, 1.28 * s, col, `${SK} stroke-width=".8"`);
export const NCERT = { url: 'https://ncert.nic.in/textbook.php', label: b('NCERT textbooks (Class IX Social Science, 2026-27 series)', 'एनसीईआरटी पाठ्यपुस्तकें (कक्षा IX सामाजिक विज्ञान, 2026-27 श्रृंखला)') };
export const wiki = (slug, en, hi) => ({ url: `https://en.wikipedia.org/wiki/${slug}`, label: b(`Background reading: ${en}`, `पृष्ठभूमि पठन: ${hi}`) });
