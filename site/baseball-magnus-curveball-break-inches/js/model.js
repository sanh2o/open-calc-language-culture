export function magnusBreakIn(rpm, mph, eff = 1.0) {
  const k = 15 * 80 / 2100;
  return k * Math.max(0, rpm) * Math.max(0, Math.min(1, eff)) / Math.max(40, mph);
}
