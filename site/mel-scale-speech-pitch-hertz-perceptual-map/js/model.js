export function compute({ freqHz = 1000 } = {}) {
  const f = Math.max(20, Math.min(20000, Number.isFinite(Number(freqHz)) ? Number(freqHz) : 1000));
  const mels = 2595 * Math.log10(1 + f / 700);
  // Local sensitivity dm/df = 2595 / (ln(10) * (700 + f))
  const melsPer100Hz = (2595 / (Math.LN10 * (700 + f))) * 100;
  return { mels, melsPer100Hz, ratioTo1k: mels / 1000, hzPerMel: 100 / melsPer100Hz };
}
