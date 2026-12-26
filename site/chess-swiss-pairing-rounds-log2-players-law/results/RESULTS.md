# Results — Swiss Chess Tournaments: Why 1,000 Players Only Need 10 Rounds

Round-robin demands N−1 rounds (1,023 for 1,024 players — 523,776 total games!). Swiss pairing halves the undefeated pool every round: R = ⌈log₂(N)⌉ = just 10 rounds — a 102× speedup!

- Study ID: Tier 3 #1087 (chess-swiss-pairing-rounds-log2-players-law)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Exact silver/bronze ties often require tiebreaks (Buchholz, Sonneborn–Berger) beyond round count.
- Draws can leave two undefeated leaders or zero.
