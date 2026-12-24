export function solveBoard(ladders, snakes, useLadders = true, useSnakes = true, iters = 400) {
  const jump = new Int32Array(101);
  for (let i = 0; i <= 100; i++) jump[i] = i;
  if (useLadders) for (const [k, v] of Object.entries(ladders)) jump[+k] = +v;
  if (useSnakes) for (const [k, v] of Object.entries(snakes)) jump[+k] = +v;
  const E = new Float64Array(101);
  for (let it = 0; it < iters; it++) {
    let maxDiff = 0;
    for (let s = 0; s < 100; s++) {
      let sum = 0;
      for (let d = 1; d <= 6; d++) {
        const nxt = s + d > 100 ? s : jump[s + d];
        sum += E[nxt];
      }
      const val = 1 + sum / 6;
      maxDiff = Math.max(maxDiff, Math.abs(val - E[s]));
      E[s] = val;
    }
    if (maxDiff < 1e-8) break;
  }
  return { startTurns: E[0], bySquare: Array.from(E) };
}
