export function pressIntensity(languages, { readersPerCopy = 4.5 } = {}) {
  return languages
    .map((l) => {
      const copiesPer1k = (l.circ_m / l.speakers_m) * 1000;
      const readershipPct = Math.min(100, (copiesPer1k * readersPerCopy) / 10);
      return { ...l, copiesPer1k, readershipPct };
    })
    .sort((a, b) => b.copiesPer1k - a.copiesPer1k);
}
