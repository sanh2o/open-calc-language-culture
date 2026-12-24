# Results — Nyquist 44.1 kHz Audio & Aliasing Fold-Back

To faithfully capture every wave up to human hearing (~20 kHz), Nyquist demands f_s > 40 kHz. Without an anti-aliasing filter, a 30 kHz ultrasonic tone sampled at 44.1 kHz folds back into a fake 14.1 kHz shriek!

- Study ID: Tier 3 #605 (nyquist-44khz-cd-audio-aliasing-wall)
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ideal impulse sampling without analog anti-aliasing low-pass filter.
