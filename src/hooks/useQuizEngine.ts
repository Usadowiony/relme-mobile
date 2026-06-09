import { useState, useCallback, useMemo } from 'react';
import type {
  LayoutItem,
  QuizAnswers,
  QuizData,
  Question,
  QuizSubmissionPayload,
  QuizSubmissionAnswer,
  SnapshotData,
  SnapshotAnswer,
  SnapshotTag,
} from '../types/quiz.types';

// ─────────────────────────────────────────────────────────────
// RELME Mobile — Silnik Quizu (useQuizEngine)
//
// Realizuje algorytm tree-traversal po layout_data JSONB.
// Zarządza sekwencją pytań, nawigacją i budowaniem payloadu.
//
// Kluczowy algorytm estimacji (z web app):
// "Jeśli nie wiem co wybierze użytkownik, zakładam najdłuższą
// możliwą drogę" → licznik może się ZMNIEJSZAĆ (miłe), ale
// nigdy nagle WZRASTAĆ (frustrujące).
// ─────────────────────────────────────────────────────────────

export interface QuizEngineState {
  /** Aktualnie wyświetlane pytanie (pełny obiekt) */
  currentQuestion: Question | null;
  /** Indeks w bieżącej sekwencji */
  currentIndex: number;
  /** Szacowana łączna liczba pytań */
  estimatedTotalQuestions: number;
  /** Procent postępu (0-100) */
  progressPercent: number;
  /** Kierunek animacji: 1 = dalej, -1 = wstecz */
  direction: 1 | -1;
  /** Czy to ostatnie pytanie w ścieżce */
  isLastQuestion: boolean;
  /** Czy na bieżące pytanie udzielono odpowiedzi */
  hasCurrentAnswer: boolean;
  /** Wszystkie dotychczasowe odpowiedzi */
  answers: QuizAnswers;
  /** Sekwencja pytań (ID) */
  sequence: string[];
}

export interface QuizEngineActions {
  /** Zaznacz odpowiedź na pytanie */
  setAnswer: (questionId: string, answerIds: string[]) => void;
  /** Następne pytanie */
  goNext: () => boolean;
  /** Poprzednie pytanie */
  goBack: () => boolean;
  /** Zbuduj payload do RPC submit */
  buildSubmitPayload: () => QuizSubmissionPayload;
  /** Wczytaj zapisany postęp */
  restoreProgress: (answers: QuizAnswers, index: number) => void;
}

export function useQuizEngine(quizData: QuizData | null): QuizEngineState & QuizEngineActions {
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  // ── Compute sequence — pytania, na które MOŻNA nawigować ──
  // Buduje listę pytań podążając za odpowiedziami użytkownika.
  // Zatrzymuje się na pierwszym pytaniu bez odpowiedzi.
  const sequence = useMemo(() => {
    if (!quizData) return [] as string[];
    return computeSequence(quizData.version.layout_data, answers);
  }, [quizData, answers]);

  // ── Estimated total — algorytm z web app ──
  // Przeliczany przy KAŻDEJ zmianie answers (kluczowe!)
  const estimatedTotal = useMemo(() => {
    if (!quizData?.version?.layout_data) return 0;
    return getPossibleMaxDepth(quizData.version.layout_data, answers);
  }, [quizData, answers]);

  // ── Pochodne wartości ──
  const currentQuestionId = sequence[currentIndex] ?? null;
  const currentQuestion = currentQuestionId && quizData
    ? quizData.questionsMap[currentQuestionId] ?? null
    : null;

  const hasCurrentAnswer = currentQuestionId
    ? (answers[currentQuestionId]?.length ?? 0) > 0
    : false;

  // Ostatnie pytanie = jesteśmy na końcu sekwencji + bieżące pytanie
  // nie ma żadnych paths (jest liściem w drzewie)
  const isLastQuestion = useMemo(() => {
    if (sequence.length === 0) return false;
    if (currentIndex !== sequence.length - 1) return false;
    // Sprawdź czy bieżące pytanie jest liściem (nie ma rozgałęzień)
    if (!quizData) return true;
    const item = findLayoutItem(quizData.version.layout_data, currentQuestionId!);
    return !item?.paths || item.paths.length === 0;
  }, [sequence, currentIndex, quizData, currentQuestionId]);

  const progressPercent = estimatedTotal > 0
    ? Math.round(((currentIndex + 1) / estimatedTotal) * 100)
    : 0;

  // ── Akcje ──

  const setAnswer = useCallback((questionId: string, answerIds: string[]) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answerIds,
    }));
  }, []);

  const goNext = useCallback((): boolean => {
    if (currentIndex >= sequence.length - 1) return false;
    setDirection(1);
    setCurrentIndex((prev) => prev + 1);
    return true;
  }, [currentIndex, sequence.length]);

  const goBack = useCallback((): boolean => {
    if (currentIndex <= 0) return false;
    setDirection(-1);
    setCurrentIndex((prev) => prev - 1);
    return true;
  }, [currentIndex]);

  const restoreProgress = useCallback((savedAnswers: QuizAnswers, savedIndex: number) => {
    setAnswers(savedAnswers);
    setCurrentIndex(savedIndex);
  }, []);

  const buildSubmitPayload = useCallback((): QuizSubmissionPayload => {
    if (!quizData) throw new Error('Quiz data not loaded');

    const submissionAnswers: QuizSubmissionAnswer[] = [];

    for (const questionId of sequence) {
      const selectedIds = answers[questionId];
      if (!selectedIds || selectedIds.length === 0) continue;

      const question = quizData.questionsMap[questionId];
      if (!question) continue;

      // Buduj snapshot — TYLKO wybrane odpowiedzi
      const snapshotAnswers: SnapshotAnswer[] = selectedIds
        .map((answerId) => {
          const answer = question.answers.find((a) => a.id === answerId);
          if (!answer) return null;

          const tags: SnapshotTag[] = answer.tags.map((t) => ({
            tag_slug: t.tag_slug,
            points: t.points,
          }));

          return {
            answer_id: answer.id,
            content: answer.content,
            tags,
          };
        })
        .filter((a): a is SnapshotAnswer => a !== null);

      const snapshot: SnapshotData = {
        question_content: question.content,
        question_type: question.question_type,
        answers: snapshotAnswers,
      };

      submissionAnswers.push({
        question_id: questionId,
        selected_answer_ids: selectedIds,
        snapshot,
      });
    }

    return {
      version_id: quizData.version.id,
      answers: submissionAnswers,
    };
  }, [quizData, sequence, answers]);

  return {
    currentQuestion,
    currentIndex,
    estimatedTotalQuestions: estimatedTotal,
    progressPercent,
    direction,
    isLastQuestion,
    hasCurrentAnswer,
    answers,
    sequence,
    setAnswer,
    goNext,
    goBack,
    buildSubmitPayload,
    restoreProgress,
  };
}

