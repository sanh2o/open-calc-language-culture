export function bounceTotalSec(h0 = 2, e = 0.8, g = 9.81) {
  const t0 = Math.sqrt(2 * Math.max(0, h0) / g);
  const c = Math.max(0, Math.min(0.98, e));
  return t0 * (1 + c) / (1 - c);
}
export function bounceTotalM(h0 = 2, e = 0.8) {
  const c = Math.max(0, Math.min(0.98, e));
  return Math.max(0, h0) * (1 + c * c) / (1 - c * c);
}
