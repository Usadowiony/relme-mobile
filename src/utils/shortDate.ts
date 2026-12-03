// Krótka data po polsku: „dziś”, „wczoraj”, „14 lis”, a z innego roku „14 lis 2026”.

const MONTHS = ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'];

function dayStart(d: Date): number {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

export function shortDate(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  // Zaokrąglenie: doba ze zmianą czasu ma 23 albo 25 godzin.
  const days = Math.round((dayStart(now) - dayStart(d)) / 86_400_000);
  if (days === 0) return 'dziś';
  if (days === 1) return 'wczoraj';
  const label = `${d.getDate()} ${MONTHS[d.getMonth()]}`;
  return d.getFullYear() === now.getFullYear() ? label : `${label} ${d.getFullYear()}`;
}
