export function ratioToCents(ratio) {
  return 1200 * Math.log2(ratio);
}
export function tetErrorCents(semitones, num, den) {
  return semitones * 100 - ratioToCents(num / den);
}
export function pythagoreanCommaCents() {
  return ratioToCents(Math.pow(1.5, 12) / Math.pow(2, 7));
}
