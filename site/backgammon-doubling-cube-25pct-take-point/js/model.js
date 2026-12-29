export function compute({ winPct, gammonPct, liveCube }) {
  const p = Math.max(0, Math.min(100, Number(winPct))) / 100;
  const gLoss = Math.max(0, Math.min(60, Number(gammonPct))) / 100; // share of losses that are 2x gammons
  const isLive = Number(liveCube) >= 0.5;
  // At 2x cube: win => +2, normal loss => -2, gammon loss => -4
  const avgLossStake = 2 * (1 + gLoss);
  const deadTakeEv = p * 2 - (1 - p) * avgLossStake;
  // Owning a live re-double cube adds ~0.16 equity near the take point (Janowski x ≈ 0.65)
  const liveBonus = isLive ? 0.16 * (1 - Math.abs(2 * p - 0.5)) : 0;
  const takeEv = deadTakeEv + liveBonus;
  const dropEv = -1.0;
  const takeEdge = takeEv - dropEv;
  const deadTakePoint = (avgLossStake - 1) / (2 + avgLossStake);
  return { takeEv, takeEdge, deadTakePoint, shouldTake: takeEdge >= 0 ? 1 : 0 };
}
