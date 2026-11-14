import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import MessageCircleMore from 'lucide-react-native/icons/message-circle-more';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import CircleX from 'lucide-react-native/icons/circle-x';
import type { OutcomeVariant } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { useModuleScroll } from '../../ModuleSwipeArea';
import { CardButton } from '../../shared/CardButton';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { ResultBanner, answersSummary } from '../../shared/ResultBanner';
import type { BlockProps } from '../types';
import { AnswerOption } from './AnswerOption';
import { ChatBubble } from './ChatBubble';
import { ChatDivider } from './ChatDivider';
import { MessengerExplanation } from './MessengerExplanation';
import { TypingBubble } from './TypingBubble';
import { correctPicks, resultHeader, verdictOf, walkConversation } from './messengerFlow';
import { styles, KICKER_ICON, SCREEN_FADE_MS } from './MessengerBlock.styles';

// ─────────────────────────────────────────────────────────────
// Ćwiczenie „Rozmowa” (exercise-messenger)
//
// ┌──────────────────────────────────────────────┐
// │ 💬 Przeczytaj rozmowę i wybierz najlepszą…   │  → po werdykcie: ✓/✕ wynik
// │ (👩) [ wiadomość rozmówcy ]                  │
// │                    [ Twoja odpowiedź ]       │
// │ (👩) [ odpowiedź rozmówcy ]                  │
// │ ─────────── JAK ODPOWIESZ? ───────────       │
// │ ( ) odpowiedź 1   (✓) odpowiedź 2   ( ) 3    │
// │ (            Wyślij             )            │
// └──────────────────────────────────────────────┘
//
// Przebieg (decyzje autora 14.11.2026):
// 1. Tap zaznacza odpowiedź (można zmienić), „Wyślij” ją wysyła.
// 2. Rozmówca „pisze…” i odpowiada (option.next.message). Gdy węzeł ma
//    opcje – kolejny wybór; gdy nie – koniec rozmowy.
// 3. Po ostatniej odpowiedzi rozmówcy chwila przerwy i werdykt w karcie:
//    wszystkie wybory dobre → „Sprawdź dlaczego” + „Następna strona”
//    (widok zaliczony); choć jeden zły → „Sprawdź dlaczego” + „Spróbuj
//    ponownie” (od początku).
// 4. „Sprawdź dlaczego” = podekran wyjaśnienia; swipe w prawo wraca do wyniku.
// Przyciski są w karcie, więc stopka odtwarzacza jest schowana.
// Stan (wysłane odpowiedzi + etap) trzyma odtwarzacz – po „wstecz” rozmowa
// wygląda tak, jak została zakończona.
// ─────────────────────────────────────────────────────────────

const KICKER = 'Przeczytaj rozmowę i wybierz najlepszą odpowiedź.';
const VERDICT_TITLE: Record<OutcomeVariant, string> = {
  success: 'Prawidłowa odpowiedź!',
  failure: 'Nieprawidłowa odpowiedź!',
};

/** Po wysłaniu: przerwa przed „pisze…”, czas „pisze…”, przerwa przed werdyktem. */
const TYPING_DELAY_MS = 400;
const TYPING_MS = 1200;
const VERDICT_DELAY_MS = 1500;
/** Przewijanie po zmianie treści – po ułożeniu nowych elementów. */
const SCROLL_DELAY_MS = 80;

type Phase = 'chat' | 'result' | 'explain';
export type MessengerState = { picks: string[]; phase: Phase };

/** Odpowiedź rozmówcy na ostatni wybór: none = widoczna, waiting/typing = jeszcze nie. */
type ReplyStage = 'none' | 'waiting' | 'typing';

