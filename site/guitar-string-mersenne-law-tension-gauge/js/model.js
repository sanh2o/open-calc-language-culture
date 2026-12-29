export function compute({ gaugeMil, scaleIn, freqHz }) {
  const d = Math.max(0.005, Number(gaugeMil) * 0.001) * 0.0254; // m
  const L = Math.max(0.2, Number(scaleIn) * 0.0254); // m
  const f = Math.max(50, Number(freqHz));
  const rho = 7850; // high-carbon music wire steel kg/m^3
  const area = Math.PI * (d / 2) * (d / 2);
  const mu = rho * area;
  const tensionN = 4 * L * L * f * f * mu;
  const tensionLbf = tensionN / 4.4482216;
  const stressMpa = (tensionN / area) / 1e6; // exact 4 * rho * L^2 * f^2 (independent of d!)
  const breakPct = stressMpa / 2200; // ~2,200 MPa music wire ultimate tensile strength
  return { tensionN, tensionLbf, stressMpa, breakPct };
}
