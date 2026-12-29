export function compute({ pitchUm, readNoiseE, iso }) {
  const p = Math.max(0.4, Number(pitchUm));
  const rn = Math.max(0.5, Number(readNoiseE));
  const isoVal = Math.max(100, Number(iso));
  // Modern BSI CMOS areal full-well density ~ 4,000 e- / um^2
  const baseFwcE = 4000 * p * p;
  const isoGain = isoVal / 100;
  const effFwcE = baseFwcE / isoGain; // highlight saturation ceiling drops with analog ISO gain
  const drStops = Math.max(0, Math.log2(effFwcE / rn));
  const peakSnrDb = 10 * Math.log10(Math.max(1, effFwcE)); // 20*log10(sqrt(N)) = 10*log10(N)
  const drDb = 20 * Math.log10(Math.max(1, effFwcE / rn));
  return { baseFwcE, effFwcE, drStops, peakSnrDb, drDb };
}
