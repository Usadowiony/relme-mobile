// ─────────────────────────────────────────────────────────────
// Pytania otwarte i „wtedy i teraz” (T8.2): kształty danych z RPC
// get_open_question, save_open_answer, get_my_then_now, save_then_now
// (relme-web/supabase/02_functions.sql).
// ─────────────────────────────────────────────────────────────

/** Długość odpowiedzi i opisu zmiany (tak samo pilnuje baza). */
export const OPEN_TEXT_MIN = 3;
export const OPEN_TEXT_MAX = 1000;

export function isOpenTextValid(text: string): boolean {
  // Znaki liczone jak w bazie (emoji = jeden znak).
  const length = [...text.trim()].length;
  return length >= OPEN_TEXT_MIN && length <= OPEN_TEXT_MAX;
}

export type ThenNowAnswer = {
  answer: string;
  module_title: string;
  /** Data odpowiedzi (ISO). */
  at: string;
};

/** Porównanie dwóch odpowiedzi na to samo pytanie. */
export type ThenNow = {
  question_id: string;
  question: string;
  /** „Co się zmieniło?”; null = jeszcze do uzupełnienia. */
  change_text: string | null;
  unlocked_at: string;
  then: ThenNowAnswer;
  now: ThenNowAnswer;
};

/** Stan pytania w jednym module. */
export type OpenQuestionState = {
  question_id: string;
  question: string;
  /** Czy w tym module padła już odpowiedź. */
  answered: boolean;
  /** null = brak odpowiedzi albo odpowiedź jest schowana. */
  answer: string | null;
  can_write: boolean;
  /** Czy na ścieżce zapytamy o to jeszcze raz. */
  comes_back: boolean;
  /** Porównanie – dopiero po drugiej odpowiedzi. */
  then_now: ThenNow | null;
};
