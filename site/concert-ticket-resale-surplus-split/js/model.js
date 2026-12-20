export function surplusSplit({ seats = 50000, face = 180, primaryFeePct = 20, resaleClearing = 540, resaleFeePct = 25 } = {}) {
  const buyerAllIn = resaleClearing;
  const primaryFees = face * (primaryFeePct / 100);
  const resaleFees = Math.max(0, resaleClearing - face) * (resaleFeePct / 100);
  const scalperNet = Math.max(0, resaleClearing - face - primaryFees - resaleFees);
  const totalM = (buyerAllIn * seats) / 1e6;
  const artistSharePct = (face / buyerAllIn) * 100;
  const gapCapturedPct = 100 - artistSharePct;
  return { artist: face, primaryFees, resaleFees, scalperNet, totalM, artistSharePct, gapCapturedPct };
}
