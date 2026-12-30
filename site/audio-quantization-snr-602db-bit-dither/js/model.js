export function compute({ bits = 16 } = {}) {
  const N = Math.max(2, Math.min(32, Math.round(Number.isFinite(Number(bits)) ? Number(bits) : 16)));
  const snrDb = 6.0206 * N + 1.7609;
  const levels = Math.pow(2, N);
  const logLevels = N * Math.log10(2);
  return { snrDb, logLevels, stepPpm: 1e6 / levels };
}
