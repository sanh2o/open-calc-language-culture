const ISO_TBL = [
  [31.5, 0.563, -29.4, 59.5],
  [50,   0.417, -16.4, 44.0],
  [63,   0.376, -12.1, 37.5],
  [125,  0.300,  -4.2, 22.1],
  [250,  0.267,  -0.7, 11.4],
  [500,  0.252,   0.0,  4.4],
  [1000, 0.250,   0.0,  2.4],
  [3150, 0.259,   6.0, -4.0],
  [8000, 0.284,  -6.6, 12.6],
];
function interpIso(freqHz) {
  const f = Math.max(31.5, Math.min(8000, Number(freqHz)));
  for (let i = 0; i < ISO_TBL.length - 1; i++) {
    const a = ISO_TBL[i], b = ISO_TBL[i + 1];
    if (f <= b[0]) {
      const t = (Math.log(f) - Math.log(a[0])) / (Math.log(b[0]) - Math.log(a[0]));
      return [
        a[1] + t * (b[1] - a[1]),
        a[2] + t * (b[2] - a[2]),
        a[3] + t * (b[3] - a[3]),
      ];
    }
  }
  const last = ISO_TBL[ISO_TBL.length - 1];
  return [last[1], last[2], last[3]];
}
function isoSpl(freqHz, phon) {
  const [af, lu, tf] = interpIso(freqHz);
  const ln = Math.max(10, Math.min(100, Number(phon)));
  const afTerm = 4.47e-3 * (Math.pow(10, 0.025 * ln) - 1.15)
    + Math.pow(0.4 * Math.pow(10, (tf + lu) / 10 - 9), af);
  return (10 / af) * Math.log10(afTerm) - lu + 94;
}
export function compute({ freqHz, phon }) {
  const ln = Math.max(10, Math.min(100, Number(phon)));
  const reqSplDb = isoSpl(freqHz, ln);
  const splAt1k = isoSpl(1000, ln);
  const deltaVs1kDb = reqSplDb - splAt1k;
  const studioDelta = isoSpl(freqHz, 80) - isoSpl(1000, 80);
  const bassDropFrom80Db = Math.max(0, deltaVs1kDb - studioDelta);
  const powerMultVs1k = Math.pow(10, deltaVs1kDb / 10);
  return { reqSplDb, deltaVs1kDb, bassDropFrom80Db, powerMultVs1k };
}
