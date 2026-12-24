export function shepardWeight(octOffset, sigma = 1.0) {
  const s = Math.max(0.25, sigma);
  return Math.exp(-0.5 * (octOffset / s) * (octOffset / s));
}
export function shepardPartials(stepSemi = 0, sigma = 1.0, centerHz = 440) {
  const frac = ((stepSemi % 12) + 12) % 12 / 12;
  const out = [];
  for (let k = -3; k <= 3; k++) {
    const off = k + frac;
    out.push({ oct: off, hz: centerHz * Math.pow(2, off), w: shepardWeight(off, sigma) });
  }
  return out;
}
