# Results — Wordle Information Theory: How One Optimal 5-Letter Opener Kills 98.3% of All Answers

Each 5-letter Wordle guess outputs one of 3⁵ = 243 gray/yellow/green patterns, capping theoretical information at log₂(243) = 7.92 bits. Top openers harvest ~5.86 bits (74% of the channel limit!), dividing 2,315 answers by 2^5.86 = 58x in turn 1 — leaving just ~40 candidate words!

- Study ID: Tier 3 #1285 (wordle-shannon-entropy-eliminated-words)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Geometric-mean survivor count N/2^H differs slightly from arithmetic mean when one feedback bucket (e.g. all-gray) is much larger than others.
- Hard-mode constraints restrict later guesses to matching clues, reducing achievable bits/turn in rhyming traps like _IGHT.
