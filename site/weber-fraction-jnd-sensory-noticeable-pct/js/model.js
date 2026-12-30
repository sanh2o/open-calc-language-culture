export function compute({ baseVal = 1000, weberPct = 2.0 } = {}) {
  const I = Math.max(1, Number.isFinite(Number(baseVal)) ? Number(baseVal) : 1000);
  const k = Math.max(0.2, Math.min(40, Number.isFinite(Number(weberPct)) ? Number(weberPct) : 2.0)) / 100;
  const jndStep = k * I;
  const nextDetect = I + jndStep;
  const ratio = 1 + k;
  return { jndStep, nextDetect, weberPct: k * 100, ratio };
}
