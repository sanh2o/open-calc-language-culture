export function attentionLeftPct(hours, halfLifeH = 24) {
  return 100 * Math.pow(0.5, Math.max(0, hours) / Math.max(1, halfLifeH));
}
export function hoursToForget95(halfLifeH = 24) {
  return Math.max(1, halfLifeH) * Math.log2(20);
}
