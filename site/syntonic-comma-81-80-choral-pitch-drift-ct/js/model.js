export function compute({ loops = 5, startHz = 261.63 } = {}) {
  const n = Math.max(1, Math.min(20, Math.round(Number.isFinite(Number(loops)) ? Number(loops) : 5)));
  const f0 = Math.max(80, Number.isFinite(Number(startHz)) ? Number(startHz) : 261.63);
  const commaRatio = 81 / 80;
  const commaCents = 1200 * Math.log2(commaRatio); // 21.506 cents exact
  const driftCents = n * commaCents;
  const finalHz = f0 * Math.pow(80 / 81, n);
  const semitonesFlat = driftCents / 100;
  return { driftCents, finalHz, semitonesFlat, hzDrop: f0 - finalHz };
}
