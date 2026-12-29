# Results — The A-Weighting Decibel Blindspot: Why a 95 dB Subwoofer Legally Reads Only 69 dBA

Under the exact IEC 61672-1 A-weighting filter, 63 Hz bass is attenuated by −26.2 dB (vs. just −0.8 dB for C-weighting) and 31.5 Hz sub-bass by −39.5 dB — hiding a 347× to 4,465× acoustic-power blindspot that lets a 95 dBC subwoofer slip under a 70 dBA legal limit!

- Study ID: Tier 3 #1386 (a-weighting-dba-vs-dbc-bass-blindspot)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Real broadband noise integrates energy across the full spectrum; single-tone curves represent the pure filter response at each frequency band.
- Smartphone microphone MEMS capsules roll off steeply below 50–80 Hz on top of software A-weighting.
