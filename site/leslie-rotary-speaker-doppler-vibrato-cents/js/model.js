export function compute({ rpm, radiusM, baseHz }) {
  const n = Math.max(10, Number(rpm));
  const r = Math.max(0.05, Number(radiusM));
  const f0 = Math.max(100, Number(baseHz));
  const c = 343; // m/s speed of sound
  const vMs = (2 * Math.PI * n / 60) * r;
  const fHigh = f0 * (c / (c - vMs));
  const fLow = f0 * (c / (c + vMs));
  const shiftCents = 1200 * Math.log2(fHigh / f0);
  const swingHz = fHigh - fLow;
  return { vMs, fHigh, fLow, shiftCents, swingHz };
}
