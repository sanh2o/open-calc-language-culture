export function pFlat(dc) {
  return (21 - Math.max(1, Math.min(20, dc))) / 20;
}
export function pAdv(dc) {
  const d = Math.max(1, Math.min(20, dc));
  return 1 - Math.pow((d - 1) / 20, 2);
}
export function pDis(dc) {
  const f = pFlat(dc);
  return f * f;
}
export function eqBonus(dc) {
  return 20 * (pAdv(dc) - pFlat(dc));
}
