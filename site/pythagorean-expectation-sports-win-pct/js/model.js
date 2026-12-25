export function pythagoreanWinPct(pf, pa, k = 2) {
  if (pf <= 0 && pa <= 0) return 0.5;
  const a = Math.pow(Math.max(0, pf), k), b = Math.pow(Math.max(0, pa), k);
  return a / (a + b);
}
export function expectedWins(pf, pa, k, games) {
  return pythagoreanWinPct(pf, pa, k) * games;
}
