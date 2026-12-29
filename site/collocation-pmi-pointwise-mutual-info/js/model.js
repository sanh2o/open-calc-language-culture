export function compute({ nCorpusM, cX, cY, cXY }) {
  const N = Math.max(1e5, Number(nCorpusM) * 1e6);
  const px = Math.max(1, Number(cX)) / N;
  const py = Math.max(1, Number(cY)) / N;
  const pxy = Math.max(1, Math.min(Number(cX), Number(cY), Number(cXY))) / N;
  const liftRatio = pxy / (px * py);
  const pmiBits = Math.log2(liftRatio);
  const npmi = pmiBits / (-Math.log2(pxy));
  return { liftRatio, pmiBits, npmi };
}
