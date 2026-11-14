import type {
  ExerciseMessengerConfig,
  MessengerNode,
  MessengerOption,
  OutcomeVariant,
  TextBlock,
} from '../../../../types/modules.types';

// ─────────────────────────────────────────────────────────────
// Logika Messengera bez UI: przejście drzewa rozmowy po wysłanych
// odpowiedziach, werdykt i nagłówek wyniku. (Tekst „Wybrano…” –
// answersSummary w shared/ResultBanner.)
// ─────────────────────────────────────────────────────────────

/** Jeden wybór w rozmowie: węzeł (wiadomość rozmówcy) + wysłana odpowiedź. */
export type MessengerTurn = { node: MessengerNode; option: MessengerOption };

/**
 * Rozmowa wg wysłanych odpowiedzi (id opcji po kolei). `current` to węzeł po
 * ostatnim wyborze: ma opcje = rozmowa trwa, brak opcji = koniec rozmowy.
 * Nieznane id (nie powinno się zdarzyć – wersje są niezmienne) ucina ścieżkę.
 */
export function walkConversation(root: MessengerNode, picks: string[]) {
  const turns: MessengerTurn[] = [];
  let current = root;
  for (const id of picks) {
    const option = current.options.find((o) => o.id === id);
    if (!option) break;
    turns.push({ node: current, option });
    current = option.next;
  }
  return { turns, current };
}

/** Ścieżka samych prawidłowych odpowiedzi – stan „rozwiązane” po wznowieniu modułu. */
export function correctPicks(root: MessengerNode): string[] {
  const picks: string[] = [];
  let node = root;
  while (node.options.length > 0) {
    const option = node.options.find((o) => o.is_correct) ?? node.options[0];
    picks.push(option.id);
    node = option.next;
  }
  return picks;
}

export function verdictOf(turns: MessengerTurn[]): OutcomeVariant {
  return turns.every((t) => t.option.is_correct) ? 'success' : 'failure';
}

// Wersje opublikowane przed dodaniem `result` (T6) nie mają tego pola.
const DEFAULT_RESULT: Record<OutcomeVariant, TextBlock> = {
  success: { title: 'To były dobre odpowiedzi', body: '' },
  failure: { title: 'To nie były najlepsze odpowiedzi', body: '' },
};

/** Nagłówek ekranu wyjaśnienia dla werdyktu. */
export function resultHeader(config: ExerciseMessengerConfig, verdict: OutcomeVariant): TextBlock {
  return (config as Partial<ExerciseMessengerConfig>).result?.[verdict] ?? DEFAULT_RESULT[verdict];
}
