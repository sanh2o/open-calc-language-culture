export function compute({ semitones = 4, justNum = 5, justDen = 4, rootHz = 261.63 } = {}) {
  const s = Math.max(1, Math.min(12, Math.round(Number.isFinite(Number(semitones)) ? Number(semitones) : 4)));
  const num = Math.max(1, Number.isFinite(Number(justNum)) ? Number(justNum) : 5);
  const den = Math.max(1, Number.isFinite(Number(justDen)) ? Number(justDen) : 4);
  const f0 = Math.max(50, Number.isFinite(Number(rootHz)) ? Number(rootHz) : 261.63);
  const etCents = s * 100;
  const justCents = 1200 * Math.log2(num / den);
  const errorCents = etCents - justCents;
  const etHz = f0 * Math.pow(2, s / 12);
  const justHz = f0 * (num / den);
  // Beat frequency between lowest shared harmonic: |den * etHz - num * f0|
  const beatHz = Math.abs(den * etHz - num * f0);
  return { errorCents, absErrCents: Math.abs(errorCents), justCents, beatHz };
}
