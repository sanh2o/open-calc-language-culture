# Results — P-Hacking & Sample Power Trap

At **α = 0.05**, running **20 independent null tests** produces at least one “statistically significant” hit **64.2%** of the time (expected false positives: **1.0**). Bonferroni correction tightens α to **0.0025**, while lowering the field standard to **α = 0.005** pulls m=20 down to **9.5%**.

## What This Calculation Cannot Say
- Real analyses often test correlated outcomes, which lowers FWER slightly below the independent bound while adding researcher degrees of freedom.
