export function sabineRT60(volM3, absSabins) {
  return 0.161 * Math.max(1, volM3) / Math.max(0.5, absSabins);
}
export function neededSabins(volM3, targetRt60) {
  return 0.161 * Math.max(1, volM3) / Math.max(0.05, targetRt60);
}
