export function speechBitsPerSec(bitsPerSyl, sylPerSec) {
  return bitsPerSyl * sylPerSec;
}
export function impliedSylRate(targetBps, bitsPerSyl) {
  return targetBps / Math.max(0.5, bitsPerSyl);
}
export function syllabusEntropyBits(syllableTypes) {
  return Math.log2(Math.max(1, syllableTypes));
}
