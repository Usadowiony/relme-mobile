// ─────────────────────────────────────────────────────────────
// Mój zeszyt (T8.3): wycinki i notatki. Kształty danych z RPC
// get_my_diary, save_clipping, save_note (relme-web/supabase/02_functions.sql).
// ─────────────────────────────────────────────────────────────

/** Limity (tak samo pilnuje baza). */
export const FRAGMENT_MAX = 1000;
/** Najwięcej zdań w jednym wycinku (pilnuje tylko aplikacja). */
export const SENTENCES_MAX = 4;
export const COMMENT_MAX = 300;
export const NOTE_TITLE_MAX = 80;
export const NOTE_BODY_MAX = 5000;
export const NOTE_ITEMS_MAX = 20;

/** Zdanie (albo kilka sąsiednich zdań) zapisane ze strony zeszytu. */
export type Clipping = {
  id: string;
  fragment: string;
  /** Podpis użytkownika; null = bez podpisu. */
  comment: string | null;
  created_at: string;
  /** null = strony już nie ma. */
  page_id: string | null;
  notebook_name: string;
  color_key: string;
  /** Gdzie otworzyć stronę; null = nie da się jej otworzyć. */
  page: { notebook_id: string; no: number } | null;
};

/** Rzecz dołączona do notatki (id porównania = id pytania). */
export type NoteItem = { type: 'clipping' | 'then_now'; id: string };

export type Note = {
  id: string;
  title: string;
  body: string;
  created_at: string;
  updated_at: string;
  items: NoteItem[];
};

export type NoteContent = Pick<Note, 'title' | 'body' | 'items'>;

/** Niezapisana notatka zapamiętana na telefonie. */
export type NoteDraft = NoteContent & { noteId: string };
