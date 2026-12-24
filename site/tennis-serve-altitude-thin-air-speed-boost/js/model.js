export function relDensity(altM, H = 8500) {
  return Math.exp(-Math.max(0, altM) / H);
}
export function serveRetainedKmh(v0Kmh, altM, distM = 23.77) {
  const m = 0.057, r = 0.0335, A = Math.PI * r * r, cd = 0.55;
  const rho = 1.225 * relDensity(altM);
  const k = 0.5 * rho * cd * A / m;
  return v0Kmh * Math.exp(-k * distM);
}
