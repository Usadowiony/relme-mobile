import type { ChoiceStep } from '../../../../types/modules.types';
import { pickedOption, type StepPicks } from '../steps';

// ─────────────────────────────────────────────────────────────
// Składanie „Treści odpowiedzi” z wybranych odpowiedzi kroków NVC.
// composeIMessage – KOPIA 1:1 z relme-web/src/utils/moduleFlow.ts
// (panel pokazuje adminowi tę samą wiadomość z prawidłowych odpowiedzi).
// ─────────────────────────────────────────────────────────────

/**
 * Builds the "Treść odpowiedzi" message from picked answers: labels lose
 * their leading/trailing "…" and are joined with ", " — or ". " when the next
 * part starts with a capital letter (e.g. the request "Czy możemy…").
 */
export function composeIMessage(labels: string[]): string {
  const parts = labels.map(l => l.trim().replace(/^[\s.…]+|[\s.…]+$/g, '')).filter(Boolean)
  let out = ''
  parts.forEach((part, i) => {
    if (i === 0) out = part.charAt(0).toUpperCase() + part.slice(1)
    else if (/^\p{Lu}/u.test(part)) out += `${/[.?!]$/.test(out) ? '' : '.'} ${part}`
    else out += `${/[,;]$/.test(out) ? '' : ','} ${part}`
  })
  return out && !/[.?!]$/.test(out) ? `${out}.` : out
}

/** Wiadomość z dotychczas wybranych odpowiedzi (w kolejności kroków). */
export function pickedMessage(steps: ChoiceStep[], picks: StepPicks): string {
  return composeIMessage(steps.map((s) => pickedOption(s, picks)?.label ?? ''));
}

/** Wiadomość z prawidłowych odpowiedzi („Tak mogła brzmieć Twoja odpowiedź”). */
export function correctMessage(steps: ChoiceStep[]): string {
  return composeIMessage(steps.map((s) => s.options.find((o) => o.is_correct)?.label ?? ''));
}
