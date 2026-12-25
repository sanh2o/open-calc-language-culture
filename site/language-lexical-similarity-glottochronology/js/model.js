export function sharedCognates(millennia, rPerMill = 0.81) {
  return Math.pow(rPerMill, 2 * Math.max(0, millennia));
}
export function divergenceMillennia(cognateFrac, rPerMill = 0.81) {
  const c = Math.min(0.999, Math.max(0.01, cognateFrac));
  return Math.log(c) / (2 * Math.log(rPerMill));
}
