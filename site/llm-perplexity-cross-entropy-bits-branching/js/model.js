export function compute({ lossNats = 2.0 } = {}) {
  const L = Math.max(0.05, Math.min(10.0, Number.isFinite(Number(lossNats)) ? Number(lossNats) : 2.0));
  const ppl = Math.exp(L);
  const bitsPerToken = L / Math.LN2;
  const avgProbPct = (1 / ppl) * 100;
  return { ppl, bitsPerToken, avgProbPct };
}
