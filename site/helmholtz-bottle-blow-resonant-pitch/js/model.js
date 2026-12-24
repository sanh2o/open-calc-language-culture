export function helmholtzHz(volMl, neckRadiusCm = 1.1, neckLenCm = 5.0, c = 343) {
  const V = Math.max(10, volMl) * 1e-6;
  const r = Math.max(0.2, neckRadiusCm) * 0.01;
  const L = Math.max(0.5, neckLenCm) * 0.01;
  const A = Math.PI * r * r;
  const Leff = L + 1.5 * r;
  return (c / (2 * Math.PI)) * Math.sqrt(A / (V * Leff));
}
