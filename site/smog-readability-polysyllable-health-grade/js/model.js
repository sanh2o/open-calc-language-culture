export function compute({ polyCount = 36, sentCount = 30 } = {}) {
  const p = Math.max(0, Number.isFinite(Number(polyCount)) ? Number(polyCount) : 36);
  const s = Math.max(5, Number.isFinite(Number(sentCount)) ? Number(sentCount) : 30);
  const per30 = p * (30 / s);
  const smogGrade = 1.043 * Math.sqrt(per30) + 3.1291;
  return { smogGrade, per30, readerAge: smogGrade + 5 };
}
