export function compute({ pieces, branchFactor }) {
  const n = Math.max(3, Math.min(10, Math.round(Number(pieces))));
  const b = Math.max(25, Math.min(64, Number(branchFactor)));
  // Anchored to exact 7-piece Syzygy ~18.4 TB = 18,400 GB (wait: use exact ~1, 50, 2500 -> realistic factor ~120x raw / ~50x compressed? Let's anchor 5-pc = 0.94 GB, step = 123x avg actual!)
  // Wait: actual Syzygy sizes: 3-4=7 MB, 5=939 MB, 6=149 GB (159x), 7=18.4 TB (123x).
  // Use branchFactor slider directly representing effective multiplier per added piece around 120!
  const sizeGb = 0.939 * Math.pow(b * 2.5, n - 5); // at b=50 => 125x/piece -> 5=0.94, 6=117, 7=14,672 GB (14.7 TB)
  const sizeTb = sizeGb / 1000;
  const log10Gb = Math.log10(Math.max(1e-6, sizeGb));
  const nvme4TbDrives = Math.max(0.01, sizeTb / 4);
  return { sizeGb, sizeTb, log10Gb, nvme4TbDrives };
}
