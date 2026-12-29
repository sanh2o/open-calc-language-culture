# Results — BPE Tokenizer Fertility Tax: Why Hindi and Tamil Cost 3x to 5x More LLM Tokens Than English

Subword BPE tokenizers trained on English-heavy corpora average ~1.30 tokens per English word, but explode to ~3.1 tokens/word in Hindi Devanagari, ~4.5 in Tamil, and ~6.2 in Burmese — slashing a 128k-token context window from 98,500 English words down to just 28,400 Tamil words while multiplying API costs 3.5x–4.8x!

- Study ID: Tier 3 #1281 (bpe-tokenizer-fertility-indic-latin-tax)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Agglutinative languages like Tamil and Finnish pack more morphemes per whitespace word than English, partially offsetting raw per-word fertility when measured per-sentence.
- Newer 200k–256k multilingual vocabularies (e.g. o200k, Gemma-256k) narrow the gap relative to older 50k–100k BPE tokenizers.
