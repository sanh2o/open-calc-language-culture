export function compute({ freqHz = 1000 } = {}) {
  const f = Math.max(50, Math.min(20000, Number.isFinite(Number(freqHz)) ? Number(freqHz) : 1000));
  const fKhz = f / 1000;
  const erbHz = 24.7 * (4.37 * fKhz + 1);
  const relPct = (erbHz / f) * 100;
  const erbRate = 21.4 * Math.log10(4.37 * fKhz + 1);
  return { erbHz, relPct, erbRate, qFactor: f / erbHz };
}
