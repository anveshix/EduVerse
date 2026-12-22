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

## Batch 3 — Living Book Engine & Chapters T12–T16

Shared animated SVG primitives live in `src/components/cutaway-art.js` (flames, smoke curls, drifting clouds/birds, fluttering flags, rotating Persian wheels, flowing pipes/winds, rain, bobbing boats, swaying trees). All ambient CSS animations live in `assets/css/app.css` and are disabled automatically under `prefers-reduced-motion: reduce`, `html.low-g`, or the stage's **Pause/Play motion** toggle (`[data-motion-toggle]`).

| Theme | Scene | File | Syllabus links |
|---|---|---|---|
| T12 | 01 An Indian hill fort in section | `src/modules/history/cutaway-t12.js` | O1, O2, O3 |
| T12 | 02 Artisan town & Persian wheel | `src/modules/history/cutaway-t12.js` | O3, O4, O5 |
| T13 | 01 Indian Ocean monsoon port | `src/modules/history/cutaway-t13.js` | O1, O2, O4 |
| T13 | 02 Caravan pass & Nalanda-type monastery | `src/modules/history/cutaway-t13.js` | O1, O2, O3 |
| T14 | 01 Authority in a living street | `src/modules/politics/cutaway-t14.js` | O3, O4, O5 |
| T15 | 01 Inside a school-fair juice stall | `src/modules/economics/cutaway-t15.js` | O1, O2, O5 |
| T16 | 01 Household financial house | `src/modules/economics/cutaway-t16.js` | O1, O2, O3, O4 |

## Batch 4 — Completing All 16/16 Chapters (`T01`–`T03`, `T05`–`T11`)

Every CBSE Class IX theme (`T01`–`T16`) now ships an animated, bilingual, keyboard-accessible Living Cutaway tab (**23 total scenes**), plus `manifest.webmanifest` for offline installation and printable worksheet styles in `assets/css/app.css`.

| Theme | Scene | File | Syllabus links |
|---|---|---|---|
| T01 | 01 One street through four lenses | `src/modules/integrated/cutaway-t01.js` | O1, O2 |
| T02 | 01 Plates, Himalaya & Ganga plain | `src/modules/geography/cutaway-t02.js` | O2, O3, O4, O6 |
| T03 | 01 Atmosphere & monsoon watershed | `src/modules/geography/cutaway-t03.js` | O1, O2, O3 |
| T05 | 01 Janapada, treasury & village assembly | `src/modules/history/cutaway-t05.js` | O1, O2, O3 |
| T06 | 01 From Gram Sabha to Parliament | `src/modules/politics/cutaway-t06.js` | O1, O2, O3, O4 |
| T07 | 01 Polling booth & counting hall | `src/modules/politics/cutaway-t07.js` | O1, O2 |
| T08 | 01 Scarcity, choice & safety net | `src/modules/economics/cutaway-t08.js` | O1, O2, O4, O5 |
| T09 | 01 Farm to mandi to streetlight | `src/modules/economics/cutaway-t09.js` | O1, O2, O3, O5 |
| T10 | 01 Ocean floor & coastal safety | `src/modules/geography/cutaway-t10.js` | O1, O2, O3, O4 |
| T11 | 01 Four Indian habitats in one slice | `src/modules/geography/cutaway-t11.js` | O1, O4, O5 |


