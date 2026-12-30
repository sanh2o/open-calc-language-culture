export function compute({ cognatePct = 60, retPerKyr = 0.81 } = {}) {
  const c = Math.max(0.02, Math.min(0.99, (Number(cognatePct) || 60) / 100));
  const r = Math.max(0.65, Math.min(0.95, Number(retPerKyr) || 0.81));
  const splitKyr = Math.log(c) / (2 * Math.log(r));
  const splitYears = splitKyr * 1000;
  const halfLifeKyr = Math.log(0.5) / (2 * Math.log(r));
  return { splitYears, splitKyr, halfLifeKyr, lostPct: (1 - c) * 100 };
}
