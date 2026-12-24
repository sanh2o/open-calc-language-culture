export function trueCount(runningCount, decksLeft) {
  const v = runningCount / Math.max(0.5, decksLeft);
  return Math.abs(v) < 1e-12 ? 0 : v;
}
export function evPct(tc, basePct = -0.5) {
  const v = basePct + 0.5 * tc;
  return Math.abs(v) < 1e-12 ? 0 : v;
}
