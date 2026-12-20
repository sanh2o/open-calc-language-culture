// Pure ES module model for subtitle-reading-speed (aggregate CPS histograms only).

export function exceedanceFromHist(hist, binEdges, thresholdCps) {
  const total = hist.reduce((a, b) => a + b, 0);
  if (total === 0) return 0;
  let over = 0;
  for (let i = 0; i < hist.length; i++) {
    const lo = binEdges[i];
    const hi = i + 1 < binEdges.length ? binEdges[i + 1] : lo + 4;
    if (lo >= thresholdCps) {
      over += hist[i];
    } else if (hi > thresholdCps) {
      const frac = (hi - thresholdCps) / (hi - lo);
      over += hist[i] * frac;
    }
  }
  return over / total;
}

export function minutesTooFast(exceedShare, activeSubMinutes = 110) {
  return exceedShare * activeSubMinutes;
}

export function rankByMedianCps(languages) {
  return [...languages].sort((a, b) => b.cps_p50 - a.cps_p50);
}

export function adjustedCps(rawCps, scriptFactor = 1.0) {
  return rawCps * scriptFactor;
}
