export function translationMetrics(l, { exportScale = 1.0 } = {}) {
  const exp = l.export_k * exportScale;
  const imp = l.import_k;
  const ratio = imp > 0 ? exp / imp : 0;
  const net = exp - imp;
  const role = ratio >= 2 ? 'Super-exporter' : ratio >= 0.8 ? 'Balanced hub' : 'Net importer';
  return { ...l, exp, imp, ratio, net, role };
}
