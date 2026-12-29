export function compute({ baseChroma, dL, dC, dH }) {
  const c1 = Math.max(0, Number(baseChroma));
  const dl = Number(dL);
  const dc = Number(dC);
  const dh = Number(dH);
  const deltaE76 = Math.sqrt(dl * dl + dc * dc + dh * dh);
  const sC = 1 + 0.045 * c1; // CIE94 graphic-arts chroma weight
  const sH = 1 + 0.015 * c1; // CIE94 graphic-arts hue weight
  const deltaE94 = Math.sqrt(dl * dl + (dc / sC) * (dc / sC) + (dh / sH) * (dh / sH));
  const jndMultiples = deltaE94 / 2.3; // Mahy et al. 1994 JND ~ 2.3
  const maskFactor = deltaE94 > 1e-9 ? deltaE76 / deltaE94 : 1.0;
  return { deltaE76, deltaE94, jndMultiples, sC, maskFactor };
}
