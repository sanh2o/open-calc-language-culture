# Results — Why sRGB Uses Gamma 2.2: How Linear 8-Bit Images Starve Shadows and Cause Banding

In 8-bit linear storage, HALF of all 256 codes (128–255) get wasted on the brightest single stop of light, leaving just 13 codes below 5% luminance (a jarring 7.8% brightness jump per step!). Encoding with Gamma 2.2 rescues 65 shadow codes — a 5.1x precision boost that cuts visible shadow banding!

- Study ID: Tier 3 #1289 (srgb-gamma-22-shadow-banding-bit-budget)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Official sRGB includes a tiny linear toe near black (L < 0.0031308) to prevent infinite slope at zero.
- Modern HDR displays (1,000–10,000 nits) replace simple power-law gamma with Perceptual Quantizer (SMPTE ST 2084) in 10–12 bits.
