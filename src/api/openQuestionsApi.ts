import { supabase } from './supabase';
import type { OpenQuestionState, ThenNow } from '../types/openQuestions.types';

// ─────────────────────────────────────────────────────────────
// Pytania otwarte (T8.2). Odpowiedzi są prywatne: tabele nie mają
// żadnego bezpośredniego dostępu, wszystko idzie przez RPC, a pierwsza
// odpowiedź wraca do telefonu dopiero po odblokowaniu porównania.
// ─────────────────────────────────────────────────────────────

/** Treść pytania i stan użytkownika w tym module. */
export async function fetchOpenQuestion(moduleId: string, viewId: string): Promise<OpenQuestionState> {
  const { data, error } = await supabase.rpc('get_open_question', { p_module_id: moduleId, p_view_id: viewId });
  if (error) throw error;
  return data as OpenQuestionState;
}

/** Zapis odpowiedzi albo jej poprawki. Ponowienie po zerwanym połączeniu jest bezpieczne. */
export async function saveOpenAnswer(moduleId: string, viewId: string, answer: string): Promise<OpenQuestionState> {
  const { data, error } = await supabase.rpc('save_open_answer', {
    p_module_id: moduleId,
    p_view_id: viewId,
    p_answer: answer.trim(),
  });
  if (error) throw error;
  return data as OpenQuestionState;
}

/** Wszystkie porównania: do uzupełnienia na początku, potem najnowsze. */
export async function fetchMyThenNow(): Promise<ThenNow[]> {
  const { data, error } = await supabase.rpc('get_my_then_now');
  if (error) throw error;
  return Array.isArray(data) ? (data as ThenNow[]) : [];
}

/** „Co się zmieniło?” – zapis i późniejsza poprawka. */
export async function saveThenNow(questionId: string, changeText: string): Promise<ThenNow> {
  const { data, error } = await supabase.rpc('save_then_now', {
    p_question_id: questionId,
    p_change_text: changeText.trim(),
  });
  if (error) throw error;
  return data as ThenNow;
}
