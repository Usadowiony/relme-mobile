import type { KnowledgeElement } from '../../../../types/modules.types';
import { richToPlain } from '../../../../utils/richText';

// ─────────────────────────────────────────────────────────────
// Logika „Widoku wiedzy” (bez UI).
// elementGap – KOPIA 1:1 z relme-web knowledge-view/theme.ts.
// ─────────────────────────────────────────────────────────────

const BOXED: KnowledgeElement['type'][] = ['list', 'steps', 'callout', 'chat-example'];

/** Odstęp nad `next` (pt): 16; 26 przy liście / krokach / widżecie / rozmowie; po nagłówku z ikoną zawsze 16. */
export function elementGap(prev: KnowledgeElement, next: KnowledgeElement): number {
  if (prev.type === 'section-title') return 16;
  return BOXED.includes(prev.type) || BOXED.includes(next.type) ? 26 : 16;
}

const KNOWN_TYPES: readonly string[] = [
  'heading',
  'paragraph',
  'image-text',
  'section-title',
  'list',
  'steps',
  'callout',
  'chat-example',
];

/**
 * Elementy do wyświetlenia. Opublikowane wersje są zamrożone, więc mogą mieć
 * pierwsze szkice z panelu (14.11.2026): `checklist` (= lista z ptaszkami),
 * nagłówek H3 (= H2). Nieznane typy pomijamy.
 */
export function readElements(raw: unknown): KnowledgeElement[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((el) => {
      const r = el as { type?: string; level?: number } | null;
      if (r?.type === 'checklist') return { ...r, type: 'list', marker: 'check' };
      if (r?.type === 'heading' && r.level === 3) return { ...r, level: 2 };
      return r;
    })
    .filter((el): el is KnowledgeElement => !!el && KNOWN_TYPES.includes((el as { type?: string }).type ?? ''));
}

const filled = (text: string | undefined) => richToPlain(text ?? '').trim().length > 0;

/**
 * Element bez treści (panel nie wymaga pól) – pomijamy go, żeby nie zostawiał
 * pustego odstępu. Tekst z grafiką zostaje zawsze (pole grafiki jest treścią).
 */
export function isEmptyElement(el: KnowledgeElement): boolean {
  switch (el.type) {
    case 'heading':
    case 'paragraph':
    case 'section-title':
    case 'callout':
      return !filled(el.text);
    case 'image-text':
      return false;
    case 'list':
      return !(el.items ?? []).some(filled);
    case 'steps':
      return !(el.steps ?? []).some((s) => s.title.trim() || s.text.trim());
    case 'chat-example':
      return !el.message?.trim() && !el.reply?.trim();
  }
}
