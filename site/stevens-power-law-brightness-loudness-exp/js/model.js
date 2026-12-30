export function compute({ exponentA, stimRatio }) {
  const a = Math.max(0.1, Math.min(4.0, Number(exponentA)));
  const r = Math.max(1, Number(stimRatio));
  const perceivedMult = Math.pow(r, a);
  const forDoublePercept = Math.pow(2, 1 / a);
  const compressionRatio = perceivedMult / r;
  return { perceivedMult, forDoublePercept, compressionRatio, logPercept: Math.log10(perceivedMult) };
}
