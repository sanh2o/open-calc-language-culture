# Results — Game-Tree Complexity (b^d): Why Go Outnumbers Atoms in the Universe by 10^280

Claude Shannon (1950) estimated chess game-tree size as b^d ≈ 35^80 ≈ 10^123 (vs. 10^80 atoms in the observable universe!). Go's branching factor ~250 across ~150 plies explodes to ~10^360 — and alpha-beta pruning cuts effective search exponent in HALF (b^(d/2))!

- Study ID: Tier 3 #1184 (chess-branching-factor-game-tree-shannon-n)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Ignores transposition tables (DAG collisions) and heuristic late-move reductions used by modern Stockfish.
- Effective branching factor in Go drops steeply in the endgame as board intersections fill.
