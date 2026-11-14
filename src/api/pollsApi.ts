import { supabase } from './supabase';

// ─────────────────────────────────────────────────────────────
// Sondaż użytkowników (exercise-poll) — głosy i wyniki
//
// Głos = jeden na użytkownika na widok sondażu (moduł + id widoku),
// bez możliwości zmiany. Tabela module_poll_votes jest dostępna tylko
// przez RPC: wyniki to agregaty z głosów wszystkich użytkowników.
// ─────────────────────────────────────────────────────────────

export type PollResults = {
  /** Liczba wszystkich głosów w tym sondażu. */
  total: number;
  /** Opcja, na którą głosował zalogowany użytkownik (null = jeszcze nie głosował). */
  myOptionId: string | null;
  /** Liczba głosów na opcję (opcje bez głosów nie występują). */
  counts: Record<string, number>;
};

type PollResultsRow = {
  total: number;
  my_option_id: string | null;
  counts: Record<string, number> | null;
};

function toResults(row: PollResultsRow): PollResults {
  return {
    total: row.total ?? 0,
    myOptionId: row.my_option_id ?? null,
    counts: row.counts ?? {},
  };
}

/** Aktualne wyniki sondażu + głos zalogowanego użytkownika. */
export async function fetchPollResults(moduleId: string, viewId: string): Promise<PollResults> {
  const { data, error } = await supabase.rpc('get_poll_results', {
    p_module_id: moduleId,
    p_view_id: viewId,
  });
  if (error) throw error;
  return toResults(data as PollResultsRow);
}

/**
 * Oddaje głos i zwraca wyniki z nim. Gdy użytkownik już głosował,
 * serwer zostawia pierwszy głos (myOptionId wskazuje właśnie jego).
 */
export async function castPollVote(
  moduleId: string,
  viewId: string,
  optionId: string,
): Promise<PollResults> {
  const { data, error } = await supabase.rpc('cast_poll_vote', {
    p_module_id: moduleId,
    p_view_id: viewId,
    p_option_id: optionId,
  });
  if (error) throw error;
  return toResults(data as PollResultsRow);
}

/**
 * Procenty dla opcji, zaokrąglone tak, żeby sumowały się do 100
 * (metoda największych reszt). Bez głosów: same zera.
 */
export function pollPercents(optionIds: string[], results: PollResults): Record<string, number> {
  const total = optionIds.reduce((sum, id) => sum + (results.counts[id] ?? 0), 0);
  const percents: Record<string, number> = {};
  if (total === 0) {
    for (const id of optionIds) percents[id] = 0;
    return percents;
  }

  const exact = optionIds.map((id) => ({ id, value: ((results.counts[id] ?? 0) * 100) / total }));
  let remaining = 100;
  for (const e of exact) {
    percents[e.id] = Math.floor(e.value);
    remaining -= percents[e.id];
  }
  const byRemainder = [...exact].sort(
    (a, b) => b.value - Math.floor(b.value) - (a.value - Math.floor(a.value)),
  );
  for (let i = 0; i < remaining; i++) percents[byRemainder[i].id] += 1;
  return percents;
}
