export function compute({ virtDistM, focalDistM, ipdMm }) {
  const dv = Math.max(0.2, Number(virtDistM));
  const df = Math.max(0.5, Number(focalDistM));
  const ipdM = Math.max(0.050, Math.min(0.080, Number(ipdMm) / 1000));
  const vergenceD = 1 / dv;
  const accomD = 1 / df;
  const mismatchD = Math.abs(vergenceD - accomD);
  const comfortRatio = mismatchD / 0.30; // ~0.30 D comfort zone (Hoffman et al. 2008)
  const convAngleDeg = 2 * Math.atan(ipdM / (2 * dv)) * (180 / Math.PI);
  return { vergenceD, accomD, mismatchD, comfortRatio, convAngleDeg };
}
