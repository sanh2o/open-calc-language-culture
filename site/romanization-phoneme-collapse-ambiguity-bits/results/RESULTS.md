# Results — Informal Romanization Tax: How Typing Hindi, Tamil, or Pinyin in ASCII Destroys Phoneme Entropy

Hindi collapses ~46 native phonemes onto ~24 casual ASCII keys (1.92× collision per phoneme, erasing 5.6 bits across a 6-phoneme word = 50× raw ambiguity); toneless Pinyin collapses ~1,300 toned Mandarin syllables onto 410 ASCII syllables (3.17× per syllable — 32× homophone collision in a 3-syllable phrase)!

- Study ID: Tier 3 #1385 (romanization-phoneme-collapse-ambiguity-bits)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Uniform-symbol bounds overstate real dictionary collisions because language phonotactics and uneven phoneme frequencies eliminate invalid letter clusters.
- Multi-letter digraphs (like 'kh', 'th', 'sh') partially recover lost contrasts at the cost of longer strings and inconsistent user spelling.
