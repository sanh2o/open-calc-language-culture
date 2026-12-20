// Pure ES module model for lyric-vocabulary-shrink (ZERO lyric text or word lists).

export function diversityDelta(series, startDec = 1950, endDec = 2020, metric = 'mattr50_mean') {
  const s = series.find((d) => d.decade === startDec) || series[0];
  const e = series.find((d) => d.decade === endDec) || series[series.length - 1];
  if (!s || !e) return null;
  const diff = e[metric] - s[metric];
  return {
    start: s,
    end: e,
    diff,
    pctChange: s[metric] > 0 ? diff / s[metric] : 0,
    tokensPctChange: s.tokens_mean > 0 ? e.tokens_mean / s.tokens_mean - 1 : 0,
  };
}

export function lengthBiasAmplification(series) {
  const raw = diversityDelta(series, 1950, 2010, 'raw_ttr_mean');
  const norm = diversityDelta(series, 1950, 2010, 'mattr50_mean');
  if (!raw || !norm || Math.abs(norm.pctChange) < 1e-9) return 1;
  return raw.pctChange / norm.pctChange;
}

export function peakRow(series, metric = 'mattr50_mean') {
  if (!series.length) return null;
  return series.reduce((b, c) => (c[metric] > b[metric] ? c : b), series[0]);
}

export function rankLanguagesByDiversity(languages, metric = 'mattr50_mean') {
  return [...languages].sort((a, b) => b.total[metric] - a.total[metric]);
}
