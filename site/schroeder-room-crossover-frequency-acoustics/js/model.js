export function compute({ volM3 = 50, rt60 = 0.5 } = {}) {
  const V = Math.max(5, Number(volM3) || 50);
  const T = Math.max(0.1, Number(rt60) || 0.5);
  const fsHz = 2000 * Math.sqrt(T / V);
  // Half-wavelength along typical room dimension L ≈ V^(1/3)
  const roomLenM = Math.cbrt(V);
  const firstModeHz = 343 / (2 * roomLenM);
  return { fsHz, firstModeHz, ratioModal: fsHz / firstModeHz, roomLenM };
}
