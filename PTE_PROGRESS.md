# PTE Academic section — build checklist

Persistent checklist for the staged build. `[x]` = done and checked in the browser.

## Stage 1 — engine
- [x] `pte.html` page, link in main menu and footer
- [x] `assets/pte-base.js` — data registry, parsing, official scoring (shared with the validator)
- [x] `assets/pte.js` — storage, profiles, spaced repetition, word popover, 5 task components, sessions (Learn / Practice / Exam / Teacher), results, 12 vocabulary set types, print view
- [x] `assets/pte-pages.js` — all 11 subsections, router, reading workspace
- [x] `assets/pte.css`

## Stage 2 — content (one module per step)
- [x] Module 1 — The Psychology of Everyday Decisions (B1)
- [x] Module 2 — The Hidden Cost of Convenience (B1+)
- [x] Module 3 — Financial Planning in an Unpredictable World (B1+/B2)
- [x] Module 4 — Why Modern Cities Are Getting Hotter (B2)
- [x] Module 5 — The Science of Sleep and Productivity (B2)
- [x] Module 6 — The Attention Economy (B2/B2+)
- [x] Module 7 — Artificial Intelligence and the Changing Labour Market (B2+/C1)
- [x] Module 8 — The Limits of Economic Growth (C1)
- [x] Illustrations (24 original SVG, 3 per module)

## Stage 3 — methodology and tests
- [x] Reading Academy lessons 5.0–5.7
- [x] 15 worked examples (3 per task type)
- [x] 3 full mock tests
- [x] 8 mini mock tests

## Stage 4 — quality
- [x] `tools/validate-pte.js` passes
- [x] `PTE_CONTENT_REPORT.md` generated
- [x] Browser test: 74 routes, 96 vocabulary sets, 15 walkthroughs, mock with timer, teacher tools, print, desktop + mobile, light + dark — no console errors
