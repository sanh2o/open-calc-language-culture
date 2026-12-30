export function compute({ criRa, r9Red }) {
  const ra = Math.max(50, Math.min(100, Number(criRa)));
  const r9 = Math.max(-50, Math.min(100, Number(r9Red)));
  const true9Avg = (8 * ra + r9) / 9;
  const redGap = ra - r9;
  // Color error relative to ideal 100
  const skinFidelityPct = Math.max(0, 0.4 * ra + 0.6 * r9);
  return { true9Avg, redGap, skinFidelityPct, hiddenDrop: ra - true9Avg };
}
