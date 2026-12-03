import type { BlockType } from '../../../types/modules.types';

// ─────────────────────────────────────────────────────────────
// Krótki opis bloku dla użytkownika – tekst po kropce nad paskiem
// postępu: „ETAP 4 • ROZMOWA”. Jeden wpis na każdy typ bloku.
// ─────────────────────────────────────────────────────────────

export const BLOCK_LABELS: Record<BlockType, string> = {
  'exercise-messenger': 'Rozmowa',
  'knowledge-behavioral-contrast': 'Przypomnienie',
  'exercise-poll': 'Opinia społeczności',
  'exercise-thought-record': 'Dziennik myśli',
  'exercise-i-message': 'Komunikat JA',
  'exercise-pattern-detector': 'Detektor wzorców',
  'exercise-quiz': 'Quiz',
  'knowledge-view': 'Dawka wiedzy',
  'exercise-open-question': 'Pytanie dla Ciebie',
};

/** Typ spoza kontraktu (np. nowszy blok z panelu) dostaje ogólny opis. */
export function blockLabel(type: string): string {
  return BLOCK_LABELS[type as BlockType] ?? 'Ćwiczenie';
}
