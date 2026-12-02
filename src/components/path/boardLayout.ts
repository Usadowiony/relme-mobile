import type { Board } from '../../utils/pathBoard';

// ─────────────────────────────────────────────────────────────
// Geometria planszy ścieżki. Wszystkie pozycje liczymy z góry (bez onLayout),
// więc od razu wiemy, gdzie przewinąć (moduł z badge na środku ekranu)
// i który rozdział jest widoczny.
// Start: CSS z Figmy (01.12.2026: węzeł 64, kolumny ±90, rzędy co ~87);
// po teście autora 01.12.2026: węzeł +40% (90), kolumny szerzej, rzędy 2× dalej.
// ─────────────────────────────────────────────────────────────

export const NODE_SIZE = 76;
/** Odległość środka bocznej kolumny od środka ekranu (ograniczona szerokością ekranu). */
const COLUMN_OFFSET = 118;
/** Najmniejszy odstęp krawędzi bocznego modułu od krawędzi ekranu. */
const SIDE_MARGIN = 24;
/** Odległość środków sąsiednich rzędów. */
export const ROW_SPACING = 144;

export const BOARD_PADDING_TOP = 22;
export const BOARD_PADDING_BOTTOM = 80;
export const CHAPTER_HEADER_HEIGHT = 40;
/** Od nagłówka rozdziału do górnej krawędzi pierwszego rzędu (z miejscem na poświatę). */
const HEADER_TO_NODES = 44;
/** Pod ostatnim rzędem: miejsce na badge. */
const NODES_BOTTOM_ROOM = 64;
const CHAPTER_GAP = 32;

export type Point = { x: number; y: number };

export type BoardLayout = {
  width: number;
  contentHeight: number;
  /** Górna krawędź sekcji (nagłówka) każdego rozdziału. */
  chapterTops: number[];
  /** Środek każdego węzła (współrzędne treści ScrollView). */
  nodeCenters: Record<string, Point>;
};

export function columnX(width: number, col: number): number {
  const offset = Math.min(COLUMN_OFFSET, width / 2 - NODE_SIZE / 2 - SIDE_MARGIN);
  return width / 2 + (col - 1) * offset;
}

export function computeBoardLayout(board: Board, width: number): BoardLayout {
  const chapterTops: number[] = [];
  const nodeCenters: Record<string, Point> = {};
  let y = BOARD_PADDING_TOP;

  board.chapters.forEach((chapter, i) => {
    if (i > 0) y += CHAPTER_GAP;
    chapterTops.push(y);
    const firstRowCenter = y + CHAPTER_HEADER_HEIGHT + HEADER_TO_NODES + NODE_SIZE / 2;
    for (const node of chapter.nodes) {
      nodeCenters[node.id] = { x: columnX(width, node.col), y: firstRowCenter + node.row * ROW_SPACING };
    }
    const rows = Math.max(1, chapter.rows);
    y = firstRowCenter + (rows - 1) * ROW_SPACING + NODE_SIZE / 2 + NODES_BOTTOM_ROOM;
  });

  return { width, contentHeight: y + BOARD_PADDING_BOTTOM, chapterTops, nodeCenters };
}

/** Indeks rozdziału, którego sekcja zajmuje „linię odczytu” ekranu (1/3 wysokości). */
export function visibleChapterIndex(layout: BoardLayout, scrollY: number, viewportHeight: number): number {
  const probe = scrollY + viewportHeight / 3;
  let index = 0;
  layout.chapterTops.forEach((top, i) => {
    if (top <= probe) index = i;
  });
  return index;
}
