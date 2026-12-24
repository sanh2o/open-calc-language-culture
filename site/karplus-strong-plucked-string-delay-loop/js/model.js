export function ksDelayInt(freq, fs = 44100) {
  return Math.max(1, Math.round(fs / Math.max(20, freq) - 0.5));
}
export function ksActualHz(freq, fs = 44100) {
  return fs / (ksDelayInt(freq, fs) + 0.5);
}
export function ksErrorCents(freq, fs = 44100) {
  const v = 1200 * Math.log2(ksActualHz(freq, fs) / Math.max(20, freq));
  return Math.abs(v) < 1e-12 ? 0 : v;
}
