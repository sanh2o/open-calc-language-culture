export function flightMs(kmh, distM = 17.7) {
  return (distM / (Math.max(40, kmh) / 3.6)) * 1000;
}
export function decideMs(kmh, distM = 17.7, reactMs = 200) {
  return Math.max(0, flightMs(kmh, distM) - reactMs);
}
