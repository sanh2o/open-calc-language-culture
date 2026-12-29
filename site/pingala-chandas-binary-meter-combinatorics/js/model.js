function fib(k) {
  let a = 0, b = 1;
  for (let i = 0; i < k; i++) { const t = a + b; a = b; b = t; }
  return a;
}
function binom(n, k) {
  let res = 1;
  const m = Math.min(k, n - k);
  for (let i = 1; i <= m; i++) res = (res * (n - m + i)) / i;
  return Math.round(res);
}
export function compute({ units }) {
  const n = Math.max(1, Math.min(26, Math.round(Number(units))));
  const varnaMeters = Math.pow(2, n); // 2^n syllable-counted meters
  const matraMeters = fib(n + 1); // F_{n+1} mora/beat-counted meters (Virahanka-Hemacandra)
  const meruPeak = binom(n, Math.floor(n / 2)); // central binomial in Meru-prastara
  const ratioVarnaToMatra = varnaMeters / matraMeters;
  const beatEntropyBits = Math.log2(matraMeters);
  return { varnaMeters, matraMeters, meruPeak, ratioVarnaToMatra, beatEntropyBits };
}
