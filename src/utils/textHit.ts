// ─────────────────────────────────────────────────────────────
// W którą literę akapitu trafił palec. React Native podaje położenie
// linii, ale nie liter – miejsce w linii szacujemy z szerokości znaków.
// Do wskazania zdania wystarcza (dokładność ok. 1–2 liter).
// ─────────────────────────────────────────────────────────────

export type TextLine = { text: string; x: number; y: number; width: number; height: number };

const NARROW = ` .,:;!|'iIjlł„”"()[]`;

/** Przybliżona szerokość znaku względem przeciętnej litery. */
function weight(ch: string): number {
  if (NARROW.includes(ch)) return 0.5;
  if ('ftr-'.includes(ch)) return 0.65;
  if ('mwMW…—–'.includes(ch)) return 1.5;
  if (ch !== ch.toLowerCase()) return 1.2;
  return 1;
}

/** Indeks litery w `full` pod punktem (x, y) liczonym od rogu akapitu. */
export function charIndexAt(full: string, lines: TextLine[], x: number, y: number): number {
  let start = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const text = line.text.trim();
    // Linie idą po kolei; spacje na ich końcach bywają obcięte.
    const found = full.indexOf(text, start);
    if (found >= 0) start = found;
    if (y <= line.y + line.height || i === lines.length - 1) {
      const total = [...text].reduce((sum, ch) => sum + weight(ch), 0);
      const target = line.width > 0 ? ((x - line.x) / line.width) * total : 0;
      let passed = 0;
      for (let j = 0; j < text.length; j++) {
        passed += weight(text[j]);
        if (passed >= target) return start + j;
      }
      return start + Math.max(0, text.length - 1);
    }
    start += text.length;
  }
  return 0;
}
