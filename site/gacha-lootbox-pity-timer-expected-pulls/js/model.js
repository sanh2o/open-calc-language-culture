export function compute({ dropPct, pityCap, costPerPull }) {
  const p = Math.max(0.0005, Math.min(0.5, Number(dropPct) / 100));
  const M = Math.max(1, Math.round(Number(pityCap)));
  const cost = Math.max(0.1, Number(costPerPull));
  const uncappedMean = 1 / p;
  const p99NoPity = Math.ceil(Math.log(0.01) / Math.log(1 - p));
  // Exact closed form for E[min(Geometric(p), M)] = (1 - (1-p)^M) / p
  const pityMean = (1 - Math.pow(1 - p, M)) / p;
  const hitPityProb = Math.pow(1 - p, M - 1); // reach pull M with M-1 misses
  const expectedUsd = pityMean * cost;
  const effectiveRate = 1 / pityMean;
  return { uncappedMean, p99NoPity, pityMean, hitPityProb, expectedUsd, effectiveRate };
}
