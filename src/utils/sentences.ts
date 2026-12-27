// ─────────────────────────────────────────────────────────────
// Podział akapitu na zdania (wycinki: przytrzymanie całego zdania).
// Zdanie kończy . ! ? albo … (z ewentualnym cudzysłowem lub nawiasem),
// gdy dalej jest spacja i coś, co wygląda na początek zdania.
// Typowe skróty („np.”, „m.in.”) i numery („1.”) nie kończą zdania.
// ─────────────────────────────────────────────────────────────

const ABBREVIATIONS = new Set([
  'np', 'tzn', 'tj', 'tzw', 'm.in', 'dr', 'prof', 'mgr', 'ul', 'św', 'wg', 'godz',
  'str', 'nr', 'ww', 'por', 'zob', 'cd', 'ang', 'łac',
]);

const isEnd = (ch: string) => ch === '.' || ch === '!' || ch === '?' || ch === '…';
const isCloser = (ch: string) => '”"»’)]'.includes(ch);
const isSpace = (ch: string) => /\s/.test(ch);
const isLetterOrDigit = (ch: string) => /[0-9]/.test(ch) || ch.toLowerCase() !== ch.toUpperCase();
/** Znaki, którymi zdanie może się zaczynać przed pierwszym słowem. */
const isOpener = (ch: string) => '„"«‘([–—-'.includes(ch) || isSpace(ch);

/** Czy po tym miejscu zaczyna się nowe zdanie (wielka litera albo cyfra). */
function startsSentence(text: string, from: number): boolean {
  let i = from;
  while (i < text.length && isOpener(text[i])) i++;
  if (i >= text.length) return false;
  const ch = text[i];
  return /[0-9]/.test(ch) || (ch.toLowerCase() !== ch.toUpperCase() && ch === ch.toUpperCase());
}

/** Słowo tuż przed kropką („np”, „m.in”, „1”). */
function wordBefore(text: string, dot: number, from: number): string {
  let i = dot;
  while (i > from && (isLetterOrDigit(text[i - 1]) || text[i - 1] === '.')) i--;
  return text.slice(i, dot);
}

/** Przedziały [od, do) kolejnych zdań; „do” nie obejmuje spacji po zdaniu. */
export function sentenceRanges(text: string): { from: number; to: number }[] {
  const ranges: { from: number; to: number }[] = [];
  const skipSpaces = (i: number) => {
    while (i < text.length && isSpace(text[i])) i++;
    return i;
  };

  let from = skipSpaces(0);
  let i = from;
  while (i < text.length) {
    if (!isEnd(text[i])) {
      i++;
      continue;
    }
    const first = i;
    while (i < text.length && isEnd(text[i])) i++;
    const single = i - first === 1 && text[first] === '.';
    const word = wordBefore(text, first, from);
    while (i < text.length && isCloser(text[i])) i++;
    if (i >= text.length || !isSpace(text[i]) || !startsSentence(text, i)) continue;
    if (single && ABBREVIATIONS.has(word.toLowerCase())) continue;
    // Sam numer na początku zdania, np. „1. Nazwij emocję.”
    if (single && /^[0-9]+$/.test(word) && from + word.length === first) continue;
    ranges.push({ from, to: i });
    from = skipSpaces(i);
    i = from;
  }
  const end = text.trimEnd().length;
  if (from < end) ranges.push({ from, to: end });
  return ranges;
}
