import { useRouter } from 'expo-router';
import { supabase } from '../api/supabase';
import { useAuthStore } from '../store/authStore';
import { clearNoteDraft } from '../utils/noteDraft';

/**
 * Hook wylogowania.
 *
 * Czyści sesję Supabase, resetuje Zustand, usuwa z telefonu niezapisaną
 * notatkę i nawiguje na index.
 */
export function useLogout() {
  const router = useRouter();
  const setAuthData = useAuthStore((s) => s.setAuthData);

  const logout = async () => {
    const userId = useAuthStore.getState().user?.id;
    if (userId) await clearNoteDraft(userId);
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.warn('[Logout] Błąd wylogowywania z Supabase:', error);
    } finally {
      // Czyścimy store niezależnie od wyniku serwera
      setAuthData({ session: null });

      // Twardy powrót na ekran startowy
      if (router.canDismiss()) router.dismissAll();
      router.replace('/');
    }
  };

  return { logout };
}
