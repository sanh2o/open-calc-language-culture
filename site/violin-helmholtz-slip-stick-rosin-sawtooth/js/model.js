export function relFMin(beta) {
  return 0.10 / Math.max(0.02, beta);
}
export function relFMax(beta) {
  return 0.01 / (Math.max(0.02, beta) * Math.max(0.02, beta));
}
export function missingHarmonic(beta) {
  return 1 / Math.max(0.02, beta);
}
