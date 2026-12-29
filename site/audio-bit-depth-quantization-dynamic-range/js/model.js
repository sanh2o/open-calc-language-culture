export function compute({ bitDepth, sampleRateKhz }) {
  const N = Math.max(4, Math.min(32, Math.round(Number(bitDepth))));
  const fs = Math.max(8, Number(sampleRateKhz));
  const sqnrDb = 20 * Math.log10(Math.pow(2, N) * Math.sqrt(1.5)); // exact 6.0206*N + 1.7609
  const levels = Math.pow(2, N);
  const bitrateKbps = fs * N * 2; // uncompressed stereo PCM
  const mbPerMin = (bitrateKbps * 1000 * 60) / (8 * 1e6);
  return { sqnrDb, levels, bitrateKbps, mbPerMin };
}
