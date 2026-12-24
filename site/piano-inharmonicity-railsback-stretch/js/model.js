export function overtoneCentsSharp(harmonicN, B = 0.0006) {
  const n = Math.max(1, Number(harmonicN) || 1);
  return 600 * Math.log2(1 + Math.max(0, B) * n * n);
}
export function partialRatio(harmonicN, B = 0.0006) {
  const n = Math.max(1, Number(harmonicN) || 1);
  return n * Math.sqrt(1 + Math.max(0, B) * n * n);
}
