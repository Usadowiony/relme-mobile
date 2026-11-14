import type {
  OutcomeVariant,
  PatternFlag,
  PatternFlagKind,
} from '../../../../types/modules.types';

// ─────────────────────────────────────────────────────────────
// „Detektor wzorców” (exercise-pattern-detector) – logika bez UI.
//
// Flagi z panelu to zakresy znaków [start, end) w treści wypowiedzi.
// Treść dzielimy na FRAGMENTY: każda flaga + neutralny tekst między
// flagami (jak patternSegments w relme-web/src/utils/patternFlags.ts).
// Każdy fragment da się oznaczyć – tap przełącza: brak → red → green → brak
// (decyzja autora 14.11.2026). Oznaczenie neutralnego fragmentu to błąd.
// „Sprawdź odpowiedź” jest aktywne, gdy liczba oznaczeń red i green zgadza
// się z liczbą flag każdego rodzaju (można oznaczyć więcej – wtedy nieaktywne).
// Wynik: dobrze = każde oznaczenie trafia flagę tego samego rodzaju.
// ─────────────────────────────────────────────────────────────

export type PatternFragment = {
  /** Klucz oznaczenia: pozycja początku w treści (stała dla danej wersji). */
  key: string;
  text: string;
  /** null = neutralny fragment („pudło”). */
  flag: PatternFlag | null;
};

/** Element treści: fragment do oznaczenia albo sam odstęp między nimi. */
export type PatternPiece = { fragment: PatternFragment } | { space: string };

/** Oznaczenia użytkownika: klucz fragmentu → rodzaj. */
export type PatternMarks = Record<string, PatternFlagKind>;

export type KindCounts = Record<PatternFlagKind, number>;

export const FLAG_KINDS: PatternFlagKind[] = ['red', 'green'];

/**
 * Treść jako lista fragmentów i odstępów w kolejności czytania. Neutralny
 * tekst traci białe znaki na brzegach (stają się zwykłym odstępem), więc
 * podświetlenie obejmuje tylko słowa. Flagi są już przycięte przez panel.
 */
export function patternPieces(text: string, flags: PatternFlag[]): PatternPiece[] {
  const pieces: PatternPiece[] = [];
  const pushNeutral = (start: number, end: number) => {
    const raw = text.slice(start, end);
    const lead = raw.length - raw.trimStart().length;
    const body = raw.trim();
    if (!body) {
      if (raw) pieces.push({ space: raw });
      return;
    }
    if (lead) pieces.push({ space: raw.slice(0, lead) });
    pieces.push({ fragment: { key: String(start + lead), text: body, flag: null } });
    const trail = raw.slice(lead + body.length);
    if (trail) pieces.push({ space: trail });
  };

  let pos = 0;
  for (const flag of [...flags].sort((a, b) => a.start - b.start)) {
    if (flag.start < pos || flag.end <= flag.start) continue; // uszkodzona flaga – pomiń
    if (flag.start > pos) pushNeutral(pos, flag.start);
    pieces.push({
      fragment: { key: String(flag.start), text: text.slice(flag.start, flag.end), flag },
    });
    pos = flag.end;
  }
  if (pos < text.length) pushNeutral(pos, text.length);
  return pieces;
}

export function patternFragments(pieces: PatternPiece[]): PatternFragment[] {
  return pieces.flatMap((p) => ('fragment' in p ? [p.fragment] : []));
}

/** Kolejny stan po tapnięciu: brak → red → green → brak. */
export function nextMark(current: PatternFlagKind | undefined): PatternFlagKind | undefined {
  if (!current) return 'red';
  if (current === 'red') return 'green';
  return undefined;
}

export function toggleMark(marks: PatternMarks, key: string): PatternMarks {
  const next = { ...marks };
  const kind = nextMark(marks[key]);
  if (kind) next[key] = kind;
  else delete next[key];
  return next;
}

/** Ile flag każdego rodzaju jest w ćwiczeniu. */
export function requiredCounts(flags: PatternFlag[]): KindCounts {
  return {
    red: flags.filter((f) => f.kind === 'red').length,
    green: flags.filter((f) => f.kind === 'green').length,
  };
}

