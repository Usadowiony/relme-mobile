/** Kolor #RRGGBB z przezroczystością: withAlpha('#E27A5C', 0.3) → 'rgba(226, 122, 92, 0.3)'. */
export function withAlpha(hex: string, alpha: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex);
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}
