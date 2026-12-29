# Results — CIELAB Delta-E Color Error: Why Saturated Colors Hide 3× Bigger Drift Than Neutral Gray

Under the CIE94 perceptual metric, chroma tolerance widens linearly as S_C = 1 + 0.045·C*: a 6-unit chroma error on neutral gray (C*=0) hits ΔE94 = 6.0 (2.6× the 2.3 JND limit — blatant mismatch!), whereas the exact same 6-unit error on saturated red (C*=80) shrinks to ΔE94 = 1.3 (completely invisible to the human eye)!

- Study ID: Tier 3 #1382 (cielab-delta-e-color-jnd-threshold)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- CIEDE2000 adds small blue-hue rotation and lightness-curve refinements over CIE94, especially near dark blues and L* ≠ 50.
- Textiles use k_L = 2 and K_1 = 0.048, doubling tolerance to lightness shifts relative to smooth glossy graphic prints.
