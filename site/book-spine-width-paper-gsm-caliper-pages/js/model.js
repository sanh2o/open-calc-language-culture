export function compute({ pages, gsm, bulk, coverMm }) {
  const P = Math.max(8, Math.round(Number(pages) / 2) * 2);
  const g = Math.max(25, Number(gsm));
  const b = Math.max(0.7, Math.min(2.4, Number(bulk)));
  const cov = Math.max(0.2, Number(coverMm));
  const leaves = P / 2;
  const caliperMm = (g * b) / 1000; // exact mm per leaf (g/m^2 * cm^3/g = um)
  const blockMm = leaves * caliperMm;
  const spineMm = blockMm + cov;
  // Weight of standard 152x229mm (6x9 in = 0.0348 m^2) trim book in grams
  const weightG = leaves * 0.0348 * g + cov * 35;
  const booksPerMeter = 1000 / spineMm;
  return { caliperMm, spineMm, weightG, booksPerMeter };
}
