import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';

// ── Typy ──

export interface Profile {
  first_name: string | null;
  last_name: string | null;
  gender: string | null;
  date_of_birth: string | null;
  avatar_url: string | null;
}

interface AuthState {
  // Dane sesji
  session: Session | null;
  user: User | null;

  // Dane profilu
  profile: Profile | null;
  quizCompleted: boolean;
  subscriptionTier: string | null; // 'free' | 'premium' | null

  // Flagi stanu UI
  isInitialized: boolean; // true po pierwszym pobraniu danych
  isLoading: boolean;     // true podczas pobierania danych (blokuje guard)
  pendingEmail: string | null; // email do weryfikacji OTP

  // ── Settery ──
  /** Główny setter — ustawia cały stan po pobraniu danych z bazy */
  setAuthData: (data: {
    session: Session | null;
    profile?: Profile | null;
    quizCompleted?: boolean;
    subscriptionTier?: string | null;
  }) => void;

  /** Częściowa aktualizacja profilu (po zapisie w bazie) */
  setProfile: (profile: Profile | null) => void;

  /** Ustawia quiz jako ukończony (po RPC) */
  setQuizCompleted: (completed: boolean) => void;

  /** Ustawia tier subskrypcji (po RPC) */
  setSubscriptionTier: (tier: string | null) => void;

  /** Włącza/wyłącza flagę ładowania */
  setLoading: (loading: boolean) => void;

  /** Email oczekujący na weryfikację OTP */
  setPendingEmail: (email: string | null) => void;
}

// ── Store ──

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  user: null,
  profile: null,
  quizCompleted: false,
  subscriptionTier: null,
  isInitialized: false,
  isLoading: false,
  pendingEmail: null,

  setAuthData: ({ session, profile = null, quizCompleted = false, subscriptionTier = null }) =>
    set({
      session,
      user: session?.user ?? null,
      profile,
      quizCompleted,
      subscriptionTier,
      isInitialized: true,
      isLoading: false,
    }),

  setProfile: (profile) => set({ profile }),
  setQuizCompleted: (quizCompleted) => set({ quizCompleted }),
  setSubscriptionTier: (subscriptionTier) => set({ subscriptionTier }),
  setLoading: (isLoading) => set({ isLoading }),
  setPendingEmail: (pendingEmail) => set({ pendingEmail }),
}));