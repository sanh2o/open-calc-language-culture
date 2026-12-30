export function compute({ nCore, nClad }) {
  const n1 = Math.max(1.1, Number(nCore));
  const n2 = Math.max(1.0, Math.min(n1 - 0.002, Number(nClad)));
  const na = Math.sqrt(n1 * n1 - n2 * n2);
  const acceptHalfDeg = (Math.asin(Math.min(1, na)) * 180) / Math.PI;
  const critDeg = (Math.asin(n2 / n1) * 180) / Math.PI;
  const relDeltaPct = ((n1 - n2) / n1) * 100;
  return { na, acceptHalfDeg, fullConeDeg: 2 * acceptHalfDeg, critDeg, relDeltaPct };
}
