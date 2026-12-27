import { create } from 'zustand';
import * as api from '../api/diaryApi';
import type { Clipping, Note, NoteContent, NoteDraft } from '../types/diary.types';
import { useRozwojStore } from './rozwojStore';

// ─────────────────────────────────────────────────────────────
// Mój zeszyt: wycinki i notatki (porównania są w rozwojStore).
// Zmiany najpierw idą do bazy, potem do pamięci; liczniki na okładce
// (półka) odświeżają się w tle.
// ─────────────────────────────────────────────────────────────

interface DiaryState {
  /** null = jeszcze nie pobrane. */
  clippings: Clipping[] | null;
  notes: Note[] | null;
  /** Niezapisana notatka z telefonu, którą użytkownik chce dokończyć. */
  draft: NoteDraft | null;

  load: () => Promise<void>;
  addClipping: (pageId: string, fragment: string, comment: string) => Promise<Clipping>;
  setComment: (id: string, comment: string) => Promise<Clipping>;
  removeClipping: (id: string) => Promise<void>;
  saveNote: (id: string, note: NoteContent) => Promise<Note>;
  removeNote: (id: string) => Promise<void>;
  setDraft: (draft: NoteDraft | null) => void;
  reset: () => void;
}

/** Rośnie przy każdej zmianie: pobranie rozpoczęte wcześniej jest już nieaktualne. */
let version = 0;

function changed() {
  version += 1;
  useRozwojStore.getState().refreshShelf();
}

export const useDiaryStore = create<DiaryState>((set, get) => ({
  clippings: null,
  notes: null,
  draft: null,

  load: async () => {
    const started = version;
    const data = await api.fetchMyDiary();
    if (started !== version) return get().load();
    set(data);
  },

  addClipping: async (pageId, fragment, comment) => {
    const saved = await api.saveClipping(pageId, fragment, comment);
    set((s) => ({ clippings: s.clippings && [saved, ...s.clippings.filter((c) => c.id !== saved.id)] }));
    changed();
    return saved;
  },

  setComment: async (id, comment) => {
    const saved = await api.updateClippingComment(id, comment);
    set((s) => ({ clippings: s.clippings?.map((c) => (c.id === id ? saved : c)) ?? null }));
    changed();
    return saved;
  },

  removeClipping: async (id) => {
    await api.deleteClipping(id);
    set((s) => ({
      clippings: s.clippings?.filter((c) => c.id !== id) ?? null,
      notes:
        s.notes?.map((n) => ({ ...n, items: n.items.filter((i) => i.type !== 'clipping' || i.id !== id) })) ?? null,
    }));
    changed();
  },

  saveNote: async (id, note) => {
    const saved = await api.saveNote(id, note);
    set((s) => ({ notes: s.notes && [saved, ...s.notes.filter((n) => n.id !== id)] }));
    changed();
    return saved;
  },

  removeNote: async (id) => {
    await api.deleteNote(id);
    set((s) => ({ notes: s.notes?.filter((n) => n.id !== id) ?? null }));
    changed();
  },

  setDraft: (draft) => set({ draft }),

  reset: () => {
    version += 1;
    set({ clippings: null, notes: null, draft: null });
  },
}));
