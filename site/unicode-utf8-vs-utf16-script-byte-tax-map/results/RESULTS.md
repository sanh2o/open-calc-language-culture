# Results — The Unicode Byte Tax: Why Devanagari & CJK Cost 3× English in UTF-8

UTF-8 charges 1 byte for ASCII (English), 2 bytes for Cyrillic/Arabic/Greek, 3 bytes for ALL Indic & CJK scripts (Hindi, Tamil, Telugu, Chinese, Japanese!), and 4 bytes for Emoji — 3× heavier than English on the web!

- Study ID: Tier 3 #1085 (unicode-utf8-vs-utf16-script-byte-tax-map)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Gzip/Brotli HTTP compression shrinks repetitive UTF-8 lead bytes (0xE0) dramatically in transit.
- Combining vowel signs (matras) add extra code points per visual Indic syllable.
