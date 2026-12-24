export function eloWinProb(gap) {
  return 1 / (1 + Math.pow(10, -gap / 400));
}
export function eloDelta(gap, score = 1, k = 32) {
  return k * (score - eloWinProb(gap));
}
