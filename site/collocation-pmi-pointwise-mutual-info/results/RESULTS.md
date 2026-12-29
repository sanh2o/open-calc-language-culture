# Results — Pointwise Mutual Information (PMI): How NLP Separates 'New York' From 'Of The'

'Of the' appears millions of times, yet 'of' and 'the' are so common individually that their co-occurrence barely beats chance (PMI ≈ +1.5 bits)! Meanwhile 'Hong Kong' co-occurs 20,000× more often than independent chance — lighting up at PMI = +14.3 bits!

- Study ID: Tier 3 #1189 (collocation-pmi-pointwise-mutual-info)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Maximum-likelihood PMI is noisy for tiny counts (cXY < 5); smoothed PPMI or log-likelihood ratio (G²) handles sparse tail counts better.
- Measures statistical association, not grammatical syntax.
