# Results — Glicko Rating Uncertainty: Why Taking 2 Years Off Widens Your Chess Volatility

Glicko models skill drift as a random walk: Rating Deviation grows as RD(t) = min(350, √(RD₀² + c²·t))! An active player (RD = 45, 95% band ±90 pts) who takes 24 inactive periods off widens to RD = 175 (±350 pts) — causing their first comeback win to move their rating ~4× farther!

- Study ID: Tier 3 #1186 (glicko-rating-deviation-inactivity-drift)
- Bundled hub: sanh2o/open-calc-language-culture
- Rows written to results/results.csv: 6

## What This Calculation Cannot Say
- Glicko-2 adds a third volatility parameter σ that rises during erratic streak performance.
- Swing multiplier compares against an RD = 45 opponent baseline.
