export function compute({ branch, plies, nodesPerSecExp }) {
  const b = Math.max(1.5, Number(branch));
  const d = Math.max(2, Number(plies));
  const rateExp = Math.max(3, Number(nodesPerSecExp)); // 10^rateExp nodes/sec
  const log10Tree = d * Math.log10(b);
  const log10AlphaBeta = (d / 2) * Math.log10(b);
  // Max plies searchable in 10 seconds (budget = 10^(rateExp+1))
  const budgetExp = rateExp + 1;
  const brutePlies10s = budgetExp / Math.log10(b);
  const abPlies10s = 2 * brutePlies10s;
  return { log10Tree, log10AlphaBeta, brutePlies10s, abPlies10s };
}
