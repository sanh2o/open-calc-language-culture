export function bracketProb(p, games = 63) {
  return Math.pow(Math.max(0.01, Math.min(1, p)), games);
}
export function bracketLog10OneIn(p, games = 63) {
  return -games * Math.log10(Math.max(0.01, Math.min(1, p)));
}
