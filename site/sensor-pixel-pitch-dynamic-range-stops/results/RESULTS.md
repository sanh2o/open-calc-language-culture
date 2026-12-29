# Results — Camera Sensor Pixel Pitch & Dynamic Range: Why Tiny 200 MP Phone Pixels Clip 5 Stops Early

Photodiode full-well capacity scales with pixel area p²: a 0.6 μm phone pixel holds barely ~1,440 electrons (9.9 stops DR, 31.6 dB peak shot-noise SNR), whereas a 5.9 μm full-frame pixel holds ~139,000 electrons (15.9 stops DR, 51.4 dB SNR) — nearly 100× more photons before highlights clip!

- Study ID: Tier 3 #1384 (sensor-pixel-pitch-dynamic-range-stops)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- When normalized to equal print/screen output size, smaller pixels benefit from spatial averaging (downsampling 4×4 pixels recovers +2 stops per output pixel if read noise stays low).
- Dual-conversion-gain sensors and stacked 2-layer transistors boost areal capacity beyond 4,000 e⁻/μm² in flagship sensors.
