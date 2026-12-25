# Results — WCAG Color Contrast: Why '#777 on White' Fails

WCAG relative luminance weights sRGB channels as 0.2126·R + 0.7152·G + 0.0722·B after gamma linearization! Pure green (#00FF00) radiates 10× more human brightness than pure blue (#0000FF) — and ‘#777’ on white hits 4.48:1, barely failing AA (4.5:1)!

- Study ID: Tier 3 #887 (color-contrast-wcag-relative-luminance-math)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- WCAG 2.x overlooks polarity asymmetry (dark mode vs. light mode) and font weight — newer APCA improves perceptual matching.
