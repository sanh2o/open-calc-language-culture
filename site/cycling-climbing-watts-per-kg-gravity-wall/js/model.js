export function climbWatts(massKg, kmh, gradePct, crr = 0.005) {
  const v = Math.max(0.5, kmh) / 3.6;
  const g = 9.81, gr = gradePct / 100;
  return massKg * g * v * (gr + crr) + 0.5 * 1.225 * 0.32 * v * v * v;
}
export function gravWkg(kmh, gradePct) {
  return 9.81 * (Math.max(0, kmh) / 3.6) * (gradePct / 100);
}
