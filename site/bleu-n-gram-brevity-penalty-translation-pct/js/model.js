export function compute({ candLen = 10, refLen = 20, precPct = 80 } = {}) {
  const c = Math.max(1, Number.isFinite(Number(candLen)) ? Number(candLen) : 10);
  const r = Math.max(1, Number.isFinite(Number(refLen)) ? Number(refLen) : 20);
  const p = Math.max(1, Math.min(100, Number.isFinite(Number(precPct)) ? Number(precPct) : 80));
  const bp = c >= r ? 1.0 : Math.exp(1 - r / c);
  const bleu = bp * p;
  return { bleu, bp, cutPct: (1 - bp) * 100 };
}
