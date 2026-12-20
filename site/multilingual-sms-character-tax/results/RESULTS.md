# Results — Multilingual SMS Character Tax

Because legacy GSM-7 packs **160 characters** (153 concatenated) while UCS-2/UTF-16 packs **70** (67 concatenated), a **160-character alert takes 1 English segment vs. 3 Hindi/Arabic/Japanese segments (3.0×)**. For long messages, the structural multiplier converges on **2.27×** (153 ÷ 67).

## What This Calculation Cannot Say
- Some characters (like `{}` or `€`) consume 2 GSM-7 septets, while a single emoji forces an entire Latin message into UCS-2.
