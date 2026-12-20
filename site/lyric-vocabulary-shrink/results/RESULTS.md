# Results — Is Hindi Film Lyric Vocabulary Shrinking?

Strictly aggregate statistics across **55,235 Indian film songs (18,493,124 tokens, 1940–2026)**. **ZERO lyric text or word lists exported.**

## Headline Reveal

- **No — measured lexical diversity rose sharply from the 1950s to the 2010s.**
- **Raw TTR jumped +84.2%** (0.189 → 0.348) — **2.24× steeper** than length-normalized diversity, because average Hindi song length shrank from **407 tokens (1980s)** to **287 tokens (2010s)**.
- Even **MATTR-50** (immune to song-length bias) rose **+37.6%** (0.436 → 0.600) before easing slightly to **0.573** in the 2020s.

## Hindi Decades Table

| Decade | Songs | Avg Tokens | Raw TTR | MATTR-50 | MATTR-100 | Hapax % | Line Repeat % |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1940s | 648 | 336 | 0.211 | 0.448 | 0.344 | 25.6% | 23.7% |
| 1950s | 1,803 | 357 | 0.189 | 0.436 | 0.325 | 23.8% | 25.3% |
| 1960s | 2,437 | 372 | 0.198 | 0.458 | 0.343 | 25.0% | 26.2% |
| 1970s | 2,207 | 393 | 0.207 | 0.468 | 0.357 | 28.4% | 25.2% |
| 1980s | 2,453 | 407 | 0.208 | 0.469 | 0.361 | 28.9% | 27.7% |
| 1990s | 3,443 | 393 | 0.211 | 0.481 | 0.374 | 31.4% | 34.7% |
| 2000s | 4,879 | 349 | 0.257 | 0.524 | 0.419 | 38.7% | 34.3% |
| 2010s | 6,540 | 287 | 0.348 | 0.600 | 0.496 | 47.8% | 29.7% |
| 2020s | 4,898 | 323 | 0.311 | 0.573 | 0.470 | 44.7% | 30.4% |

## What This Calculation Cannot Say

- Tokenization does **not** distinguish poetic register from Hinglish/English code-switching or spelling inconsistency in romanized web lyrics (which inflates unique token counts in modern songs).
- Lexical diversity measures surface token variety, not poetic craft, rhyme, or emotional depth.
