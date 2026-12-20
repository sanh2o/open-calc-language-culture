// Pure ES module model for indic-keystrokes-per-word.

export function effectiveKeysPerWord(row, { layout = 'inscript', includeSpace = true, shiftPenalty = 1.0 } = {}) {
  const space = includeSpace ? 1 : 0;
  if (layout === 'phonetic') return row.phonetic_keys_per_word + space;
  const unshifted = row.inscript_unshifted_per_word;
  const shifts = row.inscript_keys_per_word - unshifted;
  return unshifted + shifts * shiftPenalty + space;
}

export function effectiveWpm(keysPerWord, kpm = 250) {
  return keysPerWord > 0 ? kpm / keysPerWord : 0;
}

export function shiftMultipleVsEnglish(row, englishRow) {
  return englishRow.shift_ratio > 0 ? row.shift_ratio / englishRow.shift_ratio : 1;
}

export function rankByLayout(languages, opts = {}) {
  return [...languages]
    .map((l) => ({ ...l, effKeys: effectiveKeysPerWord(l, opts), wpm250: effectiveWpm(effectiveKeysPerWord(l, opts), 250) }))
    .sort((a, b) => b.effKeys - a.effKeys);
}
