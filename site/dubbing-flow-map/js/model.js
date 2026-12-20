// Pure ES module model for dubbing-flow-map.

export function flowBalance(flows, langCodes) {
  const out = {};
  for (const c of langCodes) out[c] = { code: c, outbound: 0, inbound: 0, net: 0 };
  for (const f of flows) {
    if (!out[f.src]) out[f.src] = { code: f.src, outbound: 0, inbound: 0, net: 0 };
    if (!out[f.dst]) out[f.dst] = { code: f.dst, outbound: 0, inbound: 0, net: 0 };
    out[f.src].outbound += f.count;
    out[f.dst].inbound += f.count;
  }
  for (const v of Object.values(out)) v.net = v.outbound - v.inbound;
  return Object.values(out).sort((a, b) => (b.outbound + b.inbound) - (a.outbound + a.inbound));
}

export function southToHindiSummary(flows) {
  const south = new Set(['ta', 'te', 'ml', 'kn']);
  let s2h = 0, h2s = 0;
  for (const f of flows) {
    if (south.has(f.src) && f.dst === 'hi') s2h += f.count;
    if (f.src === 'hi' && south.has(f.dst)) h2s += f.count;
  }
  return { southToHindi: s2h, hindiToSouth: h2s, ratio: h2s > 0 ? s2h / h2s : s2h };
}

export function filterByEra(flows, era = 'all') {
  return flows
    .map((f) => ({
      ...f,
      activeCount: era === 'pre_2015' ? (f.pre_2015 || 0) : era === '2015_2026' ? (f.y2015_2026 || 0) : f.count,
    }))
    .filter((f) => f.activeCount > 0)
    .sort((a, b) => b.activeCount - a.activeCount);
}
