export function compute({ fps, shutterDeg, panSec4k }) {
  const f = Math.max(12, Number(fps));
  const deg = Math.max(15, Math.min(360, Number(shutterDeg)));
  const panS = Math.max(1, Number(panSec4k));
  const expSec = deg / (360 * f);
  const expMs = expSec * 1000;
  const denom = 1 / expSec;
  const pxPerSec = 3840 / panS;
  const blurPx = pxPerSec * expSec;
  return { expMs, denom, blurPx, blurPctFrame: (blurPx / 3840) * 100 };
}
