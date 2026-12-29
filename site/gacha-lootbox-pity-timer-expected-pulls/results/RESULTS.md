# Results — Gacha & Loot-Box Pity-Timer Math: Why a 0.6% Drop Rate Needs 766 Pulls at the 99th Percentile

Without a pity cap, a 0.6% drop rate averages 166.7 pulls — and 1 in 100 players suffers 766+ dry pulls! Adding a 90-pull hard pity slashes expected pulls by 58% down to 69.7 pulls (exact E = (1−(1−p)^M)/p), though 58.5% of all hits still arrive ONLY at the 90th-pull ceiling!

- Study ID: Tier 3 #1389 (gacha-lootbox-pity-timer-expected-pulls)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Games with 'soft pity' (ramping drop rate from pull 74 to 89) pull the true expected count slightly below the pure hard-pity formula.
- 50/50 featured-character coin flips effectively double worst-case pulls to 2M for a specific guaranteed target.
