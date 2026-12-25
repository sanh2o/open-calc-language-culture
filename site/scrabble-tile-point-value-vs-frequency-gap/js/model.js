export function surprisalBits(freq) {
  const f = Math.max(1e-6, freq);
  return f >= 1 ? 0 : -Math.log2(f);
}
export function expectedTileEv(pts, freq) {
  return pts * freq;
}
export function bagShare(cnt, total = 100) {
  return cnt / total;
}
