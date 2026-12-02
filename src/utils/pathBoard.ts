import type { PathBoardData, PathModuleInfo } from '../api/pathsApi';
import { MODULE_KIND_PRIORITY, type PathChapter, type PathNode } from '../types/paths.types';

// ─────────────────────────────────────────────────────────────
// Stan planszy ścieżki (T7) – czysta logika, bez UI.
//
// Zasady (ustalone z autorem 01.12.2026):
// - Rozdział 1 jest odblokowany; kolejny – gdy poprzedni jest odblokowany
//   i ukończony (= ukończone WSZYSTKIE jego moduły, także ślepe zaułki).
// - Moduł: ukończony → „completed”; rozpoczęty → „in-progress” (rozpoczęty
//   lub ukończony moduł nigdy się nie blokuje); w odblokowanym rozdziale,
//   gdy ukończeni są wszyscy poprzednicy (krawędzie do niego) → „available”;
//   w pozostałych przypadkach → „locked”.
// - Badge dostaje JEDEN moduł: najpierw rozpoczęty („Kontynuuj”; z kilku –
//   ostatnio ruszany), inaczej dostępny („Rozpocznij”). Remis: rozdział,
//   typ (lekcja > wiedza > ćwiczenie), wyżej, bardziej w lewo. Bez losowania.
// ─────────────────────────────────────────────────────────────

export type NodeState = 'completed' | 'in-progress' | 'available' | 'locked';
export type ChapterState = 'completed' | 'unlocked' | 'locked';
export type EdgeStyle = 'done' | 'blue' | 'yellow' | 'locked';

export type BoardNode = PathNode & {
  module: PathModuleInfo;
  state: NodeState;
  /** 0…1 – zaliczone widoki rozpoczętego modułu. */
  fraction: number;
  /** Numer modułu w rozdziale (wg pozycji: rząd, kolumna), od 1. */
  number: number;
  /** Nieukończeni poprzednicy (do komunikatu przy zablokowanym module). */
  blockers: string[];
};

export type BoardEdge = { from: BoardNode; to: BoardNode; style: EdgeStyle };

export type BoardChapter = {
  id: string;
  index: number;
  title: string;
  rows: number;
  state: ChapterState;
  nodes: BoardNode[];
  edges: BoardEdge[];
  completedCount: number;
};

export type Badge = { nodeId: string; label: 'Kontynuuj' | 'Rozpocznij' };

export type Board = {
  chapters: BoardChapter[];
  badge: Badge | null;
  /** Rozdział „bieżący”: z modułem z badge, inaczej pierwszy nieukończony, inaczej ostatni. */
  currentChapterIndex: number;
};

const byPosition = (a: PathNode, b: PathNode) => a.row - b.row || a.col - b.col;

