export function compute({ volM3 = 50, freqHz = 250 } = {}) {
  const V = Math.max(5, Number(volM3) || 50);
  const f = Math.max(20, Number(freqHz) || 250);
  const c = 343; // m/s
  const modes = (4 * Math.PI * V / 3) * Math.pow(f / c, 3);
  const modesPerHz = (4 * Math.PI * V * f * f) / (c * c * c);
  return { modes, modesPerHz, logModes: Math.log10(Math.max(1e-3, modes)), avgGapHz: 1 / Math.max(1e-6, modesPerHz) };
}
