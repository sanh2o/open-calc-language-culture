# Results — LLM Perplexity: Exact Effective Word Choices From Cross-Entropy Loss

Dropping cross-entropy loss from 4.0 → 2.0 nats isn't '2× better' — perplexity crashes 7.4× from 54.6 plausible next words straight down to just 7.4 guesses (and loss 1.0 hits 2.72!)

- Study ID: Tier 3 #1785 (llm-perplexity-cross-entropy-bits-branching)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Perplexity depends on tokenizer vocabulary size — compare strictly within identical tokenizers.
