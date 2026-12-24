export function detunedHz(f1, cents) {
  return f1 * Math.pow(2, cents / 1200);
}
export function beatHz(f1, f2) {
  const v = Math.abs(f1 - f2);
  return v < 1e-12 ? 0 : v;
}
export function beatPeriodS(f1, f2) {
  const b = beatHz(f1, f2);
  return b === 0 ? 0 : 1 / b;
}
