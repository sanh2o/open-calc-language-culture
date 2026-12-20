export function vaultMetrics(m, { rotationPctYr = 2 } = {}) {
  const totalObjs = m.total_m * 1e6;
  const dispObjs = m.display_k * 1000;
  const dispPct = (dispObjs / totalObjs) * 100;
  const vaultPct = 100 - dispPct;
  const yearsToRotate = rotationPctYr > 0 ? (vaultPct / dispPct) / (rotationPctYr / 100) : Infinity;
  return { ...m, dispPct, vaultPct, yearsToRotate };
}
