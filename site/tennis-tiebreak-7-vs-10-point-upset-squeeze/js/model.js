function tiebreakProb(p, target) {
  const q = 1 - p;
  // Exact win-by-2 deuce probability from (target-1, target-1)
  const deuceWin = (p * p) / (p * p + q * q);
  const memo = new Map();
  function solve(a, b) {
    if (a >= target && a - b >= 2) return 1;
    if (b >= target && b - a >= 2) return 0;
    if (a === target - 1 && b === target - 1) return deuceWin;
    const key = a * 32 + b;
    if (memo.has(key)) return memo.get(key);
    const val = p * solve(a + 1, b) + q * solve(a, b + 1);
    memo.set(key, val);
    return val;
  }
  return solve(0, 0);
}
export function compute({ pointWinPct = 55, targetPts = 7 } = {}) {
  const p = Math.max(0.35, Math.min(0.85, (Number(pointWinPct) || 55) / 100));
  const target = Math.max(5, Math.min(15, Math.round(Number(targetPts) || 7)));
  const win7 = tiebreakProb(p, 7);
  const win10 = tiebreakProb(p, 10);
  const winSel = tiebreakProb(p, target);
  return { winSelPct: winSel * 100, upsetPct: (1 - winSel) * 100, win7Pct: win7 * 100, win10Pct: win10 * 100 };
}
