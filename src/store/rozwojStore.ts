import { create } from 'zustand';
import { fetchMyNotebook, fetchMyShelf, markPageSeen } from '../api/rozwojApi';
import { fetchMyThenNow, saveThenNow } from '../api/openQuestionsApi';
import type { NotebookDetails, Shelf } from '../types/rozwoj.types';
import type { ThenNow } from '../types/openQuestions.types';

// ─────────────────────────────────────────────────────────────
// Stan zakładki Rozwój: półka (także kropka na ikonie zakładki)
// i pobrane zeszyty (spis treści i czytnik czytają ten sam wpis) oraz
// porównania „wtedy i teraz” w Moim zeszycie.
// Odświeżane przy wejściu na ekrany Rozwoju i po ukończeniu modułu.
// ─────────────────────────────────────────────────────────────

type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

interface RozwojState {
  shelf: Shelf | null;
  shelfStatus: LoadStatus;
  notebooks: Record<string, NotebookDetails>;
  /** Porównania w Moim zeszycie; null = jeszcze nie pobrane. */
  thenNow: ThenNow[] | null;

  refreshShelf: () => Promise<void>;
  loadNotebook: (notebookId: string) => Promise<NotebookDetails>;
  /** Oznacza stronę jako przeczytaną: od razu lokalnie, w tle w bazie. */
  markSeen: (notebookId: string, pageId: string) => void;
  loadThenNow: () => Promise<void>;
  /** Zapisuje „co się zmieniło”; rzuca błąd, gdy się nie uda. */
  saveChange: (questionId: string, text: string) => Promise<ThenNow>;
  reset: () => void;
}

let shelfRequest: Promise<void> | null = null;

/** Kropka na zakładce: ta sama reguła co w bazie (get_my_shelf). */
function withDot(shelf: Shelf): Shelf {
  return { ...shelf, has_new: shelf.then_now_pending > 0 || shelf.notebooks.some((n) => n.new_pages > 0) };
}

export const useRozwojStore = create<RozwojState>((set, get) => ({
  shelf: null,
  shelfStatus: 'idle',
  notebooks: {},
  thenNow: null,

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
      nextShelf = withDot({ ...shelf, notebooks: shelfNotebooks });
    }
    set({ notebooks: { ...notebooks, [notebookId]: { ...nb, pages } }, shelf: nextShelf });

    markPageSeen(pageId).catch((e) => console.warn('[Rozwój] Nie udało się oznaczyć strony', e));
  },

  loadThenNow: async () => {
    const thenNow = await fetchMyThenNow();
    set({ thenNow });
  },

  saveChange: async (questionId, text) => {
    const saved = await saveThenNow(questionId, text);
    const { thenNow, shelf } = get();
    const wasPending = !!thenNow?.some((t) => t.question_id === questionId && t.change_text === null);
    set({
      thenNow: thenNow?.map((t) => (t.question_id === questionId ? saved : t)) ?? null,
      shelf:
        shelf && wasPending
          ? withDot({ ...shelf, then_now_pending: Math.max(0, shelf.then_now_pending - 1) })
          : shelf,
    });
    get().refreshShelf();
    return saved;
  },

  reset: () => set({ shelf: null, shelfStatus: 'idle', notebooks: {}, thenNow: null }),
}));
