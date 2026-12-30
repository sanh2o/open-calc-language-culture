export function compute({ stageMtfPct = 90, stages = 5 } = {}) {
  const m = Math.max(0.2, Math.min(0.99, (Number(stageMtfPct) || 90) / 100));
  const n = Math.max(1, Math.min(20, Math.round(Number(stages) || 5)));
  const sysMtfPct = Math.pow(m, n) * 100;
  const lostPct = 100 - sysMtfPct;
  const maxMin = 100 * (1 + m) / (1 - m); // ratio max/min brightness at output? use sys MTF!
  const sm = sysMtfPct / 100;
  const crRatio = (1 + sm) / Math.max(0.01, 1 - sm);
  return { sysMtfPct, lostPct, crRatio, perStageLossPct: (1 - m) * 100 };
}
