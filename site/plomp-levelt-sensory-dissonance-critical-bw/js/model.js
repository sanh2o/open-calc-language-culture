export function compute({ baseHz = 500, deltaHz = 29 } = {}) {
  const f = Math.max(100, Math.min(4000, Number.isFinite(Number(baseHz)) ? Number(baseHz) : 500));
  const df = Math.max(0, Number.isFinite(Number(deltaHz)) ? Number(deltaHz) : 29);
  // Classic Sethares/Plomp-Levelt normalization: x = 0.24 / (0.0207*f + 18.96)
  const s = 0.24 / (0.0207 * f + 18.96);
  const raw = Math.exp(-3.5 * s * df) - Math.exp(-5.75 * s * df);
  const peakX = Math.log(5.75 / 3.5) / (5.75 - 3.5);
  const peakVal = Math.exp(-3.5 * peakX) - Math.exp(-5.75 * peakX);
  const roughPct = Math.max(0, (raw / peakVal) * 100);
  const peakHz = peakX / s;
  return { roughPct, peakHz, ratioToPeak: df / peakHz };
}
