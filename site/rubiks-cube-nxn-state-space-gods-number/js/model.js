function log10Fact(k) {
  let s = 0;
  for (let i = 2; i <= k; i++) s += Math.log10(i);
  return s;
}
const L24 = log10Fact(24);
const L4 = log10Fact(4);
const CENTER_ORBIT = L24 - 6 * L4; // 24! / (4!)^6

export function compute({ nSize }) {
  const n = Math.max(2, Math.min(11, Math.round(Number(nSize))));
  let log10States, wingOrbits, centerOrbits;
  if (n % 2 === 1) {
    // Fixed face centers: 3x3 core = 8!*3^7 * 12!*2^11 / 2
    const core = log10Fact(8) + 7 * Math.log10(3) + log10Fact(12) + 11 * Math.log10(2) - Math.log10(2);
    wingOrbits = (n - 3) / 2;
    centerOrbits = ((n - 2) * (n - 2) - 1) / 4;
    log10States = core + wingOrbits * L24 + centerOrbits * CENTER_ORBIT;
  } else {
    // Even cube has no fixed centers -> divide corners by 24 rotational symmetries
    const core = log10Fact(8) + 7 * Math.log10(3) - Math.log10(24);
    wingOrbits = (n - 2) / 2;
    centerOrbits = ((n - 2) * (n - 2)) / 4;
    log10States = core + wingOrbits * L24 + centerOrbits * CENTER_ORBIT;
  }
  const entropyBits = log10States / Math.log10(2);
  // Effective branching factor in half-turn metric: ~13.348 for 3x3, scales with slice moves ~(3*n - 3)*3*0.75
  const movesFirst = n === 2 ? 9 : 3 * (3 * (n - 1));
  const effBranch = n === 2 ? 6.0 : (n === 3 ? 13.348 : movesFirst * 0.72);
  const godsLowerBound = Math.ceil(log10States / Math.log10(effBranch));
  const visibleStickers = 6 * n * n;
  return { log10States, entropyBits, godsLowerBound, centerOrbits, visibleStickers };
}
