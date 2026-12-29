function comb(n, k) {
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - i + 1)) / i;
  return r;
}
function seriesWin(p, N) {
  const need = Math.floor(N / 2) + 1;
  let prob = 0;
  for (let k = need; k <= N; k++) {
    prob += comb(N, k) * Math.pow(p, k) * Math.pow(1 - p, N - k);
  }
  return prob;
}
export function compute({ pWinPct, bestOf }) {
  const p = Math.max(0.5, Math.min(0.95, Number(pWinPct) / 100));
  const N = Math.max(1, Math.round(Number(bestOf) / 2) * 2 + 1 - (Number(bestOf) % 2 === 1 ? 2 : 0));
  const oddN = N % 2 === 1 ? N : N + 1;
  const favSeriesWin = seriesWin(p, oddN);
  const upsetProb = 1 - favSeriesWin;
  let gamesFor90 = 1;
  if (p <= 0.501) gamesFor90 = 999;
  else {
    while (gamesFor90 < 199 && seriesWin(p, gamesFor90) < 0.90) gamesFor90 += 2;
  }
  return { oddN, favSeriesWin, upsetProb, gamesFor90 };
}
