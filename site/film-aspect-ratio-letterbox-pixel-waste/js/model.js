export function activeAreaFrac(screenAr, contentAr) {
  const ratio = contentAr / screenAr;
  return ratio >= 1 ? 1 / ratio : ratio;
}
export function blackBarPct(screenAr, contentAr) {
  return 1 - activeAreaFrac(screenAr, contentAr);
}
export function cropLossPct(screenAr, contentAr) {
  // Zoom-to-fill discards the exact same fraction!
  return blackBarPct(screenAr, contentAr);
}
