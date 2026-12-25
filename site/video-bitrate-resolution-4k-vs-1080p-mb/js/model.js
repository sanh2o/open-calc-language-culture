export function rawGbps(w, h, fps, bpp = 24) {
  return (w * h * fps * bpp) / 1e9;
}
export function gbPerHour(mbps) {
  return (mbps * 3600) / 8000;
}
export function compressedBpp(mbps, w, h, fps) {
  return (mbps * 1e6) / (w * h * fps);
}
export function compressionRatio(mbps, w, h, fps, rawBpp = 24) {
  return rawBpp / compressedBpp(mbps, w, h, fps);
}
