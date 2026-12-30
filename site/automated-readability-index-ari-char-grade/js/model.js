export function compute({ charsPerWord = 4.6, wordsPerSent = 15 } = {}) {
  const c = Math.max(2.5, Math.min(8.0, Number.isFinite(Number(charsPerWord)) ? Number(charsPerWord) : 4.6));
  const w = Math.max(4, Math.min(60, Number.isFinite(Number(wordsPerSent)) ? Number(wordsPerSent) : 15));
  const ariGrade = Math.max(1, 4.71 * c + 0.5 * w - 21.43);
  const wordPart = 4.71 * c;
  const sentPart = 0.5 * w;
  return { ariGrade, wordPart, sentPart, readerAge: ariGrade + 5 };
}
