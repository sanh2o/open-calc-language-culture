export function turnProb(outs) {
  return Math.max(0, Math.min(46, outs)) / 46;
}
export function flopToRiverProb(outs) {
  const o = Math.max(0, Math.min(46, outs));
  return 1 - ((47 - o) / 47) * ((46 - o) / 46);
}
export function rule4ErrPct(outs) {
  return outs * 4 - flopToRiverProb(outs) * 100;
}
