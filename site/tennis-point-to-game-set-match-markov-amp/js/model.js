export function probGame(p) {
  const q = 1 - p;
  const pDeuce = (p * p) / Math.max(1e-12, p * p + q * q);
  return Math.pow(p, 4) * (1 + 4 * q + 10 * q * q) + 20 * Math.pow(p, 3) * Math.pow(q, 3) * pDeuce;
}
export function probTiebreak(p) {
  // Exact DP to 7 win-by-2
  const dp = Array.from({ length: 7 }, () => Array(7).fill(0));
  const q = 1 - p;
  const pDeuce = (p * p) / Math.max(1e-12, p * p + q * q);
  let win = 0;
  function solve(a, b) {
    if (a === 7) return 1;
    if (b === 7) return 0;
    if (a === 6 && b === 6) return pDeuce;
    if (dp[a][b] !== 0) return dp[a][b];
    return (dp[a][b] = p * solve(a + 1, b) + q * solve(a, b + 1));
  }
  win = solve(0, 0);
  return win;
}
export function probSet(p) {
  const g = probGame(p), l = 1 - g, tb = probTiebreak(p);
  const dp = Array.from({ length: 7 }, () => Array(7).fill(-1));
  function solve(a, b) {
    if (a === 6 && b <= 4) return 1;
    if (b === 6 && a <= 4) return 0;
    if (a === 7 && b === 5) return 1;
    if (b === 7 && a === 5) return 0;
    if (a === 6 && b === 6) return tb;
    if (dp[a][b] !== -1) return dp[a][b];
    return (dp[a][b] = g * solve(a + 1, b) + l * solve(a, b + 1));
  }
  return solve(0, 0);
}
export function probBestOf(s, k) {
  // k = 3 (first to 2) or 5 (first to 3)
  const q = 1 - s;
  if (k === 3) return s * s * (1 + 2 * q);
  return s * s * s * (1 + 3 * q + 6 * q * q);
}
