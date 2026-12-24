export function chladniHz(m, n, cBase = 55, p = 2.0) {
  return cBase * Math.pow(Math.max(1, m + 2 * n), p);
}
export function chladniRatio(m, n, p = 2.0) {
  return Math.pow(Math.max(1, m + 2 * n) / 2, p);
}
