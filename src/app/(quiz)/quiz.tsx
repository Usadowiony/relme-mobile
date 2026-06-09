import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useAuthStore } from '../../store/authStore';
import { fetchPublishedQuiz, submitQuizResult } from '../../api/quizApi';
import { useQuizEngine } from '../../hooks/useQuizEngine';
import {
  useQuizProgress,
  loadQuizProgress,
  clearQuizProgress,
  PENDING_QUIZ_SNAPSHOT_KEY,
} from '../../hooks/useQuizProgress';
import { QuizProgressBar } from '../../components/quiz/QuizProgressBar';
import { QuestionRenderer } from '../../components/quiz/QuestionRenderer';
import type { QuizData } from '../../types/quiz.types';

// ─────────────────────────────────────────────────────────────
// Ekran Quiz Player
//
// Pełny quiz z drzewem decyzyjnym, animacjami i zapisem postępu.
// Zastępuje starą symulację.
// ─────────────────────────────────────────────────────────────

/** Stary klucz — zachowany dla kompatybilności wstecznej */
const LEGACY_PENDING_QUIZ_KEY = 'PENDING_QUIZ_COMPLETION';

type ScreenState = 'loading' | 'error' | 'active' | 'submitting';

export default function Quiz() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { session, setQuizCompleted } = useAuthStore();

  // ── Stan ekranu ──
  const [screenState, setScreenState] = useState<ScreenState>('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [progressLoaded, setProgressLoaded] = useState(false);

  // ── Silnik quizu ──
  const engine = useQuizEngine(quizData);

  // ── Zapis postępu ──
  useQuizProgress(
    quizData?.version.id ?? null,
    engine.answers,
    engine.currentIndex,
    progressLoaded, // Aktywuj zapis dopiero po wczytaniu postępu
  );

  // ── Fetch quizu + odtworzenie postępu ──
  useEffect(() => {
    let cancelled = false;

    async function init() {
      setScreenState('loading');

      const data = await fetchPublishedQuiz();

      if (cancelled) return;

      if (!data) {
        setErrorMessage('Nie znaleziono aktywnego quizu. Spróbuj ponownie później.');
        setScreenState('error');
        return;
      }

      setQuizData(data);

      // Sprawdź zapisany postęp
      const savedProgress = await loadQuizProgress(data.version.id);

      if (cancelled) return;

      if (savedProgress) {
        engine.restoreProgress(savedProgress.answers, savedProgress.current_index);
        console.log('[Quiz] Przywrócono postęp z AsyncStorage');
      }

      setProgressLoaded(true);
      setScreenState('active');
    }

    init();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Handler: Dalej ──
  const handleNext = useCallback(() => {
    if (engine.isLastQuestion) {
      handleSubmit();
    } else {
      engine.goNext();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [engine.isLastQuestion, engine.goNext]);

  // ── Handler: Submit wyniku ──
  const handleSubmit = useCallback(async () => {
    if (!quizData) return;

    setScreenState('submitting');

    try {
      const payload = engine.buildSubmitPayload();

      if (session) {
        // ── Zalogowany użytkownik → bezpośredni RPC ──
        const result = await submitQuizResult(payload);

        if (result.success) {
          await clearQuizProgress(quizData.version.id);
          setQuizCompleted(true);

          if (router.canDismiss()) router.dismissAll();
          router.replace('/quiz-result-1');
        } else {
          setErrorMessage('Błąd zapisu wyniku. Spróbuj ponownie.');
          setScreenState('active');
        }
      } else {
        // ── Niezalogowany → zapisz snapshot w AsyncStorage → rejestracja ──
        await AsyncStorage.setItem(PENDING_QUIZ_SNAPSHOT_KEY, JSON.stringify(payload));
        // Zachowaj też starą flagę dla kompatybilności
        await AsyncStorage.setItem(LEGACY_PENDING_QUIZ_KEY, 'true');
        await clearQuizProgress(quizData.version.id);

        console.log('[Quiz] Snapshot zapisany w AsyncStorage, nawigacja do rejestracji');

        if (router.canDismiss()) router.dismissAll();
        router.replace('/register');
      }
    } catch (err) {
      console.error('[Quiz] Błąd submit:', err);
      setErrorMessage('Wystąpił nieoczekiwany błąd. Spróbuj ponownie.');
      setScreenState('active');
    }
  }, [quizData, engine, session, setQuizCompleted, router]);

  // ── Handler: Retry ──
  const handleRetry = useCallback(() => {
    setQuizData(null);
    setProgressLoaded(false);
    setErrorMessage('');
    setScreenState('loading');

    fetchPublishedQuiz().then((data) => {
      if (data) {
        setQuizData(data);
        setProgressLoaded(true);
        setScreenState('active');
      } else {
        setErrorMessage('Nie znaleziono aktywnego quizu.');
        setScreenState('error');
      }
    });
  }, []);

  // ── Rendering ──

  // Loading
  if (screenState === 'loading') {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color="#208AEF" />
        <Text style={styles.loadingText}>Ładowanie quizu...</Text>
      </View>
    );
  }

  // Error
  if (screenState === 'error') {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>{errorMessage}</Text>
        <Pressable style={styles.retryButton} onPress={handleRetry}>
          <Text style={styles.retryButtonText}>Spróbuj ponownie</Text>
        </Pressable>
      </View>
    );
  }

  // Submitting
  if (screenState === 'submitting') {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color="#208AEF" />
        <Text style={styles.loadingText}>Zapisywanie wyniku...</Text>
      </View>
    );
  }

  // Active — Quiz Player
  const canGoBack = engine.currentIndex > 0;
  const isDisabledNext = !engine.hasCurrentAnswer;

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={[styles.root, { paddingTop: insets.top }]}>
        {/* ── Sticky Header ── */}
        <QuizProgressBar
          currentIndex={engine.currentIndex}
          totalQuestions={engine.estimatedTotalQuestions}
          progressPercent={engine.progressPercent}
          canGoBack={canGoBack}
          onBack={engine.goBack}
        />

        {/* ── Content ── */}
        <View style={styles.content}>
          {engine.currentQuestion && (
            <QuestionRenderer
              key={`q-${engine.currentQuestion.id}-${engine.currentIndex}`}
              questionKey={`q-${engine.currentQuestion.id}`}
              question={engine.currentQuestion}
              selectedAnswerIds={engine.answers[engine.currentQuestion.id] ?? []}
              onAnswer={(ids) => engine.setAnswer(engine.currentQuestion!.id, ids)}
              direction={engine.direction}
            />
          )}
        </View>

        {/* ── Sticky Footer ── */}
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <Pressable
            style={[
              styles.nextButton,
              isDisabledNext && styles.nextButtonDisabled,
              engine.isLastQuestion && !isDisabledNext && styles.submitButton,
            ]}
            onPress={handleNext}
            disabled={isDisabledNext}
          >
            <Text
              style={[
                styles.nextButtonText,
                isDisabledNext && styles.nextButtonTextDisabled,
              ]}
            >
              {engine.isLastQuestion ? 'Zapisz wynik' : 'Dalej'}
            </Text>
            {!engine.isLastQuestion && (
              <Text
                style={[
                  styles.nextArrow,
                  isDisabledNext && styles.nextButtonTextDisabled,
                ]}
              >
                →
              </Text>
            )}
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

// ── Style ──

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 40,
    gap: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#888',
    fontWeight: '500',
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
  },
  retryButton: {
    marginTop: 8,
    paddingVertical: 14,
    paddingHorizontal: 32,
    backgroundColor: '#208AEF',
    borderRadius: 12,
  },
  retryButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  content: {
    flex: 1,
    overflow: 'hidden',
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  nextButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 14,
    backgroundColor: '#208AEF',
    gap: 8,
  },
  nextButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  submitButton: {
    backgroundColor: '#22C55E',
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  nextButtonTextDisabled: {
    color: '#AAA',
  },
  nextArrow: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});
