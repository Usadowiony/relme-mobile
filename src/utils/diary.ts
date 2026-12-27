import type { Clipping, Note } from '../types/diary.types';
import { plural } from './plural';

/** „4 notatki · 9 wycinków · 2 × wtedy i teraz” (bez zer; null = nic nie ma). */
export function diaryCounts(notes: number, clippings: number, thenNow: number): string | null {
  const parts: string[] = [];
  if (notes > 0) parts.push(`${notes} ${plural(notes, 'notatka', 'notatki', 'notatek')}`);
  if (clippings > 0) parts.push(`${clippings} ${plural(clippings, 'wycinek', 'wycinki', 'wycinków')}`);
  if (thenNow > 0) parts.push(`${thenNow} × wtedy i teraz`);
  return parts.length > 0 ? parts.join(' · ') : null;
}

/** „Emocje, str. 2”, a gdy strony nie da się otworzyć – sama nazwa zeszytu. */
export function clippingSource(clipping: Pick<Clipping, 'notebook_name' | 'page'>): string {
  return clipping.page ? `${clipping.notebook_name}, str. ${clipping.page.no}` : clipping.notebook_name;
}

/** Ile notatek ma dołączony ten wycinek. */
export function notesWithClipping(notes: Note[] | null, clippingId: string): number {
  return notes?.filter((n) => n.items.some((i) => i.type === 'clipping' && i.id === clippingId)).length ?? 0;
}

/** Notatkę da się zapisać, gdy ma tytuł albo tekst. */
export function isNoteFilled(note: Pick<Note, 'title' | 'body'>): boolean {
  return note.title.trim() !== '' || note.body.trim() !== '';
}
