export function penaltyMs(kmh, distM = 11.0) {
  return (distM / (Math.max(30, kmh) / 3.6)) * 1000;
}
export function keeperDeficitMs(kmh, keeperTotalMs = 700) {
  return keeperTotalMs - penaltyMs(kmh);
}
