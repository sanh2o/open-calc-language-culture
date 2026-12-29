export function compute({ massKgM2, freqHz }) {
  const m = Math.max(1, Number(massKgM2));
  const f = Math.max(20, Number(freqHz));
  const tlNormDb = Math.max(0, 20 * Math.log10((Math.PI * f * m) / 415));
  const tlFieldDb = Math.max(0, 20 * Math.log10(m * f) - 47.4);
  const energyLeakFrac = Math.pow(10, -tlFieldDb / 10);
  const loudnessRemain = Math.pow(2, -tlFieldDb / 10); // ~halves every 10 dB
  return { tlNormDb, tlFieldDb, energyLeakFrac, loudnessRemain };
}
