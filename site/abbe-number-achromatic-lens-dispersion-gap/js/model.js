export function compute({ vCrown = 64.2, vFlint = 25.8, focalMm = 100 } = {}) {
  const v1 = Math.max(30, Number(vCrown) || 64.2);
  const v2 = Math.max(15, Math.min(v1 - 5, Number(vFlint) || 25.8));
  const f = Math.max(10, Number(focalMm) || 100);
  // Exact thin-lens achromatic doublet: phi1 + phi2 = phi, phi1/v1 + phi2/v2 = 0
  const phiTot = 1000 / f; // diopters
  const phi1 = phiTot * (v1 / (v1 - v2)); // strong converging crown
  const phi2 = -phiTot * (v2 / (v1 - v2)); // weaker diverging flint
  const fCrownMm = 1000 / phi1;
  const fFlintMm = 1000 / phi2;
  const overPowerMult = phi1 / phiTot;
  return { fCrownMm, fFlintMm, overPowerMult, singleBlurMm: f / v1 };
}
