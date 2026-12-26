export function shannonEntropy(probs) {
  let h = 0;
  for (const p of probs) if (p > 0) h -= p * Math.log2(p);
  return h;
}
export function maxEntropy(symbols) {
  return Math.log2(Math.max(1, symbols));
}
export function redundancyPct(hBits, hMaxBits) {
  return Math.max(0, (1 - hBits / Math.max(1e-9, hMaxBits)) * 100);
}
