import { FRAGMENT_MAX, SENTENCES_MAX } from '../types/diary.types';

// ─────────────────────────────────────────────────────────────
// Wycinek z kilku sąsiednich zdań strony (do 4). Zdania jednego akapitu
// łączy spacja, kolejny akapit zaczyna się od nowej linii.
// Jedno zdanie należy najwyżej do jednego wycinka.
// ─────────────────────────────────────────────────────────────

export type PageSentence = { text: string; paragraph: number };
export type SentenceRange = { from: number; to: number };

/** Tekst zdań od `from` do `to` włącznie. */
export function fragmentOf(sentences: PageSentence[], { from, to }: SentenceRange): string {
  let out = '';
  for (let i = from; i <= to; i++) {
    if (i > from) out += sentences[i].paragraph === sentences[i - 1].paragraph ? ' ' : '\n';
    out += sentences[i].text;
  }
  return out;
}

/** Dla każdego zdania: tekst wycinka, do którego należy (null = wolne). */
export function savedFragments(sentences: PageSentence[], saved: ReadonlySet<string>): (string | null)[] {
  const result: (string | null)[] = sentences.map(() => null);
  if (saved.size === 0) return result;
  for (let from = 0; from < sentences.length; from++) {
    for (let to = from; to < Math.min(sentences.length, from + SENTENCES_MAX); to++) {
      const fragment = fragmentOf(sentences, { from, to });
      if (saved.has(fragment)) for (let i = from; i <= to; i++) result[i] = fragment;
    }
  }
  return result;
}

/**
 * Zaznaczenie od przytrzymanego zdania w stronę palca. Zatrzymuje się na
 * 4 zdaniach, na limicie długości i przed zdaniem, które jest już wycinkiem.
 */
export function selectRange(
  sentences: PageSentence[],
  taken: (string | null)[],
  anchor: number,
  finger: number,
): SentenceRange {
  const step = finger < anchor ? -1 : 1;
  let range = { from: anchor, to: anchor };
  for (let i = anchor; i !== finger; ) {
    i += step;
    const next = step > 0 ? { from: anchor, to: i } : { from: i, to: anchor };
    if (taken[i] !== null || next.to - next.from >= SENTENCES_MAX) break;
    if (fragmentOf(sentences, next).length > FRAGMENT_MAX) break;
    range = next;
  }
  return range;
}
