export function utf8BytesPerCp(codePoint) {
  if (codePoint <= 0x7F) return 1;
  if (codePoint <= 0x7FF) return 2;
  if (codePoint <= 0xFFFF) return 3;
  return 4;
}
export function utf16BytesPerCp(codePoint) {
  return codePoint <= 0xFFFF ? 2 : 4;
}
export function docBytes(charCount, utf8B, utf16B) {
  return { utf8: charCount * utf8B, utf16: charCount * utf16B };
}
