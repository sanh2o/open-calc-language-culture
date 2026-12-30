export function compute({ ksRatio = 0.06 } = {}) {
  const ks = Math.max(0.001, Number.isFinite(Number(ksRatio)) ? Number(ksRatio) : 0.06);
  // Exact inverse Kubelka-Munk: R = 1 + K/S - sqrt((K/S)^2 + 2*(K/S))
  const refl = 1 + ks - Math.sqrt(ks * ks + 2 * ks);
  const checkKs = Math.pow(1 - refl, 2) / (2 * refl);
  return { reflPct: refl * 100, absorbPct: (1 - refl) * 100, ksRatio: ks, checkKs };
}
