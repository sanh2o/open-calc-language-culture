# Results — Digital Audio Bit Depth (6.02N + 1.76 dB): Why 16-Bit CD Is Plenty for Listening and 24-Bit Is for Recording

Ideal uniform PCM quantization obeys exact SQNR = 6.0206·N + 1.76 dB: 8-bit retro audio hisses at 49.9 dB, 16-bit CD hits 98.1 dB (spanning whisper to jet engine!), and 24-bit reaches 146.3 dB — beating the thermal Brownian-motion noise floor of air molecules themselves (~130 dB)!

- Study ID: Tier 3 #1288 (audio-bit-depth-quantization-dynamic-range)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Triangular PDF dithering lowers ideal flat SQNR by ~4.8 dB while eliminating harmonic distortion on quiet decays.
- Real analog-to-digital converters top out around 20–21 ENOB (~122–128 dB) due to resistor Johnson-Nyquist thermal noise.
