export function oversDecimal(whole, balls = 0) {
  return whole + balls / 6;
}
export function netRunRate(runsFor, oversFor, runsAgainst, oversAgainst) {
  return runsFor / Math.max(1/6, oversFor) - runsAgainst / Math.max(1/6, oversAgainst);
}
export function matchRunRate(runs, overs) {
  return runs / Math.max(1/6, overs);
}
