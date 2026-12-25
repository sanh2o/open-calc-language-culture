export function charsPerLine(widthPx, fontPx, avgCharEm = 0.52) {
  return widthPx / Math.max(1, fontPx * avgCharEm);
}
export function idealWidthPx(targetChars, fontPx, avgCharEm = 0.52) {
  return targetChars * fontPx * avgCharEm;
}
export function sweepAngleDeg(widthCm, viewDistCm = 60) {
  return (2 * Math.atan(widthCm / (2 * Math.max(10, viewDistCm))) * 180) / Math.PI;
}
