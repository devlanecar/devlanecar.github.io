# La Necar · IT Year-End Report

| Route | What it is |
|---|---|
| `/` | **IT Year-End Report 2026** (41 slides) |
| `/2025` | Last year's report, unchanged |
| `/lead`, `/trifold`, `/transitionmain`, `/transitionmin` | Existing marketing pages, unchanged |

## Run it

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build
```

## Using the 2026 report

* **Navigate:** arrow keys / swipe / bottom bar. `G` overview, `T` light/dark, `F` fullscreen.
* **Download:** *Download* menu → PDF or PowerPoint, in **Dark** or **Light**.
  Each download re-renders every slide off-screen in the chosen theme with motion disabled and
  every value at its final state, waits for fonts and images to finish loading, then captures
  each slide at 1920×1080 (2× resolution). Starting a download mid-animation is safe: the file
  never contains a half-drawn chart. The PDF also carries a hidden text layer, so it is searchable.
* Capture uses `modern-screenshot`, with `html2canvas` as an automatic fallback.
  Tested in Chromium; if a browser blocks the capture the app says so rather than saving a blank file.

## Where things live

```
eoy_2026_techreport/source-data/   raw exports the report is built from (CSV, PDF, DOCX, XLSX)
eoy_2026_techreport/design-references/   the layout inspiration images
scripts/build-report-data.mjs      raw exports -> src/report2026/data.generated.ts
src/report2026/
  index.tsx          viewer + export controls
  export.ts          PDF / PPTX capture pipeline
  outline.ts         slide order (single source of truth; Contents reads page numbers from it)
  theme.tsx          light/dark palettes
  report.css         design system
  lla.ts             Language Learning App content (transcribed from the developer's report)
  components/kit.tsx shared building blocks
  slides/*.tsx       the slides
public/brand/        app logos used in the report
```

## Refreshing the numbers

Replace the files in `eoy_2026_techreport/source-data/`, then:

```bash
npm run data:2026    # regenerates src/report2026/data.generated.ts
```

Every figure that comes from an export is computed by that script. Narrative text on the
Language Learning App slides comes from `src/report2026/lla.ts`.

Chepperd360 and Scimik usage comes from the latest dated audit CSV in each local source folder.
`npm run data:2026` refreshes the committed `usage.generated.ts` when both CSVs are present.
A fresh checkout can build from the committed aggregates. The audit rows and screenshots stay in the local source folders.

## Brand assets

| File in `public/brand/` | Used for |
|---|---|
| `lanecar-logo.png` | La Necar website / company |
| `fccs-logo.png` | FCCS website |
| `chepperd-logo.png` | Chepperd360 |
| `scimik-logo.png` | Scimik |

To swap a logo, replace the file (or edit `BRAND` in `src/report2026/components/kit.tsx`).
The FCCS logo supplied is only 77px wide, so it is shown small; a larger file will sharpen it.
