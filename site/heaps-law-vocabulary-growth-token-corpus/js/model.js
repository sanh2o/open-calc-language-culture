export function heapsVocab(tokens, k = 15, beta = 0.50) {
  return k * Math.pow(Math.max(0, tokens), beta);
}
export function marginalNewWordRate(tokens, k = 15, beta = 0.50) {
  return k * beta * Math.pow(Math.max(1, tokens), beta - 1);
}
