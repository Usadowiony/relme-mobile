import { supabase } from './supabase';
import type { QuizData, QuizVersion, Question, Answer, AnswerTag, QuizSubmissionPayload } from '../types/quiz.types';

// ─────────────────────────────────────────────────────────────
// RELME Mobile — API quizu (Supabase)
// ─────────────────────────────────────────────────────────────

/**
 * Pobiera aktualnie opublikowany quiz (status = 'live').
 *
 * Od T5.3 wersja zawiera zamrożoną treść (`content`): pytania, odpowiedzi
 * i punktację z chwili zapisania wersji. Dlatego wystarcza jedno zapytanie,
 * a edycje biblioteki pytań w panelu admina nie trafiają do użytkowników,
 * dopóki admin nie opublikuje nowej wersji.
 *
 * Zwraca QuizData lub null jeśli brak opublikowanego quizu.
 */
export async function fetchPublishedQuiz(): Promise<QuizData | null> {
  const { data: versionData, error: versionError } = await supabase
    .from('quiz_versions')
    .select('id, name, status, layout_data, content, question_count, published_at')
    .eq('status', 'live')
    .single();

  if (versionError || !versionData) {
    console.warn('[QuizAPI] Brak opublikowanego quizu:', versionError?.message);
    return null;
  }

  const version = versionData as QuizVersion;
  const questionIds = extractQuestionIds(version.layout_data);

  if (questionIds.length === 0) {
    console.warn('[QuizAPI] layout_data nie zawiera pytań');
    return null;
  }

  // ── Mapuj zamrożoną treść do płaskiej struktury ──
  const questionsMap: Record<string, Question> = {};

  for (const id of questionIds) {
    const raw = version.content?.questions?.[id];
    if (!raw) {
      console.warn('[QuizAPI] Brak pytania w treści wersji:', id);
      continue;
    }

    const answers: Answer[] = raw.answers.map(a => ({
      id: a.id,
      question_id: raw.id,
      content: a.content,
      tags: a.tags.map((t): AnswerTag => ({
        tag_id: t.tag_id,
        tag_slug: t.tag_slug,
        points: t.points,
      })),
    }));

    questionsMap[raw.id] = {
      id: raw.id,
      content: raw.content,
      question_type: raw.question_type,
      media_id: null,
      media_assets: raw.media_url ? { file_url: raw.media_url } : null,
      answers,
    };
  }

  return { version, questionsMap };
}

/**
 * Wysyła wynik quizu przez gotowe RPC.
 * Procedura automatycznie:
 * - sprawdza odpowiedzi względem zamrożonej wersji quizu i sama liczy wynik
 *   (od T5.3 przesłany `snapshot` jest ignorowany — punkty bierze z bazy)
 * - zapisuje do quiz_submissions + submission_answers
 * - ustawia quiz_completed = true w user_quiz_status
 */
export async function submitQuizResult(payload: QuizSubmissionPayload): Promise<{ success: boolean; error?: string }> {
  const { error } = await supabase.rpc('submit_quiz_result_rpc', {
    payload,
  });

  if (error) {
    console.error('[QuizAPI] Błąd submit_quiz_result_rpc:', error.message);
    return { success: false, error: error.message };
  }

  console.log('[QuizAPI] ✅ Wynik quizu zapisany');
  return { success: true };
}

// ── Helpers ──

/** Rekurencyjnie wyciąga unikalne question_id z drzewa layout_data */
function extractQuestionIds(items: any[]): string[] {
  const ids = new Set<string>();

  function traverse(nodes: any[]) {
    for (const node of nodes) {
      if (node.question_id) {
        ids.add(node.question_id);
      }
      if (Array.isArray(node.paths)) {
        for (const path of node.paths) {
          if (Array.isArray(path.children)) {
            traverse(path.children);
          }
        }
      }
    }
  }

  traverse(items);
  return Array.from(ids);
}
