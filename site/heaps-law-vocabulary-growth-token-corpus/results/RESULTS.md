# Results — Heaps' Law: Why Reading 10× More Words Only ~3× Your Vocabulary

Heaps' Law says distinct words grow as V(n) = K · n^β with β ≈ 0.45–0.65! At K = 15, β = 0.50, 10,000 tokens hold 1,500 unique words; jump 100× to 1,000,000 tokens and vocabulary only grows 10× to 15,000!

- Study ID: Tier 3 #1082 (heaps-law-vocabulary-growth-token-corpus)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Real corpora saturate mildly when proper nouns and typos are stripped.
- Tokenization rules (subwords vs. whitespace words) shift K and β sharply.