export function MessengerBlock({
  config,
  state,
  setState,
  completed,
  complete,
  goNext,
  setFooter,
  setBackHandler,
}: BlockProps<'exercise-messenger', MessengerState>) {
  // Bez zapamiętanego stanu: nowa rozmowa, a widok zaliczony przed wznowieniem
  // modułu (stan żyje tylko w pamięci sesji) – prawidłowa ścieżka z wynikiem.
  const [initial] = useState<MessengerState>(() =>
    completed ? { picks: correctPicks(config.root), phase: 'result' } : { picks: [], phase: 'chat' },
  );
  const { picks, phase } = state ?? initial;

  const { turns, current } = useMemo(
    () => walkConversation(config.root, picks),
    [config.root, picks],
  );
  const ended = turns.length > 0 && current.options.length === 0;
  const verdict = verdictOf(turns);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reply, setReply] = useState<ReplyStage>('none');
  const scroll = useModuleScroll();

  // Przyciski są w karcie – bez stopki odtwarzacza.
  useEffect(() => {
    setFooter('hidden');
  }, [setFooter]);

  // Wysłano odpowiedź: chwila → „pisze…” → odpowiedź rozmówcy.
  useEffect(() => {
    if (reply === 'none') return;
    const timer = setTimeout(
      () => setReply(reply === 'waiting' ? 'typing' : 'none'),
      reply === 'waiting' ? TYPING_DELAY_MS : TYPING_MS,
    );
    return () => clearTimeout(timer);
  }, [reply]);

  // Koniec rozmowy: po ostatniej odpowiedzi rozmówcy chwila przerwy i werdykt.
  useEffect(() => {
    if (phase !== 'chat' || !ended || reply !== 'none') return;
    const timer = setTimeout(() => setState({ picks, phase: 'result' }), VERDICT_DELAY_MS);
    return () => clearTimeout(timer);
  }, [phase, ended, reply, picks, setState]);

  // Same dobre odpowiedzi zaliczają widok.
  useEffect(() => {
    if (phase !== 'chat' && verdict === 'success') complete();
  }, [phase, verdict, complete]);

  // Na wyjaśnieniu „wstecz” wraca do wyniku, a nie do poprzedniego etapu.
  const showResult = useCallback(() => setState({ picks, phase: 'result' }), [picks, setState]);
  useEffect(() => {
    setBackHandler(phase === 'explain' ? showResult : null);
  }, [phase, showResult, setBackHandler]);

  // Czat przewija się za nową treścią; wyjaśnienie startuje od góry.
  useEffect(() => {
    const timer = setTimeout(
      () => (phase === 'explain' ? scroll.scrollToTop(false) : scroll.scrollToEnd()),
      SCROLL_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [phase, turns.length, reply, scroll]);

  const send = () => {
    if (!selectedId) return;
    setState({ picks: [...picks, selectedId], phase: 'chat' });
    setSelectedId(null);
    setReply('waiting');
  };

  const retry = () => {
    setState({ picks: [], phase: 'chat' });
    setSelectedId(null);
    setReply('none');
  };

  const openExplanation = () => setState({ picks, phase: 'explain' });

  if (phase === 'explain') {
    return (
      <Animated.View key="explain" entering={FadeIn.duration(SCREEN_FADE_MS)}>
        <MessengerExplanation
          header={resultHeader(config, verdict)}
          turns={turns}
          conclusion={current.conclusion}
          verdict={verdict}
          onRetry={retry}
          onNext={goNext}
        />
      </Animated.View>
    );
  }

  const answering = phase === 'chat' && !ended && reply === 'none';

  return (
    <Animated.View key="chat" entering={FadeIn.duration(SCREEN_FADE_MS)} style={styles.container}>
      <ExerciseCard style={styles.card}>
        <Kicker verdict={phase === 'result' ? verdict : null} />

        <ChatBubble side="incoming" text={config.root.message} />
        {turns.map((turn, i) => {
          const replyPending = i === turns.length - 1 && reply !== 'none';
          const wrong = phase === 'result' && !turn.option.is_correct;
          return (
            <Fragment key={`${turn.option.id}-${i}`}>
              <ChatBubble side="outgoing" tone={wrong ? 'wrong' : 'default'} text={turn.option.text} />
              {!replyPending && <ChatBubble side="incoming" text={turn.option.next.message} />}
            </Fragment>
          );
        })}
        {reply === 'typing' && <TypingBubble />}

        {answering && (
          <Animated.View entering={FadeIn.duration(SCREEN_FADE_MS)} style={styles.answers}>
            <ChatDivider label="Jak odpowiesz?" />
            <View style={styles.options} accessibilityRole="radiogroup">
              {current.options.map((option) => (
                <AnswerOption
                  key={option.id}
                  text={option.text}
                  selected={option.id === selectedId}
                  onPress={() => setSelectedId(option.id)}
                />
              ))}
            </View>
            <View style={styles.send}>
              <CardButton
                label="Wyślij"
                variant="outline"
                size="sm"
                disabled={!selectedId}
                onPress={send}
              />
            </View>
          </Animated.View>
        )}

        {phase === 'result' && (
          <View style={styles.result}>
            <ResultBanner
              verdict={verdict}
              text={answersSummary(
                turns.filter((t) => !t.option.is_correct).length,
                turns.length,
              )}
            />
            <Animated.View entering={FadeIn.duration(SCREEN_FADE_MS)} style={styles.resultActions}>
              {verdict === 'success' ? (
                <>
                  <CardButton
                    label="Sprawdź dlaczego"
                    variant="outline"
                    icon="chevron"
                    onPress={openExplanation}
                  />
                  <CardButton label="Następna strona" icon="chevron" onPress={goNext} />
                </>
              ) : (
                <>
                  <CardButton label="Sprawdź dlaczego" icon="chevron" onPress={openExplanation} />
                  <CardButton
                    label="Spróbuj ponownie"
                    variant="outline"
                    icon="retry"
                    onPress={retry}
                  />
                </>
              )}
            </Animated.View>
          </View>
        )}
      </ExerciseCard>
    </Animated.View>
  );
}

/** Nagłówek karty: polecenie w trakcie rozmowy, werdykt po jej zakończeniu. */
function Kicker({ verdict }: { verdict: OutcomeVariant | null }) {
  const icon =
    verdict === 'success' ? (
      <CircleCheck
        size={KICKER_ICON.verdictSize}
        color={colors.correct}
        strokeWidth={KICKER_ICON.verdictStroke}
        absoluteStrokeWidth
      />
    ) : verdict === 'failure' ? (
      <CircleX
        size={KICKER_ICON.size}
        color={colors.wrongIcon}
        strokeWidth={KICKER_ICON.verdictStroke}
        absoluteStrokeWidth
      />
    ) : (
      <MessageCircleMore
        size={KICKER_ICON.size}
        color={colors.primary}
        strokeWidth={KICKER_ICON.stroke}
        absoluteStrokeWidth
      />
    );

  return (
    <View style={styles.kickerRow} accessibilityRole="header">
      {icon}
      <Text style={styles.kicker}>{verdict ? VERDICT_TITLE[verdict] : KICKER}</Text>
    </View>
  );
}
