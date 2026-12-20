export function penaltyEV({ centreShare = 17, keepStay = 6 } = {}) {
  const stay = keepStay / 100;
  const dive = (1 - stay) / 2;
  const evCentre = stay * 0.42 + (1 - stay) * 0.94;
  const evSide = dive * 0.62 + (1 - dive) * 0.91;
  const c = centreShare / 100;
  const blended = c * evCentre + (1 - c) * evSide;
  return { evCentrePct: evCentre * 100, evSidePct: evSide * 100, edgePp: (evCentre - evSide) * 100, blendedPct: blended * 100 };
}
