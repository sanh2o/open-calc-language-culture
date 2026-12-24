export function pipsOf(n) {
  if (n < 2 || n > 12 || n === 7) return 0;
  return 6 - Math.abs(n - 7);
}
export function cornerCards(t1, t2, t3, rolls = 40) {
  const totalPips = pipsOf(t1) + pipsOf(t2) + pipsOf(t3);
  return { totalPips, pctRoll: totalPips / 36, expectedCards: (totalPips / 36) * rolls };
}
