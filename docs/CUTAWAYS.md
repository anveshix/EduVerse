# Living Cutaways

Pan/zoom, true-scale (1 SVG unit = 1 m) section drawings with evidence pins, people to follow, layers, set-piece actions and a guided tour.

- Engine: `src/components/cutaway-kit.js` (`createCutaway`, `validateScene`). SVG only; works with `?nowebgl=1`. Imports `core/` only.
- Scenes are plain data. A scene defines `world`, `svg()`, `layers`, `pins`, `people`, `actions`, `tour`, `provenance`, `syllabus`.
- Pins are tagged `evidence` | `inference` | `unknown` | `recon`. Every string is `{ en, hi }`; scene art contains no text.
- Solid ink = recovered; dashed ink = reconstruction (the "Reconstructed parts" layer hides it to show what survives).
- Keyboard: every pin, person, set piece and layer is also a button in the side lists; the stage takes arrows, `+`, `-`, `0`, `Esc`.

## Batch 1 — T04 Early Humans and Beginning of Civilisation (Harappan)

| Scene | File | Syllabus links |
|---|---|---|
| 01 Harappan city in section | `src/modules/history/cutaway-harappa.js` | C7, O4, O5 |
| 02 Lothal port and sea trade | `src/modules/history/cutaway-harappa-trade.js` | C7, O5 |
| 03 Fields, food and the end of the cities | `src/modules/history/cutaway-harappa-trade.js` | O3, O4, O5, O6 |

Mounted as the "Living cutaway (L4)" tab through `cutaway-t04.js`; its five checks count toward LO `T04.L4` (`T04.L4.cut-*`).
Mesopotamia / Egypt / China (C8, O7) are the next batch.

## Batch 2 — early civilisations (T04 C8, O7)

| Scene | File | Syllabus links |
|---|---|---|
| 04 Mesopotamia: a Sumerian city (Ur) | `src/modules/history/cutaway-mesopotamia.js` | C8, O3, O6, O7 |
| 05 Egypt: the Nile and the Great Pyramid (true scale, 480 m x 185 m) | `src/modules/history/cutaway-egypt-china.js` | C8, O3, O5, O6, O7 |
| 06 China: a Shang city at Anyang | `src/modules/history/cutaway-egypt-china.js` | C8, O3, O5, O6 |

The T04 tab now holds six scenes and nine checks (`T04.L4.cut-c1`..`c9`). Pins are spread into a sky rail with leader lines while the view is wider than 55% of the world, and snap onto their features when zoomed in.
