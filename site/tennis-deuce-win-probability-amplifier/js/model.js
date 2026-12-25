export function gameWinProb(p) {
  const q = 1 - p;
  const deuceWin = (p * p) / (p * p + q * q);
  return Math.pow(p, 4) * (1 + 4 * q + 10 * q * q) + 20 * Math.pow(p, 3) * Math.pow(q, 3) * deuceWin;
}
export function setWinProb(pg) {
  // Exact DP over games (tiebreak at 6-6 with P=pg approximation)
  const memo = new Map();
  const solve = (a, b) => {
    if (a === 6 && b <= 4) return 1;
    if (b === 6 && a <= 4) return 0;
    if (a === 7) return 1;
    if (b === 7) return 0;
    if (a === 6 && b === 6) return pg;
    const key = `${a},${b}`;
    if (memo.has(key)) return memo.get(key);
    const val = pg * solve(a + 1, b) + (1 - pg) * solve(a, b + 1);
    memo.set(key, val);
    return val;
  };
  return solve(0, 0);
}
export function bo3Prob(ps) {
  return ps * ps * (3 - 2 * ps);
}
export function bo5Prob(ps) {
  return Math.pow(ps, 3) * (10 - 15 * ps + 6 * ps * ps);
}
