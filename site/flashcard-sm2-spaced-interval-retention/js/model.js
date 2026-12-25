export function sm2NextEf(ef, q) {
  const next = ef + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  return Math.max(1.3, next);
}
export function sm2Schedule(q, reps = 7, startEf = 2.5) {
  let ef = startEf, interval = 0;
  const rows = [];
  for (let r = 0; r < reps; r++) {
    if (q < 3) { interval = 1; }
    else if (r === 0) interval = 1;
    else if (r === 1) interval = 6;
    else interval = Math.round(interval * ef);
    ef = sm2NextEf(ef, q);
    rows.push({ review: r + 1, interval, ef });
  }
  return rows;
}
