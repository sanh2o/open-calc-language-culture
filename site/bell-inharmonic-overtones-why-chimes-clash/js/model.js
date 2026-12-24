export function partialHz(baseHz, ratio) {
  return baseHz * ratio;
}
export function centsDiff(f1, f2) {
  if (f1 <= 0 || f2 <= 0) return 0;
  const v = 1200 * Math.log2(f1 / f2);
  return Math.abs(v) < 1e-12 ? 0 : v;
}
export function nearestHarmonicCents(ratio) {
  const m = Math.max(1, Math.round(ratio));
  return centsDiff(ratio, m);
}
