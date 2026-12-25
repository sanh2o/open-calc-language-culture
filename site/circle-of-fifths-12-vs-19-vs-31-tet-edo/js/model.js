export function bestEdoError(n, ratio) {
  const target = 1200 * Math.log2(ratio);
  const k = Math.round((n * target) / 1200);
  const cents = (1200 * k) / n;
  return { k, cents, err: cents - target };
}
export function rmsHarmonyError(n) {
  const e5 = bestEdoError(n, 3/2).err;
  const e3 = bestEdoError(n, 5/4).err;
  return Math.sqrt(0.5 * (e5 * e5 + e3 * e3));
}
