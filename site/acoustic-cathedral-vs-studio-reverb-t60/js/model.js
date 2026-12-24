export function sabineT60(volM3, surfM2, alphaAvg) {
  const A = Math.max(0.5, surfM2) * Math.max(0.01, Math.min(0.99, alphaAvg));
  return (0.161 * Math.max(1, volM3)) / A;
}
export function roomType(t60) {
  if (t60 < 0.35) return 'Dead / Studio';
  if (t60 < 0.9) return 'Clear Speech';
  if (t60 < 2.5) return 'Concert Music';
  return 'Cathedral Wash';
}
