function ra(f) {
  const f2 = f * f;
  return (12194 * 12194 * f2 * f2) / (
    (f2 + 20.6 * 20.6) *
    Math.sqrt((f2 + 107.7 * 107.7) * (f2 + 737.9 * 737.9)) *
    (f2 + 12194 * 12194)
  );
}
function rc(f) {
  const f2 = f * f;
  return (12194 * 12194 * f2) / ((f2 + 20.6 * 20.6) * (f2 + 12194 * 12194));
}
const A1K = 20 * Math.log10(ra(1000));
const C1K = 20 * Math.log10(rc(1000));

export function compute({ freqHz, rawSplDb }) {
  const f = Math.max(20, Math.min(16000, Number(freqHz)));
  const spl = Number(rawSplDb);
  const aWeightDb = 20 * Math.log10(ra(f)) - A1K;
  const cWeightDb = 20 * Math.log10(rc(f)) - C1K;
  const readingDba = spl + aWeightDb;
  const readingDbc = spl + cWeightDb;
  const blindspotDb = readingDbc - readingDba;
  const hiddenPowerX = Math.pow(10, Math.max(0, blindspotDb) / 10);
  return { aWeightDb, cWeightDb, readingDba, readingDbc, blindspotDb, hiddenPowerX };
}
