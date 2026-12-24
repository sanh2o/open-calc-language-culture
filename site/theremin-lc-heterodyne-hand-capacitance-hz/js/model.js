export function lcHz(lMh, cPf) {
  return 1 / (2 * Math.PI * Math.sqrt((lMh * 1e-3) * (cPf * 1e-12)));
}
export function thereminBeatHz(deltaCpf, lMh = 1.0, c0Pf = 281.448) {
  const f0 = lcHz(lMh, c0Pf);
  const f1 = lcHz(lMh, c0Pf + Math.max(0, deltaCpf));
  const v = Math.abs(f0 - f1);
  return v < 1e-9 ? 0 : v;
}