/** Ile fragmentów użytkownik oznaczył każdym rodzajem. */
export function markedCounts(marks: PatternMarks): KindCounts {
  const kinds = Object.values(marks);
  return {
    red: kinds.filter((k) => k === 'red').length,
    green: kinds.filter((k) => k === 'green').length,
  };
}

export function canCheck(marks: PatternMarks, required: KindCounts): boolean {
  const marked = markedCounts(marks);
  return marked.red === required.red && marked.green === required.green;
}

/** Oznaczenie trafione: fragment jest flagą tego samego rodzaju. */
export function isMarkCorrect(fragment: PatternFragment, kind: PatternFlagKind | undefined): boolean {
  return !!kind && fragment.flag?.kind === kind;
}

/** Liczba błędnych oznaczeń (neutralny fragment albo zły rodzaj). */
export function wrongMarks(fragments: PatternFragment[], marks: PatternMarks): number {
  return fragments.filter((f) => marks[f.key] && !isMarkCorrect(f, marks[f.key])).length;
}

/**
 * Dobrze = każda flaga oznaczona swoim rodzajem i nic poza nimi. Przy
 * zgodnych licznikach (warunek sprawdzenia) wystarczy brak błędnych oznaczeń.
 */
export function patternVerdict(fragments: PatternFragment[], marks: PatternMarks): OutcomeVariant {
  const allFound = fragments.every((f) => !f.flag || marks[f.key] === f.flag.kind);
  return allFound && wrongMarks(fragments, marks) === 0 ? 'success' : 'failure';
}

/** Prawidłowe oznaczenia – stan „rozwiązane” i podświetlenia w wyjaśnieniu. */
export function correctMarks(fragments: PatternFragment[]): PatternMarks {
  const marks: PatternMarks = {};
  for (const f of fragments) if (f.flag) marks[f.key] = f.flag.kind;
  return marks;
}

// ── Teksty ──────────────────────────────────────────────────

/** Odmiana: 1 / 2–4 (bez 12–14) / reszta. */
function plural(n: number, one: string, few: string, many: string): string {
  if (n === 1) return one;
  const few_ = n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14);
  return few_ ? few : many;
}

/**
 * Polecenie nad wypowiedzią, np. „Znajdź 2 sygnały ostrzegawcze (red flags)”
 * (Figma), „Znajdź 1 pozytywny sygnał (green flag)” albo przy obu rodzajach
 * „Znajdź 2 sygnały ostrzegawcze i 1 pozytywny”.
 */
export function taskText({ red, green }: KindCounts): string {
  const redText = `${red} ${plural(red, 'sygnał ostrzegawczy', 'sygnały ostrzegawcze', 'sygnałów ostrzegawczych')}`;
  if (red && green) {
    return `Znajdź ${redText} i ${green} ${plural(green, 'pozytywny', 'pozytywne', 'pozytywnych')}`;
  }
  if (green) {
    const greenText = plural(green, 'pozytywny sygnał', 'pozytywne sygnały', 'pozytywnych sygnałów');
    return `Znajdź ${green} ${greenText} (${green === 1 ? 'green flag' : 'green flags'})`;
  }
  return `Znajdź ${redText} (${red === 1 ? 'red flag' : 'red flags'})`;
}

/** Pasek wyniku nad przyciskami. */
export function resultSummary(wrong: number): string {
  if (wrong === 0) return 'Wszystkie sygnały oznaczone poprawnie.';
  return `Błędnie oznaczono ${wrong} ${plural(wrong, 'fragment', 'fragmenty', 'fragmentów')}.`;
}

/**
 * Cytat flagi w wyjaśnieniu (Figma: “Mój były partner był wariatem i niczego
 * nie rozumiał...”): wielka litera na początku, urwane zdanie (kończy się
 * przecinkiem, średnikiem…) dostaje wielokropek.
 */
export function flagQuote(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  const capital = trimmed[0].toLocaleUpperCase('pl-PL') + trimmed.slice(1);
  const cut = capital.replace(/[,;:–—-]+$/, '');
  return cut !== capital ? `${cut.trimEnd()}...` : capital;
}
