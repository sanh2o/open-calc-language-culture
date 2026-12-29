export function compute({ wordLen, dictSize, effPct }) {
  const L = Math.max(3, Math.min(8, Math.round(Number(wordLen))));
  const N = Math.max(10, Number(dictSize));
  const eff = Math.max(0.2, Math.min(1.0, Number(effPct) / 100));
  const maxPatterns = Math.pow(3, L);
  const maxBits = L * Math.log2(3);
  const effBits = maxBits * eff;
  const totalBits = Math.log2(N);
  const remainAfter1 = Math.max(1, N / Math.pow(2, effBits));
  const elimPct1 = 1 - remainAfter1 / N;
  const infoTurns = totalBits / effBits;
  return { maxPatterns, maxBits, effBits, totalBits, remainAfter1, elimPct1, infoTurns };
}
