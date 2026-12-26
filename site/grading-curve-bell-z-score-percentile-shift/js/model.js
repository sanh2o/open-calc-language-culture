export function erf(x) {
  const s = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return s * y;
}
export function normalCdf(z) {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}
export function zScore(x, mu, sigma) {
  return (x - mu) / Math.max(1e-6, sigma);
}
export function percentile(x, mu, sigma) {
  return normalCdf(zScore(x, mu, sigma)) * 100;
}
