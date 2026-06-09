import { useEffect, useRef, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { QuizAnswers, QuizProgress } from '../types/quiz.types';

// ─────────────────────────────────────────────────────────────
// RELME Mobile — Zapis postępu quizu (AsyncStorage)
//
// Debounce 300ms po każdej odpowiedzi + flush przy AppState
// background. Klucz: relme_quiz_progress_{versionId}.
// ─────────────────────────────────────────────────────────────

const PROGRESS_KEY_PREFIX = 'relme_quiz_progress_';
const DEBOUNCE_MS = 300;

/** Klucz AsyncStorage dla pending snapshota (niezalogowany user po submit) */
export const PENDING_QUIZ_SNAPSHOT_KEY = 'PENDING_QUIZ_SNAPSHOT';

function getProgressKey(versionId: string): string {
  return `${PROGRESS_KEY_PREFIX}${versionId}`;
}

/**
 * Hook do zarządzania zapisem/odczytem postępu quizu.
 *
 * @param versionId - ID wersji quizu (z quiz_versions)
 * @param answers - aktualny stan odpowiedzi (z useQuizEngine)
 * @param currentIndex - aktualny indeks w sequence
 * @param enabled - czy zapis jest aktywny (false = nie zapisuj, np. przed wczytaniem danych)
 */
export function useQuizProgress(
  versionId: string | null,
  answers: QuizAnswers,
  currentIndex: number,
  enabled: boolean = true,
) {
  const debounceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const latestState = useRef({ answers, currentIndex });

  // Aktualizuj ref na bieżąco (bez triggerowania efektów)
  useEffect(() => {
    latestState.current = { answers, currentIndex };
  }, [answers, currentIndex]);

  // ── Funkcja zapisu do AsyncStorage ──
  const flushToStorage = useCallback(async () => {
    if (!versionId) return;

    const state = latestState.current;
    // Nie zapisuj pustego postępu
    if (Object.keys(state.answers).length === 0) return;

    const progress: QuizProgress = {
      version_id: versionId,
      answers: state.answers,
      current_index: state.currentIndex,
      saved_at: new Date().toISOString(),
    };

    try {
      await AsyncStorage.setItem(getProgressKey(versionId), JSON.stringify(progress));
      console.log('[QuizProgress] 💾 Postęp zapisany:', {
        questions: Object.keys(state.answers).length,
        index: state.currentIndex,
      });
    } catch (err) {
      console.warn('[QuizProgress] Błąd zapisu:', err);
    }
  }, [versionId]);

  // ── Debounced zapis po zmianach odpowiedzi ──
  useEffect(() => {
    if (!enabled || !versionId) return;

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      flushToStorage();
    }, DEBOUNCE_MS);

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current);
      }
    };
  }, [answers, currentIndex, enabled, versionId, flushToStorage]);

  // ── AppState listener — flush przy wejściu w background ──
  useEffect(() => {
    if (!enabled || !versionId) return;

    const handleAppState = (nextState: AppStateStatus) => {
      if (nextState === 'background' || nextState === 'inactive') {
        console.log('[QuizProgress] AppState → background, flushing...');
        flushToStorage();
      }
    };

    const subscription = AppState.addEventListener('change', handleAppState);

    return () => {
      subscription.remove();
    };
  }, [enabled, versionId, flushToStorage]);

  return { flushToStorage };
}

// ── Statyczne metody (bez hooka) ──

/**
 * Wczytaj zapisany postęp z AsyncStorage.
 * Zwraca null jeśli brak postępu lub wersja się nie zgadza.
 */
export async function loadQuizProgress(versionId: string): Promise<QuizProgress | null> {
  try {
    const raw = await AsyncStorage.getItem(getProgressKey(versionId));
    if (!raw) return null;

    const progress: QuizProgress = JSON.parse(raw);

    // Weryfikacja — czy postęp dotyczy tej samej wersji
    if (progress.version_id !== versionId) {
      console.log('[QuizProgress] Postęp dotyczy innej wersji, pomijam');
      return null;
    }

    console.log('[QuizProgress] 📂 Wczytano postęp:', {
      questions: Object.keys(progress.answers).length,
      index: progress.current_index,
      savedAt: progress.saved_at,
    });

    return progress;
  } catch (err) {
    console.warn('[QuizProgress] Błąd odczytu:', err);
    return null;
  }
}

/**
 * Usuń postęp z AsyncStorage (po udanym submit).
 */
export async function clearQuizProgress(versionId: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(getProgressKey(versionId));
    console.log('[QuizProgress] 🗑️ Postęp usunięty');
  } catch (err) {
    console.warn('[QuizProgress] Błąd usuwania:', err);
  }
}
