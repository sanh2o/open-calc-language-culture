export function ancResidual(deg) {
  const rad = (deg * Math.PI) / 180;
  return 2 * Math.abs(Math.sin(rad / 2));
}
export function ancDb(deg) {
  const r = ancResidual(deg);
  return r < 1e-9 ? -60 : 20 * Math.log10(r);
}
export function delayToPhaseDeg(freqHz, delayUs) {
  return 360 * freqHz * (delayUs / 1e6);
}
