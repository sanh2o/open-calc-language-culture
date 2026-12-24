export function nyquistKhz(fsKhz) { return Math.max(0, fsKhz) / 2; }
export function aliasKhz(sigKhz, fsKhz) {
  const fs = Math.max(0.1, fsKhz);
  return Math.abs(sigKhz - Math.round(sigKhz / fs) * fs);
}
