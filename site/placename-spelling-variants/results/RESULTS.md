# Results — Indian Placename Spelling Variants

Across 8 major cities alone, there are **36 widely used English spellings** — with **Tiruchirappalli** & **Visakhapatnam** carrying **6 variants each** and edit distances up to **11 characters**. Exact-match SQL joins silently drop records whenever colonial names, `th/t`, or `pp/p` collide.

| Canonical | Variants | Avg Edit Dist | Max Edit Dist | Root Cause |
|---|---:|---:|---:|---|
| Tiruchirappalli | 6 | 4.6 | 11 | Geminate pp + th/t + colonial |
| Visakhapatnam | 6 | 3.6 | 10 | Aspirated kh/k + colonial truncation |
| Thiruvananthapuram | 5 | 5.8 | 11 | th/t dental + vowel drop + colonial |
| Varanasi | 5 | 4.0 | 6 | Historical + s/sh + a/e vowel drift |
| Mysuru | 4 | 2.3 | 3 | Diphthong ai/y + rename |
| Bengaluru | 4 | 2.0 | 3 | Official rename + e/a vowel shift |
| Jabalpur | 3 | 3.5 | 5 | Colonial vowel + -pur/-pore |
| Kochi | 3 | 1.5 | 2 | Colonial + geminate translit. |

## What This Calculation Cannot Say
- Curated illustrative list of well-known cities; full Census village directories exhibit tens of thousands of spelling variants across Devanagari, Tamil, and Bangla transliterations.
