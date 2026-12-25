export function cellStates(dots) {
  return Math.pow(2, dots);
}
export function effectivePages(visualPages, gradeFactor = 3.2) {
  // Typical print novel expands ~2.5-3.5x in Braille pages (Grade 2 ~2.5x, Grade 1 ~3.3x)
  return Math.ceil(visualPages * gradeFactor);
}
export function infoBitsPerSec(wpm, charsPerWord = 5.5, bitsPerChar = 4.2) {
  return (wpm * charsPerWord * bitsPerChar) / 60;
}
