export function coverageArea(radiusKm) {
  return Math.PI * radiusKm * radiusKm;
}
export function replacementRatio(amRadiusKm, fmRadiusKm = 42, { overlapFactor = 1.25 } = {}) {
  const amKm2 = coverageArea(amRadiusKm);
  const fmKm2 = coverageArea(fmRadiusKm);
  const fmTowersNeeded = Math.ceil((amKm2 / fmKm2) * overlapFactor);
  return { amKm2, fmKm2, areaRatio: amKm2 / fmKm2, fmTowersNeeded };
}
export function summarizeTiers(tiers, opts = {}) {
  return tiers.map((t) => ({ ...t, ...replacementRatio(t.radius_km, opts.fmRadiusKm ?? 42, opts) }));
}
