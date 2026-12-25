export function knockoutGames(n) { return Math.max(0, n - 1); }
export function doubleElimMax(n) { return Math.max(0, 2 * n - 1); }
export function roundRobinGames(n, legs = 1) { return legs * (n * (n - 1)) / 2; }
export function swissGames(n) { return Math.ceil(Math.log2(Math.max(2, n))) * Math.floor(n / 2); }
