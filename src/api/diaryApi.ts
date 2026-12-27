import { supabase } from './supabase';
import type { Clipping, Note, NoteContent } from '../types/diary.types';

// ─────────────────────────────────────────────────────────────
// Mój zeszyt (T8.3). Wszystko prywatne i tylko przez RPC – tabele nie
// mają bezpośredniego dostępu. Ponowienie każdego zapisu jest bezpieczne.
// ─────────────────────────────────────────────────────────────

export async function fetchMyDiary(): Promise<{ clippings: Clipping[]; notes: Note[] }> {
  const { data, error } = await supabase.rpc('get_my_diary');
  if (error) throw error;
  return data as { clippings: Clipping[]; notes: Note[] };
}

export async function saveClipping(pageId: string, fragment: string, comment: string): Promise<Clipping> {
  const { data, error } = await supabase.rpc('save_clipping', {
    p_page_id: pageId,
    p_fragment: fragment,
    p_comment: comment.trim() || null,
  });
  if (error) throw error;
  return data as Clipping;
}

export async function updateClippingComment(id: string, comment: string): Promise<Clipping> {
  const { data, error } = await supabase.rpc('update_clipping_comment', {
    p_clipping_id: id,
    p_comment: comment.trim(),
  });
  if (error) throw error;
  return data as Clipping;
}

export async function deleteClipping(id: string): Promise<void> {
  const { error } = await supabase.rpc('delete_clipping', { p_clipping_id: id });
  if (error) throw error;
}

/** Nowa i istniejąca notatka; id nadaje telefon (utils/uuid.ts). */
export async function saveNote(id: string, note: NoteContent): Promise<Note> {
  const { data, error } = await supabase.rpc('save_note', {
    p_note_id: id,
    p_title: note.title.trim(),
    p_body: note.body.trim(),
    p_items: note.items,
  });
  if (error) throw error;
  return data as Note;
}

export async function deleteNote(id: string): Promise<void> {
  const { error } = await supabase.rpc('delete_note', { p_note_id: id });
  if (error) throw error;
}
