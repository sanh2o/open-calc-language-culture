function chanLin(c255) {
  const s = c255 / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}
export function relLuminance(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return 0.2126 * chanLin(r) + 0.7152 * chanLin(g) + 0.0722 * chanLin(b);
}
export function contrastRatio(hexA, hexB) {
  const l1 = relLuminance(hexA), l2 = relLuminance(hexB);
  const hi = Math.max(l1, l2), lo = Math.min(l1, l2);
  return (hi + 0.05) / (lo + 0.05);
}
export function wcagGrade(cr) {
  if (cr >= 7) return 'AAA Pass (7:1+)';
  if (cr >= 4.5) return 'AA Pass (4.5:1+)';
  if (cr >= 3.0) return 'AA Large only (3:1+)';
  return 'FAIL (< 3:1)';
}
