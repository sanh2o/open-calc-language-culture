const T = [
  [120/1296, 900/1296, 250/1296, 25/1296, 1/1296],
  [0, 120/216, 80/216, 15/216, 1/216],
  [0, 0, 25/36, 10/36, 1/36],
  [0, 0, 0, 5/6, 1/6],
  [0, 0, 0, 0, 1],
];
const P0 = [720/7776, 3600/7776, 1800/7776, 150/7776, 6/7776]; // Wait sum = 6276! Check exact!
// Exact 5d6 max-count: 1->720, 2->3600+1800=5400 (pairs + two pairs!), 3->1200+300=1500 (trips+full house), 4->150, 5->6 => sum=7776!
const INIT = [720/7776, 5400/7776, 1500/7776, 150/7776, 6/7776];
export function yahtzeeDist(rolls = 3) {
  let v = [...INIT];
  for (let r = 1; r < Math.max(1, rolls); r++) {
    const next = [0, 0, 0, 0, 0];
    for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) next[j] += v[i] * T[i][j];
    v = next;
  }
  return v;
}
export function yahtzeeProb(rolls = 3) {
  return yahtzeeDist(rolls)[4];
}
