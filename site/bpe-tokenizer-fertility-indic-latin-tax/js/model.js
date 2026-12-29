export function compute({ fertility, docWords, pricePerM }) {
  const f = Math.max(1.0, Number(fertility));
  const w = Math.max(100, Number(docWords));
  const p = Math.max(0.1, Number(pricePerM));
  const totalTokens = w * f;
  const ctxWords128k = 128000 / f;
  const costUsd = (totalTokens / 1e6) * p;
  const taxVsEnglish = f / 1.3;
  return { totalTokens, ctxWords128k, costUsd, taxVsEnglish };
}
