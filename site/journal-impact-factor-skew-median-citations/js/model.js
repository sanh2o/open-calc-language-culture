export function compute({ baseCites = 2, viralCites = 1802, totalPapers = 100 } = {}) {
  const N = Math.max(10, Math.round(Number.isFinite(Number(totalPapers)) ? Number(totalPapers) : 100));
  const b = Math.max(0, Number.isFinite(Number(baseCites)) ? Number(baseCites) : 2);
  const v = Math.max(b, Number.isFinite(Number(viralCites)) ? Number(viralCites) : 1802);
  const totalCites = (N - 1) * b + v;
  const meanIf = totalCites / N;
  const medianCites = b;
  const skewRatio = b > 0 ? meanIf / b : meanIf;
  const viralSharePct = (v / Math.max(1, totalCites)) * 100;
  return { meanIf, medianCites, skewRatio, viralSharePct };
}
