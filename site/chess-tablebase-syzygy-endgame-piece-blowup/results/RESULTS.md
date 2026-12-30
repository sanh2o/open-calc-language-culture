# Results — Chess Tablebase Explosion: Why 7 Pieces Take 18 TB & 8 Pieces Break Petabytes

Adding one single piece on a 64-square chessboard multiplies compressed endgame tablebase size roughly 125× per piece! Syzygy tablebases exploded from 7 MB (4-piece) → 939 MB (5-piece) → 149 GB (6-piece) → 18.4 TB (7-piece) — pushing 8-piece projections past 1.5–2 PETABYTES!

- Study ID: Tier 3 #1489 (chess-tablebase-syzygy-endgame-piece-blowup)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Piece-type mix matters hugely: pawnless endgames have far fewer legal symmetries and smaller tables than pawn endgames.
