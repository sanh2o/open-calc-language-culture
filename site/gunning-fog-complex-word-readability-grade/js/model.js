export function compute({ avgWords = 18, complexPct = 12 } = {}) {
  const w = Math.max(4, Number.isFinite(Number(avgWords)) ? Number(avgWords) : 18);
  const cp = Math.max(0, Math.min(60, Number.isFinite(Number(complexPct)) ? Number(complexPct) : 12));
  const fogGrade = 0.4 * (w + cp);
  const sentContrib = 0.4 * w;
  const jargonContrib = 0.4 * cp;
  return { fogGrade, sentContrib, jargonContrib };
}
