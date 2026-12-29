export function compute({ focalMm, subjectFillPct, bgOffsetM }) {
  const f = Math.max(12, Number(focalMm));
  const fill = Math.max(15, Math.min(90, Number(subjectFillPct))) / 100;
  const B = Math.max(1, Number(bgOffsetM));
  const hSensorMm = 24 * fill; // full-frame 36x24 mm vertical sensor height
  const camDistM = (f / hSensorMm) * 1.75; // distance to keep 1.75 m actor at fixed fill
  const fovDeg = 2 * Math.atan(36 / (2 * f)) * (180 / Math.PI);
  const bgScaleRatio = camDistM / (camDistM + B);
  const d24 = (24 / hSensorMm) * 1.75;
  const r24 = d24 / (d24 + B);
  const areaBoostVs24 = Math.pow(bgScaleRatio / r24, 2);
  return { camDistM, fovDeg, bgScaleRatio, areaBoostVs24 };
}
