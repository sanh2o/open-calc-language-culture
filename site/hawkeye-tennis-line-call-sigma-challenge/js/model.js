function normCdf(x) {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * ax);
  const erf = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-ax * ax);
  return 0.5 * (1 + sign * erf);
}
export function compute({ callOutMm = 2.6, sigmaMm = 2.6 } = {}) {
  const d = Number(callOutMm) || 0; // positive = called out
  const s = Math.max(0.5, Number(sigmaMm) || 2.6);
  const z = d / s;
  const trueInProbPct = normCdf(-z) * 100;
  const trueOutProbPct = 100 - trueInProbPct;
  return { z, trueInProbPct, trueOutProbPct, ci95Mm: 1.96 * s };
}
