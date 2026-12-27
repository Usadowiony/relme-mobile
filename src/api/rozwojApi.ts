import { supabase } from './supabase';
import type { GrowthCelebration, NotebookDetails, Shelf } from '../types/rozwoj.types';

// ─────────────────────────────────────────────────────────────
// Rozwój (T8.1). Treści zeszytów są w bazie tylko dla admina (RLS);
// użytkownik czyta je wyłącznie przez RPC, które nie zdradzają
// tytułów ani treści zakrytych stron.
// ─────────────────────────────────────────────────────────────

/** Półka: etap wiśni + zeszyty z licznikami (przy okazji dociąga zaległe odkrycia). */
export async function fetchMyShelf(): Promise<Shelf> {
  const { data, error } = await supabase.rpc('get_my_shelf');
  if (error) throw error;
  const shelf = data as Shelf;
  return {
    ...shelf,
    then_now_total: shelf.then_now_total ?? 0,
    then_now_pending: shelf.then_now_pending ?? 0,
    notes_total: shelf.notes_total ?? 0,
    clippings_total: shelf.clippings_total ?? 0,
    notebooks: Array.isArray(shelf.notebooks) ? shelf.notebooks : [],
  };
}

/** Spis stron zeszytu (odkryte z treścią, zakryte tylko z numerem). */
export async function fetchMyNotebook(notebookId: string): Promise<NotebookDetails> {
  const { data, error } = await supabase.rpc('get_my_notebook', { p_notebook_id: notebookId });
  if (error) throw error;
  const nb = data as NotebookDetails;
  return { ...nb, pages: Array.isArray(nb.pages) ? nb.pages : [] };
}

/** Strona przeczytana: znika znaczek „nowa”. */
export async function markPageSeen(pageId: string): Promise<void> {
  const { error } = await supabase.rpc('mark_notebook_page_seen', { p_page_id: pageId });
  if (error) throw error;
}

/**
 * Po ukończeniu modułu: czy wiśnia weszła na nowy etap, którego jeszcze nie
 * świętowaliśmy? Baza od razu oznacza go jako pokazany (raz na etap).
 */
export async function claimGrowthCelebration(): Promise<GrowthCelebration | null> {
  const { data, error } = await supabase.rpc('claim_growth_celebration');
  if (error) throw error;
  return (data as GrowthCelebration | null) ?? null;
}
