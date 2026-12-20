export function admissionOdds({ seats = 1600, applicants = 10000, appsEach = 5, yieldPct = 70 } = {}) {
  const totalApps = applicants * appsEach;
  const offersNeeded = seats / (yieldPct / 100);
  const postedRatePct = Math.min(100, (offersNeeded / totalApps) * 100);
  const realCohortOddsPct = Math.min(100, (seats / applicants) * 100);
  return { totalApps, offersNeeded, postedRatePct, realCohortOddsPct, opticalRatio: realCohortOddsPct / postedRatePct };
}
