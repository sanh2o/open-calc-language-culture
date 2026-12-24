function erf(x) {
  const s = x < 0 ? -1 : 1, a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return s * y;
}
export function riffleTV(k, nCards = 52) {
  const c = Math.pow(Math.max(4, nCards), 1.5) / (4 * Math.sqrt(3) * Math.pow(2, k));
  return Math.max(0, Math.min(1, erf(c / Math.SQRT2)));
}
