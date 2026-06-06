import { useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../api/supabase';
import { useAuthStore, Profile } from '../store/authStore';

/** Klucz AsyncStorage — ustawiony na ekranie quizu dla niezalogowanych */
const PENDING_QUIZ_KEY = 'PENDING_QUIZ_COMPLETION';

/**
 * Hook inicjalizacji autoryzacji.
 * 
 * 1. Pobiera sesję z cache (getSession) przy starcie apki.
 * 2. Nasłuchuje zmian stanu autoryzacji (login, logout, refresh).
 * 3. Dla każdej sesji pobiera profil, quiz status i subskrypcję.
 * 4. Obsługuje pending quiz flag (AsyncStorage) — ustawianą na ekranie quizu
 *    przez niezalogowanych użytkowników, realizowaną po rejestracji.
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

      // ── 3. Pending quiz completion (z AsyncStorage) ──
      const pendingQuiz = await AsyncStorage.getItem(PENDING_QUIZ_KEY);

      if (pendingQuiz === 'true' && !quizCompleted) {
        console.log('[Auth] Przetwarzam oczekujące ukończenie quizu...');
        const { error: rpcError } = await supabase.rpc('complete_quiz');

        if (!rpcError) {
          quizCompleted = true;
          console.log('[Auth] ✅ Quiz oznaczony jako ukończony przez RPC');
        } else {
          console.warn('[Auth] Błąd RPC complete_quiz:', rpcError.message);
        }
        await AsyncStorage.removeItem(PENDING_QUIZ_KEY);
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