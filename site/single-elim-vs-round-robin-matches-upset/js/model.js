export function compute({ teams = 32 } = {}) {
  const n = Math.max(2, Math.min(256, Math.round(Number(teams) || 32)));
  const singleElim = n - 1;
  const doubleElimMax = 2 * n - 1;
  const roundRobin = (n * (n - 1)) / 2;
  const ratio = roundRobin / singleElim;
  return { singleElim, doubleElimMax, roundRobin, ratio, rounds: Math.ceil(Math.log2(n)) };
}
