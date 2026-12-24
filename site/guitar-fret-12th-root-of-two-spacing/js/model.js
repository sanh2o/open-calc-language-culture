export function fretDistMm(n, scaleMm = 650) {
  return scaleMm * (1 - Math.pow(2, -Math.max(0, n) / 12));
}
export function fretWidthMm(n, scaleMm = 650) {
  return fretDistMm(n, scaleMm) - fretDistMm(Math.max(0, n - 1), scaleMm);
}
