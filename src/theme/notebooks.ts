// ─────────────────────────────────────────────────────────────
// Paleta zeszytów Rozwoju. W bazie zeszyt ma tylko KLUCZ koloru
// (notebooks.color_key); para kolor + ciemna krawędź jest tutaj.
// KOPIA 1:1 z relme-web/src/types/notebooks.ts (NOTEBOOK_COLORS) –
// zmiana palety = zmiana w obu aplikacjach.
// ─────────────────────────────────────────────────────────────

export const NOTEBOOK_COLOR_KEYS = ['coral', 'teal', 'blue', 'berry', 'amber', 'moss', 'plum', 'pink'] as const;
export type NotebookColorKey = (typeof NOTEBOOK_COLOR_KEYS)[number];

export const notebookColors: Record<NotebookColorKey, { color: string; edge: string }> = {
  coral: { color: '#E27A5C', edge: '#B85C42' },
  teal: { color: '#22717A', edge: '#17535A' },
  blue: { color: '#4D78B0', edge: '#375A87' },
  berry: { color: '#B24F63', edge: '#8A3A4B' },
  amber: { color: '#D39A2C', edge: '#A87920' },
  moss: { color: '#5F8F4E', edge: '#476D3A' },
  plum: { color: '#7A5A9E', edge: '#5B4277' },
  pink: { color: '#D46A8C', edge: '#A8506D' },
};

/** Kolor zeszytu po kluczu z bazy (nieznany klucz → pierwszy z palety). */
export function notebookColor(key: string | null | undefined) {
  return notebookColors[(key ?? '') as NotebookColorKey] ?? notebookColors.coral;
}
