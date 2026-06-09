import { supabase } from './supabase';
import type { QuizData, QuizVersion, Question, Answer, AnswerTag, QuizSubmissionPayload } from '../types/quiz.types';

// ─────────────────────────────────────────────────────────────
// RELME Mobile — API quizu (Supabase)
// ─────────────────────────────────────────────────────────────

/**
 * Pobiera aktualnie opublikowany quiz (status = 'live').
 *
 * Wykonuje dwa zapytania:
 * 1. quiz_versions WHERE status = 'live'
 * 2. questions + answers + answer_tags + tags dla pytań z layout_data
 *
 * Zwraca QuizData lub null jeśli brak opublikowanego quizu.
 */
export async function fetchPublishedQuiz(): Promise<QuizData | null> {
  // ── 1. Pobierz wersję live ──
  const { data: versionData, error: versionError } = await supabase
    .from('quiz_versions')
    .select('id, name, status, layout_data, question_count, published_at')
    .eq('status', 'live')
    .single();

  if (versionError || !versionData) {
    console.warn('[QuizAPI] Brak opublikowanego quizu:', versionError?.message);
    return null;
  }

  const version = versionData as QuizVersion;

  // ── 2. Wyciągnij unikalne question_id z layout_data ──
  const questionIds = extractQuestionIds(version.layout_data);

  if (questionIds.length === 0) {
    console.warn('[QuizAPI] layout_data nie zawiera pytań');
    return null;
  }

  // ── 3. Pobierz pytania z odpowiedziami i tagami ──
  // Hint !question_id — tabela answers ma wiele FK do questions
  // (question_id + next_question_id/target_path_id), PostgREST wymaga disambiguation
  const { data: questionsData, error: questionsError } = await supabase
    .from('questions')
    .select(`
      id,
      content,
      question_type,
      media_id,
      media_assets (
        file_url
      ),
      answers!question_id (
        id,
        question_id,
        content,
        answer_tags (
          tag_id,
          points,
          tags (
            slug
          )
        )
      )
    `)
    .in('id', questionIds);

  if (questionsError) {
    console.error('[QuizAPI] Błąd pobierania pytań:', questionsError.message);
    return null;
  }

  // ── 4. Mapuj do płaskiej struktury ──
  const questionsMap: Record<string, Question> = {};

  for (const raw of (questionsData ?? [])) {
    const answers: Answer[] = (raw.answers ?? []).map((a: any) => ({
      id: a.id,
      question_id: a.question_id,
      content: a.content,
      tags: (a.answer_tags ?? []).map((at: any): AnswerTag => ({
        tag_id: at.tag_id,
        tag_slug: at.tags?.slug ?? '',
        points: at.points,
      })),
    }));

    if (raw.media_assets) {
      console.log('[QuizAPI] raw.media_assets dla', raw.id, ':', JSON.stringify(raw.media_assets));
    }

    questionsMap[raw.id] = {
      id: raw.id,
      content: raw.content,
      question_type: raw.question_type,
      media_id: raw.media_id,
      media_assets: raw.media_assets,
      answers,
    };
  }

  return { version, questionsMap };
}

/**
 * Wysyła wynik quizu przez gotowe RPC.
 * Procedura automatycznie:
 * - zapisuje do quiz_submissions + submission_answers
 * - ustawia quiz_completed = true w profilu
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
