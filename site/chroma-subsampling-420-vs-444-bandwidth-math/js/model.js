export function compute({ widthPx, fps, bitDepth, chromaAB }) {
  const w = Math.max(640, Number(widthPx));
  const h = (w * 9) / 16;
  const f = Math.max(24, Number(fps));
  const b = Math.max(8, Number(bitDepth));
  const ab = Math.max(1, Math.min(8, Number(chromaAB)));
  const samplesPerPx = 1 + ab / 4; // 8 luma + 2*ab chroma over 8 pixels
  const savingsVs444 = 1 - samplesPerPx / 3;
  const rawGbps = (w * h * f * b * samplesPerPx) / 1e9;
  const hdmi21Pct = rawGbps / 48; // 48 Gbps HDMI 2.1 link cap
  return { samplesPerPx, savingsVs444, rawGbps, hdmi21Pct };
}
