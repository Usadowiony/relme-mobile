import { useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../api/supabase';
import { submitQuizResult } from '../api/quizApi';
import { useAuthStore, Profile } from '../store/authStore';
import { PENDING_QUIZ_SNAPSHOT_KEY } from './useQuizProgress';
import type { QuizSubmissionPayload } from '../types/quiz.types';

/** Klucz AsyncStorage — stary (legacy) klucz z symulacji quizu */
const LEGACY_PENDING_QUIZ_KEY = 'PENDING_QUIZ_COMPLETION';

let pendingQuizPromise: Promise<boolean> | null = null;

/**
 * Hook inicjalizacji autoryzacji.
 * 
 * 1. Pobiera sesję z cache (getSession) przy starcie apki.
 * 2. Nasłuchuje zmian stanu autoryzacji (login, logout, refresh).
 * 3. Dla każdej sesji pobiera profil, quiz status i subskrypcję.
 * 4. Obsługuje pending quiz snapshot (AsyncStorage) — zapisywany na ekranie quizu
 *    przez niezalogowanych użytkowników, wysyłany do bazy po rejestracji.
 *    Zachowuje kompatybilność wsteczną ze starą flagą PENDING_QUIZ_COMPLETION.
 */
export function useInitializeAuth() {
  const setAuthData = useAuthStore((s) => s.setAuthData);
  const setLoading = useAuthStore((s) => s.setLoading);

  const fetchAndSetSession = async (session: Session | null, source?: string) => {
    console.log(`[Auth] fetchAndSetSession | source: ${source ?? '?'} | session: ${!!session}`);

    if (!session) {
      setAuthData({ session: null });
      return;
    }

    // Sygnalizuj ładowanie — guard i UI będą czekać
    setLoading(true);

    const userId = session.user.id;

    try {
      // ── 1. Profil (z retry — trigger może nie zdążyć) ──
      let profile: Profile | null = null;
      const delays = [0, 500, 1000, 2000];

      for (const delay of delays) {
        if (delay > 0) await new Promise((r) => setTimeout(r, delay));

        const { data } = await supabase
          .from('profiles')
          .select('first_name, last_name, gender, date_of_birth, avatar_url')
          .eq('id', userId)
          .maybeSingle();

        if (data) {
          profile = data;
          console.log(`[Auth] Profil znaleziony${delay > 0 ? ` po ${delay}ms` : ''}`);
          break;
        }
      }

      // ── 2. Quiz status (z retry) ──
      let quizCompleted = false;

      for (const delay of delays) {
        if (delay > 0) await new Promise((r) => setTimeout(r, delay));

        const { data } = await supabase
          .from('user_quiz_status')
          .select('quiz_completed')
          .eq('user_id', userId)
          .maybeSingle();

        if (data !== null) {
          quizCompleted = data?.quiz_completed ?? false;
          console.log(`[Auth] Quiz status znaleziony${delay > 0 ? ` po ${delay}ms` : ''}: ${quizCompleted}`);
          break;
        }
      }

      // ── 3. Pending quiz snapshot (nowy format) & 3b. Fallback ──
      if (!quizCompleted) {
        if (pendingQuizPromise) {
          console.log('[Auth] Czekam na zakończenie wysyłania snapshotu przez inną instancję...');
          const wasCompleted = await pendingQuizPromise;
          if (wasCompleted) quizCompleted = true;
        } else {
          pendingQuizPromise = (async () => {
            let processedCompleted = false;

            // Nowy format
            const pendingSnapshot = await AsyncStorage.getItem(PENDING_QUIZ_SNAPSHOT_KEY);
            if (pendingSnapshot) {
              console.log('[Auth] Znaleziono pending quiz snapshot, wysyłam do bazy...');
              try {
                const payload: QuizSubmissionPayload = JSON.parse(pendingSnapshot);
                const result = await submitQuizResult(payload);

                if (result.success) {
                  console.log('[Auth] ✅ Quiz snapshot wysłany przez submit_quiz_result_rpc');
                  await AsyncStorage.removeItem(PENDING_QUIZ_SNAPSHOT_KEY);
                  await AsyncStorage.removeItem(LEGACY_PENDING_QUIZ_KEY);
                  processedCompleted = true;
                } else {
                  if (result.error?.includes('już ukończył quiz') || result.error?.includes('already')) {
                    console.log('[Auth] ✅ Użytkownik już ukończył quiz w bazie. Usuwam snapshot.');
                    await AsyncStorage.removeItem(PENDING_QUIZ_SNAPSHOT_KEY);
                    await AsyncStorage.removeItem(LEGACY_PENDING_QUIZ_KEY);
                    processedCompleted = true;
                  } else {
                    console.warn('[Auth] Błąd submit_quiz_result_rpc:', result.error);
                    // Błąd np. sieciowy – nie usuwamy snapshotu, ponowimy później
                  }
                }
              } catch (parseErr) {
                console.warn('[Auth] Błąd parsowania pending snapshot:', parseErr);
                await AsyncStorage.removeItem(PENDING_QUIZ_SNAPSHOT_KEY);
                await AsyncStorage.removeItem(LEGACY_PENDING_QUIZ_KEY);
              }
            }

            // Fallback (jeśli nowy format nie rozwiązał problemu)
            if (!processedCompleted) {
              const legacyPending = await AsyncStorage.getItem(LEGACY_PENDING_QUIZ_KEY);
              if (legacyPending === 'true') {
                console.log('[Auth] Fallback: przetwarzam starą flagę PENDING_QUIZ_COMPLETION...');
                const { error: rpcError } = await supabase.rpc('complete_quiz');

                if (!rpcError) {
                  console.log('[Auth] ✅ Quiz oznaczony jako ukończony przez complete_quiz (legacy)');
                  await AsyncStorage.removeItem(LEGACY_PENDING_QUIZ_KEY);
                  processedCompleted = true;
                } else {
                  if (rpcError.message?.includes('już ukończył quiz') || rpcError.message?.includes('already')) {
                    console.log('[Auth] ✅ Użytkownik już ukończył quiz w bazie (legacy). Usuwam flagę.');
                    await AsyncStorage.removeItem(LEGACY_PENDING_QUIZ_KEY);
                    processedCompleted = true;
                  } else {
                    console.warn('[Auth] Błąd RPC complete_quiz:', rpcError.message);
                  }
                }
              }
            }

            return processedCompleted;
          })();

          try {
            const wasCompleted = await pendingQuizPromise;
            if (wasCompleted) quizCompleted = true;
          } finally {
            pendingQuizPromise = null;
          }
        }
      }

      // ── 4. Subskrypcja ──
      const { data: subData } = await supabase
        .from('subscriptions')
        .select('tier')
        .eq('user_id', userId)
        .maybeSingle();

      // ── 5. Zapis do store (aktywuje guard) ──
      console.log('[Auth] ✅ Stan gotowy:', {
        hasProfile: !!profile,
        quizCompleted,
        tier: subData?.tier ?? null,
      });

      setAuthData({
        session,
        profile,
        quizCompleted,
        subscriptionTier: subData?.tier ?? null,
      });
    } catch (err) {
      console.error('[Auth] Krytyczny błąd:', err);
      setAuthData({ session: null });
    }
  };

  useEffect(() => {
    // Odczyt cache'owanej sesji (np. po restarcie apki)
    supabase.auth.getSession().then(({ data: { session } }) => {
      fetchAndSetSession(session, 'getSession');
    });

    // Nasłuchiwanie zmian autoryzacji (login, logout, token refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      console.log(`[Auth] onAuthStateChange: ${event}`);
      fetchAndSetSession(session, `onAuthStateChange:${event}`);
    });

    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}