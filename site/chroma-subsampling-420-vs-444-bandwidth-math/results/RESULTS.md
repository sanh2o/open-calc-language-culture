# Results — Chroma Subsampling (4:4:4 vs. 4:2:0): How Video Cuts Half Its Color Data Before Compression

In a 4x2 pixel block, 4:4:4 stores 24 samples (8 Y + 8 Cb + 8 Cr = 3.0/px), whereas 4:2:0 keeps all 8 brightness samples but just 2 Cb + 2 Cr (1.5/px) — slashing raw bandwidth an exact 50.0% so 8K 60fps 10-bit video drops from 59.7 Gbps (breaking HDMI 2.1's 48 Gbps wall!) down to 29.9 Gbps!

- Study ID: Tier 3 #1283 (chroma-subsampling-420-vs-444-bandwidth-math)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- HDMI 2.1 uses 48 Gbps gross signaling (~42.6 Gbps effective video payload after FRL framing/FEC overhead).
- Modern streaming codecs (AV1/HEVC) add 100x–400x inter-frame compression on top of raw chroma subsampling.
