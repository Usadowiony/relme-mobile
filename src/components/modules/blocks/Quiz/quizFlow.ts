import type { OutcomeVariant, QuizOption } from '../../../../types/modules.types';

// ─────────────────────────────────────────────────────────────
// Quiz (exercise-quiz) – logika bez UI. Decyzje autora 14.11.2026:
// - poprawnych odpowiedzi jest N (1+); można zaznaczyć najwyżej N,
//   tap zaznacza / odznacza; przy N = 1 tap w inną odpowiedź przenosi wybór;
// - „Sprawdź odpowiedź” aktywne przy dokładnie N zaznaczonych;
// - dobrze = zaznaczony zbiór równa się zbiorowi poprawnych.
// ─────────────────────────────────────────────────────────────

/** Zaznaczone odpowiedzi (id) w kolejności zaznaczania. */
export type QuizPicks = string[];

export function correctCount(options: QuizOption[]): number {
  return options.filter((o) => o.is_correct).length;
}

export function togglePick(picks: QuizPicks, id: string, limit: number): QuizPicks {
  if (picks.includes(id)) return picks.filter((p) => p !== id);
  if (limit <= 1) return [id];
  if (picks.length >= limit) return picks; // limit osiągnięty – najpierw odznacz
  return [...picks, id];
}

export function canCheck(picks: QuizPicks, limit: number): boolean {
  return limit > 0 && picks.length === limit;
}

export function wrongPicks(options: QuizOption[], picks: QuizPicks): number {
  return options.filter((o) => picks.includes(o.id) && !o.is_correct).length;
}

export function quizVerdict(options: QuizOption[], picks: QuizPicks): OutcomeVariant {
  const allCorrect = options.every((o) => o.is_correct === picks.includes(o.id));
  return allCorrect ? 'success' : 'failure';
}

export function correctPicks(options: QuizOption[]): QuizPicks {
  return options.filter((o) => o.is_correct).map((o) => o.id);
}

const COUNT_WORDS: Record<number, string> = { 2: 'dwie', 3: 'trzy', 4: 'cztery', 5: 'pięć' };

/** Napis pod pytaniem (tylko przy wielu poprawnych): „Poprawne są dwie odpowiedzi”. */
export function correctCountHint(count: number): string | null {
  if (count <= 1) return null;
  const word = COUNT_WORDS[count] ?? String(count);
  return count <= 4 ? `Poprawne są ${word} odpowiedzi` : `Poprawnych jest ${word} odpowiedzi`;
}

/** Nagłówek wyjaśnienia (kontrakt: „Dlaczego Twoja odpowiedź była poprawna?” / „…niepoprawna?”). */
export function explanationTitle(verdict: OutcomeVariant, count: number): string {
  if (count > 1) {
    return verdict === 'success'
      ? 'Dlaczego Twoje odpowiedzi były poprawne?'
      : 'Dlaczego Twoje odpowiedzi były niepoprawne?';
  }
  return verdict === 'success'
    ? 'Dlaczego Twoja odpowiedź była poprawna?'
    : 'Dlaczego Twoja odpowiedź była niepoprawna?';
}
