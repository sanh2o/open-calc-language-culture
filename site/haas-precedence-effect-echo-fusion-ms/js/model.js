export function compute({ pathDiffM, tempC }) {
  const d = Math.max(0.05, Number(pathDiffM));
  const tC = Math.max(-20, Math.min(50, Number(tempC)));
  const speedSoundMs = 331.3 + 0.606 * tC;
  const delayMs = (d / speedSoundMs) * 1000;
  const firstNotchHz = 500 / delayMs; // f1 = 1 / (2 * tau)
  // Smooth unimodal empirical Haas precedence loudness-compensation curve (peaking ~10 dB around 15-20 ms, fading past 40-50 ms)
  const rise = 1 / (1 + Math.exp(-(delayMs - 4.5) / 1.8));
  const fall = 1 / (1 + Math.exp((delayMs - 38.0) / 5.5));
  const haasBoostDb = 10.2 * rise * fall;
  const echoRatio = delayMs / 50.0; // >= 1.0 = discrete slapback echo zone
  return { speedSoundMs, delayMs, firstNotchHz, haasBoostDb, echoRatio };
}
