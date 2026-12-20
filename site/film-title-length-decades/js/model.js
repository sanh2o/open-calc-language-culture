// Pure ES module model for film-title-length-decades (aggregate statistics only).

export function decadeDelta(series, startDec = 1950, endDec = 2020) {
  const s = series.find((d) => d.decade === startDec) || series[0];
  const e = series.find((d) => d.decade === endDec) || series[series.length - 1];
  if (!s || !e) return null;
  return {
    start: s,
    end: e,
    wordsDelta: e.words_mean - s.words_mean,
    wordsPct: s.words_mean > 0 ? e.words_mean / s.words_mean - 1 : 0,
    charsDelta: e.chars_mean - s.chars_mean,
    oneWordDelta: e.one_word_pct - s.one_word_pct,
    fourPlusDelta: e.four_plus_pct - s.four_plus_pct,
  };
}

export function peakDecade(series, metric = 'words_mean') {
  if (!series.length) return null;
  return series.reduce((best, cur) => (cur[metric] > best[metric] ? cur : best), series[0]);
}

export function lengthMix(row) {
  const one = row.one_word_pct || 0;
  const two = row.two_word_pct || 0;
  const four = row.four_plus_pct || 0;
  const three = Math.max(0, 1 - one - two - four);
  return { one, two, three, four };
}

export function compareLanguages(languages, dec = 2020) {
  return languages
    .map((l) => {
      const row = l.decades.find((d) => d.decade === dec) || l.total;
      return { code: l.code, name: l.name, n: row.n, words_mean: row.words_mean, chars_mean: row.chars_mean, one_word_pct: row.one_word_pct, four_plus_pct: row.four_plus_pct };
    })
    .sort((a, b) => a.words_mean - b.words_mean);
}
