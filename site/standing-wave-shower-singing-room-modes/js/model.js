export function roomModeHz(n, lengthM, c = 343) {
  return (Math.max(1, n) * c) / (2 * Math.max(0.3, lengthM));
}
