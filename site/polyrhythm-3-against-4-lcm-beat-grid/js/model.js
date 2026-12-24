export function gcd(a, b) {
  let x = Math.abs(Math.round(a)), y = Math.abs(Math.round(b));
  while (y) { [x, y] = [y, x % y]; }
  return Math.max(1, x);
}
export function lcm(a, b) {
  return (Math.abs(Math.round(a)) * Math.abs(Math.round(b))) / gcd(a, b);
}
export function uniqueHits(a, b) {
  return Math.round(a) + Math.round(b) - gcd(a, b);
}
export function hitDensity(a, b) {
  return uniqueHits(a, b) / lcm(a, b);
}
