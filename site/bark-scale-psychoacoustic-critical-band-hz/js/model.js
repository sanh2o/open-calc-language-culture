export function compute({ freqHz }) {
  const f = Math.max(50, Math.min(18000, Number(freqHz)));
  const fk = f / 1000;
  // Exact Zwicker & Terhardt (1980) Bark rate and critical bandwidth (Hz)
  const bark = 13 * Math.atan(0.76 * fk) + 3.5 * Math.atan(Math.pow(fk / 7.5, 2));
  const cbwHz = 25 + 75 * Math.pow(1 + 1.4 * fk * fk, 0.69);
  const relWidthPct = (cbwHz / f) * 100;
  return { bark, cbwHz, relWidthPct, bandsPerOctave: 1 / Math.max(0.01, Math.log2(1 + cbwHz / f)) };
}
