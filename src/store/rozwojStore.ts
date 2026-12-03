import { create } from 'zustand';
import { fetchMyNotebook, fetchMyShelf, markPageSeen } from '../api/rozwojApi';
import type { NotebookDetails, Shelf } from '../types/rozwoj.types';

// ─────────────────────────────────────────────────────────────
// Stan zakładki Rozwój: półka (także kropka na ikonie zakładki)
// i pobrane zeszyty (spis treści i czytnik czytają ten sam wpis).
// Odświeżane przy wejściu na ekrany Rozwoju i po ukończeniu modułu.
// ─────────────────────────────────────────────────────────────

type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

interface RozwojState {
  shelf: Shelf | null;
  shelfStatus: LoadStatus;
  notebooks: Record<string, NotebookDetails>;

  refreshShelf: () => Promise<void>;
  loadNotebook: (notebookId: string) => Promise<NotebookDetails>;
  /** Oznacza stronę jako przeczytaną: od razu lokalnie, w tle w bazie. */
  markSeen: (notebookId: string, pageId: string) => void;
  reset: () => void;
}

let shelfRequest: Promise<void> | null = null;

export const useRozwojStore = create<RozwojState>((set, get) => ({
  shelf: null,
  shelfStatus: 'idle',
  notebooks: {},

  refreshShelf: () => {
    // Kilka ekranów może poprosić naraz (zakładki, Rozwój) – jedno zapytanie.
    if (shelfRequest) return shelfRequest;
    if (!get().shelf) set({ shelfStatus: 'loading' });
    shelfRequest = fetchMyShelf()
      .then((shelf) => set({ shelf, shelfStatus: 'ready' }))
      .catch((e) => {
        console.warn('[Rozwój] Błąd pobierania półki', e);
        // Z danymi z poprzedniego razu nie straszymy błędem.
        if (!get().shelf) set({ shelfStatus: 'error' });
      })
      .finally(() => {
        shelfRequest = null;
      });
    return shelfRequest;
  },

  loadNotebook: async (notebookId) => {
    const details = await fetchMyNotebook(notebookId);
    set((s) => ({ notebooks: { ...s.notebooks, [notebookId]: details } }));
    return details;
  },

  markSeen: (notebookId, pageId) => {
    const { notebooks, shelf } = get();
    const nb = notebooks[notebookId];
    const page = nb?.pages.find((p) => p.unlocked && p.id === pageId);
    if (!nb || !page || !page.unlocked || !page.is_new) return;

    const pages = nb.pages.map((p) => (p.unlocked && p.id === pageId ? { ...p, is_new: false } : p));
    let nextShelf = shelf;
    if (shelf) {
      const shelfNotebooks = shelf.notebooks.map((n) =>
        n.id === notebookId ? { ...n, new_pages: Math.max(0, n.new_pages - 1) } : n,
      );
      nextShelf = { ...shelf, notebooks: shelfNotebooks, has_new: shelfNotebooks.some((n) => n.new_pages > 0) };
    }
    set({ notebooks: { ...notebooks, [notebookId]: { ...nb, pages } }, shelf: nextShelf });

    markPageSeen(pageId).catch((e) => console.warn('[Rozwój] Nie udało się oznaczyć strony', e));
  },

  reset: () => set({ shelf: null, shelfStatus: 'idle', notebooks: {} }),
}));
