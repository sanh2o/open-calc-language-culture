export function compute({ fixMs, sacMs, wordsPerFix, regPct }) {
  const tf = Math.max(50, Number(fixMs));
  const ts = Math.max(0, Number(sacMs));
  const span = Math.max(0.5, Number(wordsPerFix));
  const reg = Math.max(0, Math.min(0.5, Number(regPct) / 100));
  const cycleMs = tf + ts;
  const fixPerMin = 60000 / cycleMs;
  const rawWpm = fixPerMin * (span / (1 + reg));
  // Lexical-access comprehension cliff around ~125-150 ms fixation refractory floor (Rayner et al. 2016)
  // Plus slight penalty when zero regressions / zero parafoveal preview (RSVP)
  const lexicalAcc = 1 / (1 + Math.exp(-(tf - 125) / 22));
  const rsvpPenalty = ts === 0 ? 0.88 : 1.0;
  const compFrac = Math.min(0.99, lexicalAcc * rsvpPenalty);
  const effWpm = rawWpm * compFrac;
  return { cycleMs, rawWpm, compFrac, effWpm };
}
