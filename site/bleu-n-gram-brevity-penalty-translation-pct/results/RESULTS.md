# Results — BLEU Translation Score: How the Brevity Penalty Kills Short-Answer Cheating

Even with 80% geometric n-gram precision, outputting only half the reference length (c = 10 vs r = 20) triggers BP = exp(−1.0) = 0.368 — slashing BLEU straight from 80.0 down to 29.4!

- Study ID: Tier 3 #1784 (bleu-n-gram-brevity-penalty-translation-pct)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Surface n-gram overlap misses synonyms and deeper meaning accuracy.
