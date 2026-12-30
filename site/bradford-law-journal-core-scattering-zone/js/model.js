export function compute({ coreN = 5, multK = 5 } = {}) {
  const c = Math.max(1, Math.round(Number.isFinite(Number(coreN)) ? Number(coreN) : 5));
  const k = Math.max(2, Math.min(12, Number.isFinite(Number(multK)) ? Number(multK) : 5));
  const zone1 = c;
  const zone2 = c * k;
  const zone3 = c * k * k;
  const totalJournals = zone1 + zone2 + zone3;
  const coreSharePct = (zone1 / totalJournals) * 100;
  return { zone1, zone2, zone3, totalJournals, coreSharePct };
}
