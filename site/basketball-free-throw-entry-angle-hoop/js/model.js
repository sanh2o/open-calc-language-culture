export function effHoopCm(angleDeg) {
  return 45.72 * Math.sin(Math.max(0, Math.min(90, angleDeg)) * Math.PI / 180);
}
export function hoopMarginCm(angleDeg, ballCm = 24.26) {
  return effHoopCm(angleDeg) - ballCm;
}
