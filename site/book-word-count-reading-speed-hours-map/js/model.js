export function readingHours(words, wpm = 250) {
  return words / (Math.max(1, wpm) * 60);
}
export function daysToFinish(words, wpm, minsPerDay) {
  return (words / Math.max(1, wpm)) / Math.max(1, minsPerDay);
}
export function wordsPerYear(wpm, minsPerDay) {
  return wpm * minsPerDay * 365;
}
