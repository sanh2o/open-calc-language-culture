export function scoreHistogram(d, { graceBand = 5, passMark = 33 } = {}) {
  const bins = Array.from({ length: 101 }, (_, m) => {
    const z = (m - d.mean) / d.sd;
    return Math.exp(-0.5 * z * z);
  });
  const norm = bins.reduce((a, b) => a + b, 0);
  const raw = bins.map((v) => Math.round((v / norm) * d.n_students));
  const heaped = [...raw];
  let lifted = 0;
  for (let m = Math.max(0, passMark - graceBand); m < passMark; m++) {
    lifted += heaped[m];
    heaped[m] = 0;
  }
  heaped[passMark] += lifted;
  const rawPass = raw.slice(passMark).reduce((a, b) => a + b, 0);
  const heapedPass = heaped.slice(passMark).reduce((a, b) => a + b, 0);
  const spikeMult = heaped[passMark] / Math.max(1, raw[passMark]);
  return { raw, heaped, lifted, rawPassPct: (rawPass / d.n_students) * 100, heapedPassPct: (heapedPass / d.n_students) * 100, passLiftPp: ((heapedPass - rawPass) / d.n_students) * 100, spikeMult };
}
