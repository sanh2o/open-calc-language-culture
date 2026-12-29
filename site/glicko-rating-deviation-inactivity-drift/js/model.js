export function compute({ rd0, cVal, periods }) {
  const r0 = Math.max(25, Math.min(350, Number(rd0)));
  const c = Math.max(5, Number(cVal));
  const t = Math.max(0, Number(periods));
  const rdNew = Math.min(350, Math.sqrt(r0 * r0 + c * c * t));
  const ci95Half = 1.96 * rdNew;
  // Approximate single-game update step weight ~ RD^2 / (RD^2 + 173.7^2)
  const q = Math.log(10) / 400;
  const stepWeight = (rdNew * rdNew) / (rdNew * rdNew + 25000);
  const baseWeight = (45 * 45) / (45 * 45 + 25000);
  const swingMult = stepWeight / baseWeight;
  return { rdNew, ci95Half, swingMult, pctMaxRd: rdNew / 350 };
}
