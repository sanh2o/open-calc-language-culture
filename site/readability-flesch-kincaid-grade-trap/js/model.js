export function fleschReadingEase(wordsPerSent, syllPerWord) {
  return 206.835 - 1.015 * wordsPerSent - 84.6 * syllPerWord;
}
export function fkGradeLevel(wordsPerSent, syllPerWord) {
  return 0.39 * wordsPerSent + 11.8 * syllPerWord - 15.59;
}
