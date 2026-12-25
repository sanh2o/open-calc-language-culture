export function hIndex(cites) {
  const s = [...cites].sort((a, b) => b - a);
  let h = 0;
  for (let i = 0; i < s.length; i++) if (s[i] >= i + 1) h = i + 1;
  return h;
}
export function gIndex(cites) {
  const s = [...cites].sort((a, b) => b - a);
  let g = 0, sum = 0;
  for (let i = 0; i < s.length; i++) { sum += s[i]; if (sum >= (i + 1) * (i + 1)) g = i + 1; }
  return g;
}
export function i10Index(cites) {
  return cites.filter((c) => c >= 10).length;
}
