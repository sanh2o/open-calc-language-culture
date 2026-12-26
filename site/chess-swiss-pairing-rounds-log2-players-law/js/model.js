export function swissRounds(n) {
  return n <= 1 ? 0 : Math.ceil(Math.log2(n));
}
export function roundRobinRounds(n) {
  return n <= 1 ? 0 : (n % 2 === 0 ? n - 1 : n);
}
export function roundRobinGames(n) {
  return (n * (n - 1)) / 2;
}
export function swissGames(n) {
  return Math.floor(n / 2) * swissRounds(n);
}
