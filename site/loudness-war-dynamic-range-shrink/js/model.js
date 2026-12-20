export function streamLoudness(lufs, drDb, { targetLufs = -14.0 } = {}) {
  const penaltyDb = Math.max(0, lufs - targetLufs);
  const boostDb = Math.max(0, targetLufs - lufs);
  const playedLufs = lufs > targetLufs ? targetLufs : lufs;
  const ampRatio = Math.pow(10, drDb / 20);
  return { lufs, drDb, targetLufs, penaltyDb, boostDb, playedLufs, ampRatio };
}
