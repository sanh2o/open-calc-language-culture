export function smsSegments(chars, { unitCost = 1 } = {}) {
  const c = Math.max(0, Math.round(chars));
  const gsm = c === 0 ? 0 : c <= 160 ? 1 : Math.ceil(c / 153);
  const ucs = c === 0 ? 0 : c <= 70 ? 1 : Math.ceil(c / 67);
  const taxRatio = gsm > 0 ? ucs / gsm : 1;
  return { chars: c, gsm, ucs, taxRatio, gsmCost: gsm * unitCost, ucsCost: ucs * unitCost };
}
