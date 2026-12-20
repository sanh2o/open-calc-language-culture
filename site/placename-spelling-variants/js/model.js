export function levenshtein(a, b) {
  const s = a.toLowerCase(), t = b.toLowerCase();
  const dp = Array.from({ length: s.length + 1 }, (_, i) => [i, ...Array(t.length).fill(0)]);
  for (let j = 1; j <= t.length; j++) dp[0][j] = j;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 1; j <= t.length; j++) {
      dp[i][j] = s[i - 1] === t[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);
    }
  }
  return dp[s.length][t.length];
}
export function analyzePlaces(places) {
  return places.map((p) => {
    const dists = p.variants.slice(1).map((v) => levenshtein(p.canonical, v));
    const maxEdit = Math.max(...dists);
    const avgEdit = dists.reduce((a, b) => a + b, 0) / dists.length;
    return { ...p, variantCount: p.variants.length, maxEdit, avgEdit };
  }).sort((a, b) => b.variantCount - a.variantCount || b.avgEdit - a.avgEdit);
}