// ─────────────────────────────────────────────────────────────
// Algorytm tree-traversal
// ─────────────────────────────────────────────────────────────

/**
 * Algorytm estimacji z web app — getPossibleMaxDepth
 *
 * Zasada: "Jeśli nie wiem co wybierze user, zakładam najdłuższą drogę"
 *
 * Scenariusz A (pytanie odpowiedziane):
 *   → podążaj TYLKO za wybraną ścieżką (ignoruj inne gałęzie)
 *
 * Scenariusz B (pytanie bez odpowiedzi):
 *   → oblicz głębokość WSZYSTKICH możliwych ścieżek
 *   → weź Math.max() — najdłuższą z nich
 *
 * Dzięki temu mianownik może się zmniejszać (miłe), ale NIGDY
 * nagle nie wzrasta (frustrujące).
 */
function getPossibleMaxDepth(items: LayoutItem[], answers: QuizAnswers): number {
  if (!items || items.length === 0) return 0;

  let maxLength = 0;

  for (const item of items) {
    // 1. Zawsze liczymy obecne pytanie
    maxLength += 1;

    const itemAnswers = answers[item.question_id];

    if (itemAnswers && itemAnswers.length > 0) {
      // SCENARIUSZ A: Pytanie odpowiedziane → idziemy TYLKO obraną ścieżką
      const takenPath = item.paths?.find((p) => itemAnswers.includes(p.answer_id));
      if (takenPath?.children && takenPath.children.length > 0) {
        maxLength += getPossibleMaxDepth(takenPath.children, answers);
      }
    } else {
      // SCENARIUSZ B: Brak odpowiedzi → szukamy najdłuższego możliwego scenariusza
      let maxChild = 0;
      if (item.paths && item.paths.length > 0) {
        for (const path of item.paths) {
          if (path.children && path.children.length > 0) {
            const childDepth = getPossibleMaxDepth(path.children, answers);
            if (childDepth > maxChild) {
              maxChild = childDepth; // Bierzemy TYLKO najdłuższą
            }
          }
        }
      }
      maxLength += maxChild;
    }
  }

  return maxLength;
}

/**
 * Buduje sekwencję pytań do nawigacji.
 * Podąża za odpowiedziami usera, zatrzymuje się na pierwszym
 * pytaniu bez odpowiedzi (to jest bieżące pytanie do rozwiązania).
 */
function computeSequence(
  layoutItems: LayoutItem[],
  answers: QuizAnswers,
): string[] {
  const sequence: string[] = [];

  function traverse(items: LayoutItem[]) {
    for (const item of items) {
      sequence.push(item.question_id);

      const selectedAnswers = answers[item.question_id];

      if (selectedAnswers && selectedAnswers.length > 0) {
        // Odpowiedź istnieje — znajdź pasującą ścieżkę i idź dalej
        const takenPath = item.paths?.find((p) => selectedAnswers.includes(p.answer_id));
        if (takenPath?.children && takenPath.children.length > 0) {
          traverse(takenPath.children);
        }
      } else {
        // Brak odpowiedzi — to jest bieżące pytanie, stop
        return;
      }
    }
  }

  traverse(layoutItems);
  return sequence;
}

/**
 * Pomocnicza — wyszukaj LayoutItem po question_id w drzewie.
 * Używana do sprawdzenia czy pytanie jest liściem (isLastQuestion).
 */
function findLayoutItem(items: LayoutItem[], questionId: string): LayoutItem | null {
  for (const item of items) {
    if (item.question_id === questionId) return item;
    if (item.paths) {
      for (const path of item.paths) {
        if (path.children) {
          const found = findLayoutItem(path.children, questionId);
          if (found) return found;
        }
      }
    }
  }
  return null;
}

