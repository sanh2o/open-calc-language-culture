export const GRAIN_GRAMS = 0.065;
export const WORLD_WHEAT_TONS_YR = 780e6;
export function grainsUpTo(sq) {
  return Math.pow(2, sq) - 1;
}
export function tonsUpTo(sq) {
  return (grainsUpTo(sq) * GRAIN_GRAMS) / 1e6;
}
export function worldYearsUpTo(sq) {
  return tonsUpTo(sq) / WORLD_WHEAT_TONS_YR;
}
