import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { colors, notebookColor } from '../theme';
import { useRozwojStore } from '../store/rozwojStore';
import type { NotebookDetails } from '../types/rozwoj.types';

export type NotebookLook = { name: string; color: string; edge: string; empty: boolean };

/**
 * Zeszyt dla spisu treści i czytnika: dane ze store (od razu, jeśli już
 * były pobrane) + odświeżenie przy każdym wejściu na ekran. Wygląd paska
 * (nazwa, kolor) znamy z półki, zanim spis treści się pobierze.
 */
export function useNotebook(notebookId: string | undefined) {
  const details = useRozwojStore((s) => (notebookId ? s.notebooks[notebookId] : undefined));
  const shelfEntry = useRozwojStore((s) => s.shelf?.notebooks.find((n) => n.id === notebookId));
  const loadNotebook = useRozwojStore((s) => s.loadNotebook);
  const [error, setError] = useState(false);

  const reload = useCallback(async () => {
    if (!notebookId) return;
    setError(false);
    try {
      await loadNotebook(notebookId);
    } catch (e) {
      console.warn('[Rozwój] Błąd pobierania zeszytu', e);
      setError(true);
    }
  }, [notebookId, loadNotebook]);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload]),
  );

  const look = lookOf(details, shelfEntry?.name, shelfEntry?.color_key, shelfEntry?.unlocked_pages);
  return { details, look, error, reload };
}

function lookOf(
  details: NotebookDetails | undefined,
  shelfName: string | undefined,
  shelfColor: string | undefined,
  shelfUnlocked: number | undefined,
): NotebookLook {
  const unlocked = details ? details.pages.filter((p) => p.unlocked).length : (shelfUnlocked ?? 0);
  const empty = unlocked === 0;
  const palette = empty
    ? { color: colors.notebookEmpty, edge: colors.notebookEmptyEdge }
    : notebookColor(details?.color_key ?? shelfColor);
  return { name: details?.name ?? shelfName ?? 'Zeszyt', empty, ...palette };
}
