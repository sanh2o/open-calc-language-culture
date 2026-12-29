export function compute({ distCm, widthCm, acuityArcmin }) {
  const dCm = Math.max(10, Number(distCm));
  const wCm = Math.max(5, Number(widthCm));
  const arc = Math.max(0.5, Math.min(2.0, Number(acuityArcmin)));
  const rad = (arc / 60) * (Math.PI / 180);
  const minPixelMm = dCm * 10 * 2 * Math.tan(rad / 2);
  const retinaPpi = 25.4 / minPixelMm;
  const reqHorizPx = (wCm * 10) / minPixelMm;
  return { minPixelMm, retinaPpi, reqHorizPx };
}
