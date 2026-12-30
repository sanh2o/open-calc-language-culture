export function compute({ tokensN, heapsK, heapsBeta }) {
  const N = Math.max(100, Number(tokensN));
  const K = Math.max(2, Number(heapsK));
  const beta = Math.max(0.35, Math.min(0.85, Number(heapsBeta)));
  const vocabV = Math.min(N, K * Math.pow(N, beta));
  const rawTtr = vocabV / N;
  const herdanC = Math.log(vocabV) / Math.log(N);
  const guiraudR = vocabV / Math.sqrt(N);
  return { vocabV, rawTtr, herdanC, guiraudR };
}
