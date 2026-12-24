export function glassHz(fillFrac, f0 = 800, beta = 1.6) {
  const u = Math.max(0, Math.min(1, fillFrac));
  return f0 / Math.sqrt(1 + Math.max(0, beta) * Math.pow(u, 4));
}
