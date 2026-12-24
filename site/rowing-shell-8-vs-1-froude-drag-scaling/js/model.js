export function crewSpeedMult(n) {
  return Math.pow(Math.max(1, n), 1 / 9);
}
export function race2kSec(n, singleSec = 391) {
  return singleSec / crewSpeedMult(n);
}
