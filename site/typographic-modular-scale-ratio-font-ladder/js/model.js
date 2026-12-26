export function scaleStepPx(basePx, ratio, step) {
  return basePx * Math.pow(ratio, step);
}
export function ratioFromEndpoints(basePx, maxPx, steps) {
  return Math.pow(Math.max(1e-6, maxPx / Math.max(1e-6, basePx)), 1 / Math.max(1, steps));
}
