export function openModeHz(lenM, k, c = 348) {
  return (k * c) / (2 * Math.max(0.05, lenM));
}
export function closedModeHz(lenM, k, c = 348) {
  return ((2 * k - 1) * c) / (4 * Math.max(0.05, lenM));
}
export function overblowSemitones(isClosed) {
  return isClosed ? 12 * Math.log2(3) : 12;
}
