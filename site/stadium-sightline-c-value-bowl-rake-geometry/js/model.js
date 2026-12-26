export function sightlineCMm(distM, eyeHeightAboveFieldM, riserM, treadM = 0.80) {
  // C = D*(N+R)/(D+T) - R, returned in mm
  const cM = (distM * (eyeHeightAboveFieldM + riserM)) / Math.max(0.1, distM + treadM) - riserM;
  return cM * 1000;
}
export function requiredRiserM(distM, eyeHeightAboveFieldM, targetCMm = 90, treadM = 0.80) {
  // Solve C = (D*(N+R) - R*(D+T)) / (D+T) = (D*N - R*T) / (D+T) -> wait check algebra carefully!
  // Let's use exact algebra for viewer in row behind: C = (D_front*(N+R)/(D_front+T)) - N!
  // Standard Green Guide formula: C = D*(N + R) / (D + T) - N
  const c = targetCMm / 1000;
  return ((c + eyeHeightAboveFieldM) * (distM + treadM)) / Math.max(0.1, distM) - eyeHeightAboveFieldM;
}
export function greenGuideCMm(distM, eyeHeightAboveFieldM, riserM, treadM = 0.80) {
  return ((distM * (eyeHeightAboveFieldM + riserM)) / Math.max(0.1, distM + treadM) - eyeHeightAboveFieldM) * 1000;
}
