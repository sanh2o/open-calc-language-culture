export function sabineRt60(volumeM3, totalAbsorptionMetric) {
  return (0.161 * Math.max(0, volumeM3)) / Math.max(1e-6, totalAbsorptionMetric);
}
export function neededSabins(volumeM3, targetRt60) {
  return (0.161 * Math.max(0, volumeM3)) / Math.max(0.05, targetRt60);
}
