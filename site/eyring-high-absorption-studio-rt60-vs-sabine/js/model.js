export function compute({ volM3 = 100, surfM2 = 140, alphaPct = 80 } = {}) {
  const V = Math.max(5, Number.isFinite(Number(volM3)) ? Number(volM3) : 100);
  const S = Math.max(10, Number.isFinite(Number(surfM2)) ? Number(surfM2) : 140);
  const a = Math.max(0.02, Math.min(0.99, (Number.isFinite(Number(alphaPct)) ? Number(alphaPct) : 80) / 100));
  const sabineSec = (0.161 * V) / (S * a);
  const eyringSec = (0.161 * V) / (-S * Math.log(1 - a));
  const overEstPct = ((sabineSec - eyringSec) / eyringSec) * 100;
  return { sabineSec, eyringSec, overEstPct, ratio: sabineSec / eyringSec };
}
