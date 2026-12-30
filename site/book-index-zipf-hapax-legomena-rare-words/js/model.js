export function compute({ zipfAlpha, vocabSize }) {
  const s = Math.max(0.6, Math.min(1.6, Number(zipfAlpha)));
  const V = Math.max(500, Number(vocabSize));
  // Exact Zipf tail formula for fraction of word types occurring exactly k times:
  // P_types(k) = (1 / k^(1/s)) - (1 / (k+1)^(1/s))  [continuous Zipf-Mandelbrot asymptote]
  const invS = 1 / s;
  const hapaxFrac = 1 - Math.pow(2, -invS);
  const disFrac = Math.pow(2, -invS) - Math.pow(3, -invS);
  const trisFrac = Math.pow(3, -invS) - Math.pow(4, -invS);
  const hapaxCount = Math.round(V * hapaxFrac);
  return { hapaxPct: hapaxFrac * 100, disPct: disFrac * 100, rare123Pct: (hapaxFrac + disFrac + trisFrac) * 100, hapaxCount };
}
