export function compute({ rt60 }) {
  const T = Math.max(0.15, Math.min(10, Number(rt60)));
  // Exponential diffuse sound energy decay E(t) = E0 * exp(-13.8155 * t / T60)
  // Integral(0..t0) / Integral(t0..inf) = exp(13.8155 * t0 / T60) - 1
  const k = Math.log(1e6); // 13.81551
  const ratio80 = Math.exp((k * 0.080) / T) - 1;
  const ratio50 = Math.exp((k * 0.050) / T) - 1;
  const c80Db = 10 * Math.log10(ratio80);
  const c50Db = 10 * Math.log10(ratio50);
  const early80Pct = 1 - Math.exp(-(k * 0.080) / T);
  return { c80Db, c50Db, early80Pct };
}
