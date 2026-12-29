export function compute({ bitDepth, gamma, shadowCutoffPct }) {
  const N = Math.max(6, Math.min(12, Math.round(Number(bitDepth))));
  const g = Math.max(1.0, Math.min(3.0, Number(gamma)));
  const cut = Math.max(0.01, Math.min(0.25, Number(shadowCutoffPct) / 100));
  const maxCode = Math.pow(2, N) - 1;
  const shadowCodes = maxCode * Math.pow(cut, 1 / g);
  const linearCodes = maxCode * cut;
  const shadowGain = shadowCodes / linearCodes;
  const c = Math.max(1, shadowCodes);
  const l0 = Math.pow(c / maxCode, g);
  const l1 = Math.pow((c + 1) / maxCode, g);
  const weberStep = (l1 - l0) / l0; // relative luminance jump at shadow boundary (human JND ~ 1%)
  return { maxCode, shadowCodes, shadowGain, weberStep };
}
