import type { Callout, CalloutVariant } from '../../../../types/modules.types';

// ─────────────────────────────────────────────────────────────
// Odczyt widżetu z danych modułu. Opublikowane wersje są zamrożone, więc
// mogą mieć jeszcze stare kształty sprzed 14.11.2026:
//   Messenger { kind: 'remember' | 'golden_rule', title, text },
//   { title, text }, { title, lead, text } (lead → pogrubiony 1. akapit).
// Tytuł nie jest już daną – wynika z wariantu (CALLOUT_TITLES).
// KOPIA logiki normalizeCallout z relme-web/src/utils/moduleFlow.ts.
// ─────────────────────────────────────────────────────────────

export const CALLOUT_VARIANTS: readonly CalloutVariant[] = ['remember', 'info', 'golden'];

/** Stałe tytuły widżetów (nieedytowalne, decyzja autora 14.11.2026). */
export const CALLOUT_TITLES: Record<CalloutVariant, string> = {
  remember: 'Zapamiętaj',
  info: 'Warto wiedzieć',
  golden: 'Złota zasada',
};

export function readCallout(raw: unknown, fallback: CalloutVariant = 'remember'): Callout | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as { variant?: unknown; kind?: unknown; lead?: unknown; text?: unknown };
  const variant: CalloutVariant = CALLOUT_VARIANTS.includes(r.variant as CalloutVariant)
    ? (r.variant as CalloutVariant)
    : r.kind === 'golden_rule'
      ? 'golden'
      : r.kind === 'remember'
        ? 'remember'
        : fallback;
  const text = typeof r.text === 'string' ? r.text : '';
  const lead = typeof r.lead === 'string' ? r.lead.replace(/\*\*/g, '').trim() : '';
  return { variant, text: lead ? `**${lead}**${text.trim() ? `\n${text}` : ''}` : text };
}
