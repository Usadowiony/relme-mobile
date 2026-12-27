// ─────────────────────────────────────────────────────────────
// Rozwój (T8.1): kształty danych z RPC get_my_shelf, get_my_notebook
// i claim_growth_celebration (relme-web/supabase/02_functions.sql).
// ─────────────────────────────────────────────────────────────

export const GROWTH_STAGES = 9;

/** Nazwy 9 etapów wiśni (etap 1 = indeks 0). */
export const STAGE_NAMES = [
  'Pestka',
  'Kiełek',
  'Siewka',
  'Sadzonka',
  'Młode drzewko',
  'Drzewko',
  'Kwitnie',
  'Zawiązki',
  'Wiśnie',
] as const;

/** Jedno zdanie do okna nowego etapu (etap 1 = indeks 0). */
export const STAGE_LINES = [
  'Wszystko zaczyna się od pestki.',
  'Pierwszy kiełek przebił ziemię.',
  'Twoja wiśnia ma już pierwsze listki.',
  'Twoja wiśnia mocno się ukorzeniła.',
  'Z sadzonki wyrosło młode drzewko.',
  'Twoja wiśnia ma już koronę.',
  'Twoja wiśnia zakwitła.',
  'Na gałązkach pojawiły się zawiązki owoców.',
  'Twoja wiśnia wydała owoce.',
] as const;

export type ShelfNotebook = {
  id: string;
  name: string;
  color_key: string;
  total_pages: number;
  unlocked_pages: number;
  new_pages: number;
};

export type Shelf = {
  /** Etap wiśni 1–9 (nigdy nie maleje). */
  stage: number;
  modules_done: number;
  modules_total: number;
  /** Ile modułów do następnego etapu; null na ostatnim albo bez ścieżki. */
  next_stage_in: number | null;
  /** Kropka na zakładce: nowa strona albo porównanie do uzupełnienia. */
  has_new: boolean;
  /** Porównania „wtedy i teraz” (T8.2): wszystkie i te do uzupełnienia. */
  then_now_total: number;
  then_now_pending: number;
  /** Mój zeszyt (T8.3): liczba notatek i wycinków. */
  notes_total: number;
  clippings_total: number;
  notebooks: ShelfNotebook[];
};

export type LockedPage = { no: number; unlocked: false };

export type UnlockedPage = {
  no: number;
  unlocked: true;
  id: string;
  title: string;
  /** Format RichText (jak w modułach): nowa linia = akapit, **pogrubienie**, {kolor}…{/}. */
  body: string;
  module_title: string | null;
  is_new: boolean;
};

export type NotebookPage = LockedPage | UnlockedPage;

export type NotebookDetails = {
  id: string;
  name: string;
  color_key: string;
  pages: NotebookPage[];
};

export type GrowthCelebration = {
  from_stage: number;
  to_stage: number;
  modules_done: number;
};
