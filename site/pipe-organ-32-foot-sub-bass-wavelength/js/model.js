export function pipeHz(lengthFt, stopped = false, c = 343) {
  const L = Math.max(0.05, lengthFt) * 0.3048;
  return c / ((stopped ? 4 : 2) * L);
}
