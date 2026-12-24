export function simulateKick(speedMs = 33, spinRps = 9, maxDistM = 35) {
  const m = 0.43, r = 0.11, A = Math.PI * r * r, rho = 1.225, dt = 0.01;
  let x = 0, y = 0, vx = speedMs, vy = 0, w = spinRps * 2 * Math.PI;
  const path = [[0, 0]];
  for (let i = 0; i < 300 && x < maxDistM; i++) {
    const v = Math.hypot(vx, vy);
    if (v < 2) break;
    const sp = (r * w) / v;
    const cl = Math.min(0.45, 0.45 * sp);
    const cd = 0.25 + 0.15 * Math.min(1, sp);
    const k = (0.5 * rho * A) / m;
    const ax = -k * v * (cd * vx + cl * vy);
    const ay = -k * v * (cd * vy - cl * vx);
    vx += ax * dt; vy += ay * dt;
    x += vx * dt; y += vy * dt;
    w *= 0.996;
    if (i % 2 === 0) path.push([x, y]);
  }
  return { path, endY: y, endX: x, endV: Math.hypot(vx, vy) };
}
