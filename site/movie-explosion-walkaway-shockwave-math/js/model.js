export function overpressureKpa(distM, tntKg = 50) {
  const z = Math.max(0.2, distM) / Math.pow(Math.max(0.1, tntKg), 1 / 3);
  const num = 808 * (1 + Math.pow(z / 4.5, 2));
  const den = Math.sqrt(
    (1 + Math.pow(z / 0.048, 2)) *
    (1 + Math.pow(z / 0.32, 2)) *
    (1 + Math.pow(z / 1.35, 2))
  );
  return (num / den) * 101.325;
}
export function injuryZone(kpa) {
  if (kpa >= 100) return 'Severe lung injury';
  if (kpa >= 35) return 'Eardrum rupture';
  if (kpa >= 10) return 'Knockdown / injuries';
  if (kpa >= 3.5) return 'Windows shatter';
  return 'Loud boom (safe)';
}
