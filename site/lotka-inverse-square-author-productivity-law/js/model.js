export function compute({ papersN = 2, baseAuthors = 1000 } = {}) {
  const n = Math.max(1, Math.min(50, Math.round(Number.isFinite(Number(papersN)) ? Number(papersN) : 2)));
  const total = Math.max(100, Number.isFinite(Number(baseAuthors)) ? Number(baseAuthors) : 1000);
  // Exact normalized Lotka constant = 1 / zeta(2) = 6 / pi^2 = 0.607927
  const c = 6 / (Math.PI * Math.PI);
  const sharePct = (c / (n * n)) * 100;
  const authorCount = (sharePct / 100) * total;
  const vsOneHit = 1 / (n * n);
  return { sharePct, authorCount, vsOneHitPct: vsOneHit * 100, oneHitPct: c * 100 };
}
