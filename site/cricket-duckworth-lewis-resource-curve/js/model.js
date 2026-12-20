const Z0 = [1.0, 0.96, 0.90, 0.82, 0.72, 0.60, 0.46, 0.31, 0.17, 0.07, 0.0];
export function dlsResource(u, w) {
  const ww = Math.max(0, Math.min(10, Math.round(w)));
  const uu = Math.max(0, Math.min(50, u));
  if (ww >= 10 || uu <= 0) return 0;
  const b = 0.035 / Math.max(0.25, Z0[ww]);
  const raw = (1 - Math.exp(-b * uu)) / (1 - Math.exp(-b * 50));
  return Math.min(100, Z0[ww] * raw * 100);
}
