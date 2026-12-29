# Results — Levenshtein Edit-Distance Explosion: Why Allowing 2 Typos Blows Up Spell-Checkers

For a 7-letter word over 26 letters, edit distance k = 1 spans ~390 unique strings (deletes, inserts, substitutes) — bump tolerance to k = 2 and the combinatorial ball explodes ~190× to ~75,000 strings, and for Devanagari (50+ glyphs) it blasts past 280,000!

- Study ID: Tier 3 #1182 (levenshtein-edit-distance-typo-search-space)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- For k ≥ 2, repeated characters inside a word slightly reduce unique string counts via edit-path collisions.
- Real spellcheckers also add Damerau adjacent-character transpositions.
