export function golfCarryM(v0 = 70, angleDeg = 20, cd = 0.25) {
  const m = 0.04593, r = 0.021335, A = Math.PI * r * r, rho = 1.225, g = 9.81;
  const k = 0.5 * rho * Math.max(0, cd) * A / m;
  const th = angleDeg * Math.PI / 180;
  let x = 0, y = 0, vx = v0 * Math.cos(th), vy = v0 * Math.sin(th), dt = 0.01;
  for (let i = 0; i < 2000; i++) {
    const v = Math.hypot(vx, vy);
    vx -= k * v * vx * dt;
    vy -= (g + k * v * vy) * dt;
    x += vx * dt; y += vy * dt;
    if (y <= 0 && i > 2) break;
  }
  return x;
}