export function buildBoard(data: PathBoardData): Board {
  const chapters: BoardChapter[] = [];
  let previousOpenAndDone = true;

  data.chapters.forEach((chapter: PathChapter, index) => {
    const unlocked = index === 0 || previousOpenAndDone;
    const sorted = [...chapter.nodes].sort(byPosition);
    const done = (n: PathNode) => !!data.progress[n.module_id]?.completed;
    const incoming = (id: string) => chapter.edges.filter((e) => e.to === id).map((e) => e.from);
    const nodeById = new Map(chapter.nodes.map((n) => [n.id, n]));

    const nodes: BoardNode[] = sorted.map((n, i) => {
      const module = data.modules[n.module_id];
      const progress = data.progress[n.module_id];
      const blockerNodes = incoming(n.id)
        .map((id) => nodeById.get(id))
        .filter((x): x is PathNode => !!x && !done(x));

      let state: NodeState;
      if (progress?.completed) state = 'completed';
      else if (progress) state = 'in-progress';
      else if (unlocked && blockerNodes.length === 0) state = 'available';
      else state = 'locked';

      const fraction =
        state === 'in-progress' && module.totalViews > 0
          ? Math.min(1, (progress?.currentIndex ?? 0) / module.totalViews)
          : state === 'completed'
            ? 1
            : 0;

      return {
        ...n,
        module,
        state,
        fraction,
        number: i + 1,
        blockers: blockerNodes.map((b) => data.modules[b.module_id]?.title ?? ''),
      };
    });

    const boardById = new Map(nodes.map((n) => [n.id, n]));
    const edges: BoardEdge[] = chapter.edges.flatMap((e) => {
      const from = boardById.get(e.from);
      const to = boardById.get(e.to);
      if (!from || !to) return [];
      return [{ from, to, style: edgeStyle(from, to) }];
    });

    const completedCount = nodes.filter((n) => n.state === 'completed').length;
    const isDone = nodes.length > 0 && completedCount === nodes.length;
    chapters.push({
      id: chapter.id,
      index,
      title: chapter.title,
      rows: chapter.rows,
      state: !unlocked ? 'locked' : isDone ? 'completed' : 'unlocked',
      nodes,
      edges,
      completedCount,
    });
    previousOpenAndDone = unlocked && isDone;
  });

  const badge = pickBadge(chapters, data);
  const badgeChapter = badge ? chapters.findIndex((c) => c.nodes.some((n) => n.id === badge.nodeId)) : -1;
  const firstOpen = chapters.findIndex((c) => c.state === 'unlocked');
  const currentChapterIndex =
    badgeChapter >= 0 ? badgeChapter : firstOpen >= 0 ? firstOpen : Math.max(0, chapters.length - 1);

  return { chapters, badge, currentChapterIndex };
}

function edgeStyle(from: BoardNode, to: BoardNode): EdgeStyle {
  if (to.state === 'completed') return from.state === 'completed' ? 'done' : 'locked';
  if (to.state === 'in-progress') return 'yellow';
  if (to.state === 'available') return 'blue';
  return 'locked';
}

function pickBadge(chapters: BoardChapter[], data: PathBoardData): Badge | null {
  const all = chapters.flatMap((c) => c.nodes.map((n) => ({ n, chapter: c.index })));
  const tieBreak = (
    a: { n: BoardNode; chapter: number },
    b: { n: BoardNode; chapter: number },
  ) =>
    a.chapter - b.chapter ||
    MODULE_KIND_PRIORITY[a.n.module.kind] - MODULE_KIND_PRIORITY[b.n.module.kind] ||
    byPosition(a.n, b.n);

  const started = all.filter((x) => x.n.state === 'in-progress');
  if (started.length > 0) {
    const updated = (x: { n: BoardNode }) => data.progress[x.n.module_id]?.updatedAt ?? '';
    started.sort((a, b) => updated(b).localeCompare(updated(a)) || tieBreak(a, b));
    return { nodeId: started[0].n.id, label: 'Kontynuuj' };
  }

  const available = all.filter((x) => x.n.state === 'available').sort(tieBreak);
  return available.length > 0 ? { nodeId: available[0].n.id, label: 'Rozpocznij' } : null;
}

/** Tekst przy zablokowanym module: co trzeba najpierw ukończyć. */
export function lockedReason(board: Board, chapter: BoardChapter, node: BoardNode): string {
  if (chapter.state === 'locked') {
    const previous = board.chapters[chapter.index - 1];
    return previous
      ? `Najpierw ukończ rozdział ${previous.index + 1}${previous.title ? `: „${previous.title}”` : ''}.`
      : 'Ten rozdział jest jeszcze zablokowany.';
  }
  if (node.blockers.length === 0) return 'Ten moduł jest jeszcze zablokowany.';
  const list = node.blockers.map((t) => `„${t}”`).join(', ');
  return node.blockers.length === 1 ? `Najpierw ukończ moduł ${list}.` : `Najpierw ukończ moduły: ${list}.`;
}
