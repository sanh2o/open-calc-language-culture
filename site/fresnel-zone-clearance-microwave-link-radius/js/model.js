export function compute({ distKm = 10, freqGhz = 5.0 } = {}) {
  const d = Math.max(0.2, Number.isFinite(Number(distKm)) ? Number(distKm) : 10);
  const f = Math.max(0.1, Number.isFinite(Number(freqGhz)) ? Number(freqGhz) : 5.0);
  // Exact midpoint r1 = 0.5 * sqrt(lambda * d) = 17.32 * sqrt(d_km / (4 * f_GHz)) meters
  const lamM = 0.299792458 / f;
  const r1M = 0.5 * Math.sqrt(lamM * d * 1000);
  const clear60M = 0.6 * r1M;
  return { r1M, clear60M, diamM: 2 * r1M, lamCm: lamM * 100 };
}
