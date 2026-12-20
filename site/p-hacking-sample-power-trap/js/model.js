export function fwer(m, { alpha = 0.05 } = {}) {
  const fwerPct = (1 - Math.pow(1 - alpha, m)) * 100;
  const bonfAlpha = alpha / Math.max(1, m);
  const expFalsePos = m * alpha;
  return { m, alpha, fwerPct, bonfAlpha, expFalsePos };
}
