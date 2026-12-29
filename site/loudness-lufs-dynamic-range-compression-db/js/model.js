export function compute({ trackLufs, peakDbtp, targetLufs }) {
  const L = Number(trackLufs);
  const pk = Number(peakDbtp);
  const tgt = Number(targetLufs);
  const crestDb = pk - L; // dynamic range / peak-to-integrated ratio
  // Streaming turns down loud tracks; quiet tracks raised only until peak hits -1 dBTP
  const rawGain = tgt - L;
  const maxSafeBoost = -1.0 - pk;
  const appliedGainDb = rawGain <= 0 ? rawGain : Math.min(rawGain, Math.max(0, maxSafeBoost));
  const playbackPeakDbtp = pk + appliedGainDb;
  const playbackLufs = L + appliedGainDb;
  return { crestDb, appliedGainDb, playbackPeakDbtp, playbackLufs };
}
