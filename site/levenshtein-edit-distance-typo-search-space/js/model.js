export function compute({ wordLen, alphaSize, edits }) {
  const L = Math.max(2, Math.round(Number(wordLen)));
  const A = Math.max(2, Math.round(Number(alphaSize)));
  const k = Math.max(1, Math.min(3, Math.round(Number(edits))));
  // Exact 1-edit distinct count (upper bound ignoring adjacent duplicate collisions):
  // L deletes + L*(A-1) subs + (L+1)*A inserts - L approx => ~ (2L+1)*A
  const ball1 = L + L * (A - 1) + (L + 1) * A - L;
  // Combinatorial k-edit shell approximation: C(L+k, k) * (2*A)^k / factor
  let ballK = ball1;
  if (k === 2) ballK = Math.round(ball1 + (ball1 * ball1) / 2.05);
  if (k === 3) ballK = Math.round(ball1 + (ball1 * ball1) / 2.05 + (ball1 * ball1 * ball1) / 6.2);
  // SymSpell delete-only neighborhood: sum_{j=1..k} C(L, j)
  let delOnly = 0;
  let c = 1;
  for (let j = 1; j <= Math.min(k, L); j++) {
    c = (c * (L - j + 1)) / j;
    delOnly += c;
  }
  const symSpeedup = ballK / Math.max(1, delOnly);
  return { ball1, ballK, delOnly, symSpeedup };
}
