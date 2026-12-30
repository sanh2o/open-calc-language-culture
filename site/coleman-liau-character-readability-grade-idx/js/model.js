export function compute({ charsPerWord = 4.9, sentsPer100 = 5 } = {}) {
  const cpw = Math.max(2.5, Math.min(9, Number.isFinite(Number(charsPerWord)) ? Number(charsPerWord) : 4.9));
  const L = cpw * 100;
  const S = Math.max(1, Math.min(20, Number.isFinite(Number(sentsPer100)) ? Number(sentsPer100) : 5));
  const cliGrade = Math.max(1, 0.0588 * L - 0.296 * S - 15.8);
  const wordsPerSent = 100 / S;
  return { cliGrade, wordsPerSent, lettersPer100: L, readerAge: cliGrade + 5 };
}
