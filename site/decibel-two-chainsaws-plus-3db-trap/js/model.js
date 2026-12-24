export function sumDb(l1, l2) {
  return 10 * Math.log10(Math.pow(10, l1 / 10) + Math.pow(10, l2 / 10));
}
export function nSourcesDb(baseDb, n) {
  return baseDb + 10 * Math.log10(Math.max(1, n));
}
