export function glideDistM(dropM, ldRatio) {
  return Math.max(0, dropM) * Math.max(0, ldRatio);
}
export function glideAngleDeg(ldRatio) {
  return Math.atan(1 / Math.max(0.05, ldRatio)) * 180 / Math.PI;
}
