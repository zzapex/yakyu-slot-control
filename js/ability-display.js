// Preserve the normal chart, then extend beyond its outer ring above 100.
export function radarScale(value) {
  return value > 100 ? 1 + (value - 100) / 100 : Math.max(0, Math.min(1, value / 85));
}
