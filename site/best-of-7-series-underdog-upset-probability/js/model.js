function comb(n, k) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
  return r;
}
export function seriesWinProb(p, bestOf = 7) {
  const m = Math.ceil(Math.max(1, bestOf) / 2);
  let sum = 0;
  for (let k = 0; k < m; k++) sum += comb(m - 1 + k, k) * Math.pow(p, m) * Math.pow(1 - p, k);
  return sum;
}
