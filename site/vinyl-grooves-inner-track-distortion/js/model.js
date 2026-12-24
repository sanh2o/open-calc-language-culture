export function grooveSpeedCms(radiusMm, rpm = 33.333) {
  return 2 * Math.PI * (Math.max(20, radiusMm) / 10) * (rpm / 60);
}
export function wavelengthUm(radiusMm, freqHz = 10000, rpm = 33.333) {
  return (grooveSpeedCms(radiusMm, rpm) * 10000) / Math.max(20, freqHz);
}
