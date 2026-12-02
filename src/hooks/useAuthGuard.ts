import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../store/authStore';

/**
 * Guard nawigacyjny — lejek onboardingu.
 *
 * Logika kaskadowa (waterfall):
 * ┌─ Brak sesji         → pozwól na publiczne + auth, zablokuj resztę
 * ├─ Quiz nieukończony  → kieruj na /presentation-1
 * ├─ Email niezweryfikowany (provider email) → /email-verify
 * ├─ Profil niekompletny → /quiz-result-1
 * ├─ Brak subskrypcji   → /plan-intro-1
 * └─ Wszystko OK         → /sciezka (zakładki)
 */
export function useAuthGuard() {
  const { session, user, profile, quizCompleted, subscriptionTier, isInitialized, isLoading } =
    useAuthStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Nie nawiguj dopóki dane nie są gotowe
    if (!isInitialized || isLoading) return;

    const currentGroup = segments[0] as string | undefined;

    // ── Pomocnicze flagi grup ──
    const inIntro = currentGroup === '(intro)';
    const inQuiz = currentGroup === '(quiz)';
    const inAuth = currentGroup === '(auth)';
    const inSummary = currentGroup === '(summary)';
    const inOnboarding = currentGroup === '(onboarding)';
    const inMain = currentGroup === '(main)';
    const isIndex = currentGroup === undefined;

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // ETAP 0: Brak sesji
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    if (!session) {
      // Pozwól: index, intro, quiz, auth
      if (inSummary || inOnboarding || inMain) {
        router.replace('/');
      }
      return;
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // ETAP 1: Quiz nieukończony
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    if (!quizCompleted) {
      // Pozwól: intro, quiz
      if (!(inIntro || inQuiz)) {
        router.replace('/presentation-1');
      }
      return;
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // ETAP 2: Email niezweryfikowany (tylko provider email)
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    const isEmailProvider = user?.app_metadata?.provider === 'email';
    const isEmailVerified = !!user?.email_confirmed_at;

    if (isEmailProvider && !isEmailVerified) {
      const onVerifyScreen = inAuth && segments[1] === 'email-verify';
      if (!onVerifyScreen) {
        router.replace('/email-verify');
      }
      return;
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // ETAP 3: Profil niekompletny
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    const hasCompleteProfile = !!(
      profile?.first_name &&
      profile?.last_name &&
      profile?.gender &&
      profile?.date_of_birth
    );

    if (!hasCompleteProfile) {
      // Pozwól: summary (wyniki quizu), onboarding (profil)
      if (!(inSummary || inOnboarding)) {
        router.replace('/quiz-result-1');
      }
      return;
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // ETAP 4: Brak subskrypcji
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    if (!subscriptionTier) {
      // Pozwól: onboarding (prezentacja planu + wybór)
      if (!inOnboarding) {
        router.replace('/plan-intro-1');
      }
      return;
    }

    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    // ETAP 5: Wszystko kompletne → ekran Ścieżka (zakładki)
    // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    if (!inMain) {
      router.replace('/sciezka');
    }
  }, [isInitialized, isLoading, session, user, profile, quizCompleted, subscriptionTier, segments]);
}
