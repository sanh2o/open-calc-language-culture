export function compute({ nativeUnits, asciiUnits, wordLen }) {
  const sNat = Math.max(10, Number(nativeUnits));
  const sAsc = Math.max(10, Math.min(sNat, Number(asciiUnits)));
  const L = Math.max(1, Number(wordLen));
  const collisionRatio = sNat / sAsc; // average native distinctions per ASCII symbol
  const bitsLostPerUnit = Math.log2(collisionRatio);
  const bitsLostPerWord = L * bitsLostPerUnit;
  const rawAmbiguity = Math.pow(collisionRatio, L); // k^L unconstrained readings
  const contextAmbiguity = Math.pow(collisionRatio, 0.5 * L); // with ~50% phonotactic redundancy
  return { collisionRatio, bitsLostPerUnit, bitsLostPerWord, rawAmbiguity, contextAmbiguity };
}
