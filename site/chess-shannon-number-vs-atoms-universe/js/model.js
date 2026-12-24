export function log10Tree(branching, plies) {
  return Math.max(1, plies) * Math.log10(Math.max(1.1, branching));
}
export function log10OverAtoms(branching, plies) {
  return log10Tree(branching, plies) - 80;
}
