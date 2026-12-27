import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { useAuthStore } from '../store/authStore';
import { useDiaryStore } from '../store/diaryStore';
import { useRozwojStore } from '../store/rozwojStore';
import { NOTE_ITEMS_MAX, type Note, type NoteContent, type NoteDraft, type NoteItem } from '../types/diary.types';
import { isNoteFilled } from '../utils/diary';
import { successHaptic } from '../utils/haptics';
import { clearNoteDraft, writeNoteDraft } from '../utils/noteDraft';

// ─────────────────────────────────────────────────────────────
// Stan jednej notatki: czytanie / edycja, zapis i szkic na telefonie.
// Szkic zapisuje się chwilę po ostatniej zmianie i przy zejściu aplikacji
// w tło; znika po zapisie, odrzuceniu i cofnięciu wszystkich zmian.
// ─────────────────────────────────────────────────────────────

/** Tyle (ms) po ostatniej zmianie szkic trafia na telefon. */
const DRAFT_DELAY = 600;
const SAVE_ERROR = 'Nie udało się zapisać. Sprawdź internet i spróbuj ponownie.';
const EMPTY: NoteContent = { title: '', body: '', items: [] };

const sameItems = (a: NoteItem[], b: NoteItem[]) =>
  a.length === b.length && a.every((item, i) => item.type === b[i].type && item.id === b[i].id);

export function useNoteEditor(noteId: string, note: Note | null, draft: NoteDraft | null) {
  const userId = useAuthStore((s) => s.user?.id ?? null);
  const clippings = useDiaryStore((s) => s.clippings);
  const thenNow = useRozwojStore((s) => s.thenNow);
  const saveNote = useDiaryStore((s) => s.saveNote);

  const start = draft ?? note ?? EMPTY;
  /** Ostatnio zapisana wersja; null = nowa notatka. */
  const [base, setBase] = useState<Note | null>(note);
  const [title, setTitle] = useState(start.title);
  const [body, setBody] = useState(start.body);
  const [rawItems, setItems] = useState<NoteItem[]>(start.items);
  const [editing, setEditing] = useState(!note || !!draft);
  const [discarded, setDiscarded] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Wycinek skasowany w międzyczasie po prostu znika z notatki.
  const exists = (item: NoteItem) =>
    item.type === 'clipping'
      ? !!clippings?.some((c) => c.id === item.id)
      : !!thenNow?.some((t) => t.question_id === item.id && t.change_text !== null);
  const items = rawItems.filter(exists);

  const changed =
    title.trim() !== (base?.title ?? '') ||
    body.trim() !== (base?.body ?? '') ||
    !sameItems(items, (base?.items ?? []).filter(exists));
  // Po wylogowaniu nie ma już czego pilnować (i nie wolno blokować wyjścia).
  const dirty = editing && changed && !discarded && userId !== null;
  const filled = isNoteFilled({ title, body });

  // ── Szkic na telefonie ──
  const latest = useRef<NoteDraft | null>(null);
  const onPhone = useRef(!!draft);
  useEffect(() => {
    latest.current = dirty ? { noteId, title, body, items } : null;
  });

  const itemsKey = JSON.stringify(items);
  useEffect(() => {
    if (!userId) return;
    if (!dirty) {
      if (onPhone.current) clearNoteDraft(userId);
      onPhone.current = false;
      return;
    }
    const write = () => {
      if (!latest.current) return;
      onPhone.current = true;
      writeNoteDraft(userId, latest.current);
    };
    const timer = setTimeout(write, DRAFT_DELAY);
    const sub = AppState.addEventListener('change', (state) => {
      if (state !== 'active') write();
    });
    return () => {
      clearTimeout(timer);
      sub.remove();
    };
  }, [userId, dirty, title, body, itemsKey]);

  /** Zapis; true = udało się. */
  const save = async (): Promise<boolean> => {
    setError(null);
    setSaving(true);
    try {
      const saved = await saveNote(noteId, { title, body, items });
      latest.current = null;
      if (userId) clearNoteDraft(userId);
      setBase(saved);
      setTitle(saved.title);
      setBody(saved.body);
      setItems(saved.items);
      setEditing(false);
      successHaptic();
      return true;
    } catch (e) {
      console.warn('[Notatka] Błąd zapisu', e);
      setError(SAVE_ERROR);
      return false;
    } finally {
      setSaving(false);
    }
  };

  /** Porzucenie zmian przed wyjściem z ekranu. */
  const discard = () => {
    latest.current = null;
    setDiscarded(true);
    if (userId) clearNoteDraft(userId);
  };

  return {
    base,
    title,
    body,
    items,
    editing,
    dirty,
    filled,
    saving,
    error,
    setTitle,
    setBody,
    startEditing: () => setEditing(true),
    addItem: (item: NoteItem) => setItems([...items, item]),
    removeItem: (item: NoteItem) => setItems(items.filter((i) => i.type !== item.type || i.id !== item.id)),
    /** „Cofnij”: dołączona rzecz wraca na swoje miejsce. */
    restoreItem: (item: NoteItem, index: number) =>
      setItems((now) =>
        now.length >= NOTE_ITEMS_MAX || now.some((i) => i.type === item.type && i.id === item.id)
          ? now
          : [...now.slice(0, index), item, ...now.slice(index)],
      ),
    save,
    discard,
  };
}
