import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import NotepadText from 'lucide-react-native/icons/notepad-text';
import { colors } from '../../../../theme';
import {
  castPollVote,
  fetchPollResults,
  pollPercents,
  type PollResults,
} from '../../../../api/pollsApi';
import type { BlockProps } from '../types';
import { PollOption } from './PollOption';
import { styles, KICKER_ICON_SIZE, KICKER_ICON_STROKE } from './CommunityPollBlock.styles';

// ─────────────────────────────────────────────────────────────
// Ćwiczenie „Opinia społeczności” (exercise-poll)
//
// ┌──────────────────────────────────────────────┐
// │ 📋 Twoja odpowiedź oraz odpowiedzi społeczności │
// │ Pytanie…                                     │
// │ [ odpowiedź 1 ]          → po wyborze każda  │
// │ [ odpowiedź 2 ]            odpowiedź dostaje │
// │ …                          pasek z % głosów  │
// │        Liczba odpowiedzi: 1150               │
// └──────────────────────────────────────────────┘
//
// Jeden głos na użytkownika (bez zmiany; podpowiedź pod pytaniem do chwili głosu). Widok zalicza się po zapisaniu
// głosu. Kto już głosował (powrót, wznowienie, powtórka), od razu widzi
// wyniki ze swoją odpowiedzią – nic nie jest zapisywane ponownie.
// ─────────────────────────────────────────────────────────────

const KICKER = 'Twoja odpowiedź oraz odpowiedzi społeczności';
/** Podpowiedź pod pytaniem – głosu nie można zmienić (decyzja autora 14.11.2026). */
const HINT = 'Możesz wybrać tylko jedną odpowiedź – głosu nie można zmienić';
const VOTE_ERROR = 'Nie udało się zapisać odpowiedzi. Spróbuj ponownie.';

type PollState = { results: PollResults };

export function CommunityPollBlock({
  moduleId,
  viewId,
  config,
  state,
  setState,
  complete,
}: BlockProps<'exercise-poll', PollState>) {
  const results = state?.results ?? null;
  const votedId = results?.myOptionId ?? null;

  // Do pierwszej odpowiedzi serwera nie wiadomo, czy użytkownik już głosował.
  const [loaded, setLoaded] = useState(!!votedId);
  const [pendingId, setPendingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Wejście na widok: świeże wyniki i ewentualny wcześniejszy głos.
  useEffect(() => {
    let active = true;
    fetchPollResults(moduleId, viewId)
      .then((res) => {
        if (!active || !res.myOptionId) return;
        setState({ results: res });
        complete();
      })
      .catch((e) => console.warn('[Poll] Błąd pobierania wyników', e))
      .finally(() => {
        if (active) setLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [moduleId, viewId, setState, complete]);

  const vote = async (optionId: string) => {
    if (votedId || pendingId || !loaded) return;
    setError(null);
    setPendingId(optionId);
    try {
      const res = await castPollVote(moduleId, viewId, optionId);
      setState({ results: res });
      complete();
    } catch (e) {
      console.warn('[Poll] Błąd zapisu głosu', e);
      setError(VOTE_ERROR);
    } finally {
      setPendingId(null);
    }
  };

  const percents =
    results && votedId ? pollPercents(config.options.map((o) => o.id), results) : null;
  const selectedId = votedId ?? pendingId;

  return (
    <View style={styles.container}>
      <View style={[styles.card, percents && styles.cardWithResults]}>
        <View style={styles.heading}>
          <View style={styles.kickerRow}>
            <NotepadText
              size={KICKER_ICON_SIZE}
              color={colors.primary}
              strokeWidth={KICKER_ICON_STROKE}
              absoluteStrokeWidth
            />
            <Text style={styles.kicker}>{KICKER}</Text>
          </View>
          <Text style={styles.question}>{config.question}</Text>
          {!percents && <Text style={styles.hint}>{HINT}</Text>}
        </View>

        <View style={styles.options} accessibilityRole="radiogroup">
          {config.options.map((option) => (
            <PollOption
              key={option.id}
              label={option.text}
              selected={option.id === selectedId}
              percent={percents ? (percents[option.id] ?? 0) : null}
              disabled={!loaded || !!pendingId}
              onPress={() => vote(option.id)}
            />
          ))}
        </View>

        {percents && results && (
          <Text style={styles.count}>
            Liczba odpowiedzi: <Text style={styles.countValue}>{results.total}</Text>
          </Text>
        )}

        {!!error && <Text style={styles.error}>{error}</Text>}
      </View>
    </View>
  );
}
