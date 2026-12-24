export function sideForceCoeff(speedKmh, ageFactor = 0.5) {
  // Conventional positive (< transition), reverse negative (> transition)
  const vCrit = 158 - 30 * Math.max(0, Math.min(1, ageFactor)); // new ball ~158 km/h, old rough ~128 km/h
  return -0.26 * Math.tanh((speedKmh - vCrit) / 10);
}
export function swingDeflectionCm(speedKmh, ageFactor = 0.5, pitchM = 20.12) {
  const v = Math.max(15, speedKmh / 3.6);
  const t = pitchM / v;
  const area = Math.PI * Math.pow(0.036, 2);
  const fSide = sideForceCoeff(speedKmh, ageFactor) * 0.5 * 1.225 * area * v * v;
  return 0.5 * (fSide / 0.16) * t * t * 100;
}
