export function compute({ newProbPct = 10 } = {}) {
  const p = Math.max(0.005, Math.min(0.85, (Number(newProbPct) || 10) / 100));
  const rho = 1 / (1 - p);
  const alphaTail = 1 + rho;
  // Exact asymptotic share of frequency-1 items (hapax legomena): 1 / (1 + rho) = (1-p)/(2-p)
  const hapaxPct = (1 / (1 + rho)) * 100;
  const zipfS = 1 / rho; // 1 - p
  return { rho, alphaTail, hapaxPct, zipfS };
}
