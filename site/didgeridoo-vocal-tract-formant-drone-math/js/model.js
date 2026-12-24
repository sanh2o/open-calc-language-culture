export function didgHz(lenM, c = 343) {
  return c / (4 * Math.max(0.4, lenM));
}
export function cheekFlowMls(volMl, inhaleS) {
  return Math.max(0, volMl) / Math.max(0.1, inhaleS);
}
export function maxInhaleS(volMl, flowMls = 120) {
  return Math.max(0, volMl) / Math.max(10, flowMls);
}
