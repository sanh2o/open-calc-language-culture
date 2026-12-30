export function compute({ lux = 300, kelvin = 4000 } = {}) {
  const lx = Math.max(10, Number(lux) || 300);
  const k = Math.max(1800, Math.min(7500, Number(kelvin) || 4000));
  // Smooth log-linear fit to Kruithof comfort centerline
  const idealK = Math.max(2000, Math.min(6500, 2350 + 1000 * Math.log10(lx / 45)));
  const halfBand = 650;
  const errK = k - idealK;
  const absErrK = Math.abs(errK);
  const inZone = absErrK <= halfBand ? 1 : 0;
  return { idealK, errK: errK === 0 ? 0 : errK, absErrK, inZone };
}
