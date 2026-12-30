export function compute({ partsX = 3, bExp = 0.28 } = {}) {
  const x = Math.max(1, Math.min(20, Number(partsX) || 3));
  const b = Math.max(0.05, Math.min(0.65, Number(bExp) || 0.28));
  const a = 3.2, c = 0.01;
  const partLen = a * Math.pow(x, -b) * Math.exp(-c * x);
  const totalLen = x * partLen;
  const base1 = a * Math.exp(-c);
  const shrinkPct = Math.max(0, (1 - partLen / base1) * 100);
  return { partLen, totalLen, shrinkPct, base1 };
}
