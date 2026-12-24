export function depthPenaltySec(depthM, baseSec = 47.0, coeff = 0.045) {
  const gap = Math.max(0, 3.0 - Math.max(1.0, depthM)) / 3.0;
  return baseSec * coeff * Math.pow(gap, 1.8);
}
export function totalTimeSec(depthM, baseSec = 47.0, coeff = 0.045) {
  return baseSec + depthPenaltySec(depthM, baseSec, coeff);
}
