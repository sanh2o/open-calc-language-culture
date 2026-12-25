export function morseDits(code) {
  let dits = 0;
  for (let i = 0; i < code.length; i++) {
    dits += code[i] === '.' ? 1 : 3;
    if (i < code.length - 1) dits += 1; // intra-character gap
  }
  return dits;
}
export function weightedAvgDits(letters) {
  let num = 0, den = 0;
  for (const l of letters) { num += l.freq * morseDits(l.code); den += l.freq; }
  return den > 0 ? num / den : 0;
}
export function parisWpmToDitMs(wpm) {
  return 1200 / Math.max(1, wpm); // standard PARIS = 50 dits/word
}
