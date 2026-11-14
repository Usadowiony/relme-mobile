import type { ChoiceOption, ChoiceStep, OutcomeVariant } from '../../../../types/modules.types';

// ─────────────────────────────────────────────────────────────
// Ćwiczenia z krokami (Dziennik myśli ABC, Komunikat JA) – logika bez UI.
// Kroki odblokowują się po kolei: krok jest dostępny, gdy wszystkie
// wcześniejsze mają wybraną odpowiedź. W każdym kroku dokładnie jedna
// odpowiedź jest prawidłowa; wynik = wszystkie wybory prawidłowe.
// ─────────────────────────────────────────────────────────────

/** Wybrane odpowiedzi: id kroku → id odpowiedzi. */
export type StepPicks = Record<string, string>;

export type StepStatus = 'done' | 'active' | 'locked';

export function pickedOption(step: ChoiceStep, picks: StepPicks): ChoiceOption | null {
  const id = picks[step.id];
  return step.options.find((o) => o.id === id) ?? null;
}

/** done = wybrano; active = dostępny, bez wyboru; locked = czeka na wcześniejsze kroki. */
export function stepStatuses(steps: ChoiceStep[], picks: StepPicks): StepStatus[] {
  let unlocked = true;
  return steps.map((step) => {
    const done = !!pickedOption(step, picks);
    const status: StepStatus = done ? 'done' : unlocked ? 'active' : 'locked';
    if (!done) unlocked = false;
    return status;
  });
}

export function allAnswered(steps: ChoiceStep[], picks: StepPicks): boolean {
  return steps.every((step) => !!pickedOption(step, picks));
}

export function wrongCount(steps: ChoiceStep[], picks: StepPicks): number {
  return steps.filter((step) => !pickedOption(step, picks)?.is_correct).length;
}

export function stepsVerdict(steps: ChoiceStep[], picks: StepPicks): OutcomeVariant {
  return wrongCount(steps, picks) === 0 ? 'success' : 'failure';
}

/** Same prawidłowe odpowiedzi – stan „rozwiązane” po wznowieniu modułu. */
export function correctStepPicks(steps: ChoiceStep[]): StepPicks {
  const picks: StepPicks = {};
  for (const step of steps) {
    const option = step.options.find((o) => o.is_correct) ?? step.options[0];
    if (option) picks[step.id] = option.id;
  }
  return picks;
}

/** Pierwszy krok bez wyboru (do automatycznego rozwinięcia listy). */
export function firstOpenStep(steps: ChoiceStep[], picks: StepPicks): string | null {
  return steps.find((step) => !pickedOption(step, picks))?.id ?? null;
}
