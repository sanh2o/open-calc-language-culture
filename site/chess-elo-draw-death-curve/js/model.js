export function drawRate(elo, { classicBonus = 0 } = {}) {
  const x = (elo + classicBonus - 2550) / 420;
  const pct = 5 + 88 / (1 + Math.exp(-x));
  const winPct = (100 - pct) / 2;
  return { elo, drawPct: pct, winPct, lossPct: winPct };
}
