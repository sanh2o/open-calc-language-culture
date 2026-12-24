export function soundSpeed(gamma, molarKg, tempC = 20) {
  const R = 8.314462618;
  const T = tempC + 273.15;
  return Math.sqrt((gamma * R * T) / Math.max(0.001, molarKg));
}
export function formantRatio(gamma, molarKg, tempC = 20) {
  return soundSpeed(gamma, molarKg, tempC) / soundSpeed(1.4, 0.02897, tempC);
}
