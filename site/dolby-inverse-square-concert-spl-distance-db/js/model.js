export function splPointSource(splAt1m, distM) {
  return splAt1m - 20 * Math.log10(Math.max(0.1, distM));
}
export function splLineArray(splAt1m, distM) {
  return splAt1m - 10 * Math.log10(Math.max(0.1, distM));
}
