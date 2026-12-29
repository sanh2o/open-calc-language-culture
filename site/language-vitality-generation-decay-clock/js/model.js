export function compute({ speakers0, transmitPct, fertilityRatio }) {
  const s0 = Math.max(100, Number(speakers0));
  const r = Math.max(0.05, Math.min(1.5, (Number(transmitPct) / 100) * Number(fertilityRatio)));
  const speakers100yr = s0 * Math.pow(r, 4); // 4 generations = 100 years
  const loss100yr = Math.max(0, 1 - speakers100yr / s0);
  const halfLifeYrs = r < 0.999 ? (25 * Math.log(0.5)) / Math.log(r) : 9999;
  const yearsTo100 = r < 0.999 ? Math.max(0, (25 * Math.log(100 / s0)) / Math.log(r)) : 9999;
  return { r, speakers100yr, loss100yr, halfLifeYrs, yearsTo100 };
}
