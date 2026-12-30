export function compute({ scanLines = 1080, kell = 0.70 } = {}) {
  const N = Math.max(120, Number.isFinite(Number(scanLines)) ? Number(scanLines) : 1080);
  const k = Math.max(0.4, Math.min(1.0, Number.isFinite(Number(kell)) ? Number(kell) : 0.70));
  const effLines = N * k;
  const lostLines = N - effLines;
  return { effLines, lostLines, lossPct: (1 - k) * 100, linePairs: effLines / 2 };
}
