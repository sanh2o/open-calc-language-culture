# Results — Karplus–Strong Audio: Simulating Strings With Noise

Feed random noise into a delay loop of N = round(f_s / f − 0.5) samples and average neighbors! Without fractional delay interpolation, a 44.1 kHz guitar high-E (330 Hz) rounds to N = 133 samples — snapping pitch +2 cents out of tune, while a 2,000 Hz chime drifts a glaring +40 cents!

- Study ID: Tier 3 #708 (karplus-strong-plucked-string-delay-loop)
- Rows written to results/results.csv: 8

## What This Calculation Cannot Say
- Uninterpolated integer delay line; real implementations add fractional all-pass filters to eliminate tuning drift.
