import { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useModuleScroll } from '../../ModuleSwipeArea';
import { CardButton } from '../../shared/CardButton';
import { Callout } from '../../shared/Callout';
import { ResultBanner, answersSummary } from '../../shared/ResultBanner';
import type { BlockProps } from '../types';
import {
  StepsCard,
  allAnswered,
  correctStepPicks,
  firstOpenStep,
  stepsVerdict,
  wrongCount,
  type StepPicks,
} from '../steps';
import { ContextCard } from './ContextCard';
import { IMessageExplanation } from './IMessageExplanation';
import { MessagePanel, PinnedMessagePanel } from './MessagePanel';
import { FADE_ABOVE } from './MessagePanel.styles';
import { pickedMessage } from './iMessageFlow';
import { styles, SCREEN_FADE_MS, CONTENT_BOTTOM } from './IMessageBlock.styles';

// ─────────────────────────────────────────────────────────────
// Ćwiczenie „Kreator Komunikatu JA” (exercise-i-message, NVC)
//
// Ekran ćwiczenia (Figma 1058:1185): kontekst + wiadomość partnera,
// opcjonalna „Wskazówka”, karta 4 kroków (obserwacja, uczucie, potrzeba,
// prośba) – kroki jak w Dzienniku myśli (blocks/steps).
// „Treść odpowiedzi:” składa się na żywo z wybranych odpowiedzi:
//   w trakcie wybierania – panel przypięty do dołu ekranu (stopka bloku),
//   po „Sprawdź odpowiedź” – zwykła karta na końcu treści, żeby nie
//   zasłaniała wyniku (decyzja autora 14.11.2026).
// Wynik, przyciski i wyjaśnienie – jak w Dzienniku myśli:
//     dobrze → „Sprawdź dlaczego” + „Następna strona” (widok zaliczony)
//     źle    → „Sprawdź dlaczego” + „Spróbuj ponownie” (od początku)
// ─────────────────────────────────────────────────────────────

type Phase = 'answering' | 'result' | 'explain';
export type IMessageState = { picks: StepPicks; phase: Phase };

/** Przewijanie po zmianie treści – po ułożeniu nowych elementów. */
const SCROLL_DELAY_MS = 80;

export function IMessageBlock({
  config,
  state,
  setState,
  completed,
  complete,
  goNext,
  setFooter,
  setBackHandler,
}: BlockProps<'exercise-i-message', IMessageState>) {
  const { steps } = config;

  // Bez zapamiętanego stanu: nowe ćwiczenie, a widok zaliczony przed wznowieniem
  // modułu – prawidłowe odpowiedzi z wynikiem.
  const [initial] = useState<IMessageState>(() =>
    completed
      ? { picks: correctStepPicks(steps), phase: 'result' }
      : { picks: {}, phase: 'answering' },
  );
  const { picks, phase } = state ?? initial;
  const checked = phase !== 'answering';
  const verdict = stepsVerdict(steps, picks);
  const message = pickedMessage(steps, picks);
  const pinned = phase === 'answering' && !!message;

  const [openStepId, setOpenStepId] = useState<string | null>(() =>
    checked ? null : firstOpenStep(steps, picks),
  );
  const scroll = useModuleScroll();

  // Stopka: przypięta „Treść odpowiedzi” w trakcie wybierania, poza tym brak
  // (przyciski są w karcie).
  useEffect(() => {
    setFooter(pinned ? { content: <PinnedMessagePanel text={message} /> } : 'hidden');
  }, [pinned, message, setFooter]);

  // Same dobre odpowiedzi zaliczają widok.
  useEffect(() => {
    if (checked && verdict === 'success') complete();
  }, [checked, verdict, complete]);

  // Na wyjaśnieniu „wstecz” wraca do wyniku, a nie do poprzedniego etapu.
  const showResult = useCallback(() => setState({ picks, phase: 'result' }), [picks, setState]);
  useEffect(() => {
    setBackHandler(phase === 'explain' ? showResult : null);
  }, [phase, showResult, setBackHandler]);

  // Wynik: przewiń do przycisków; wyjaśnienie i nowe podejście: od góry.
  useEffect(() => {
    if (phase === 'answering' && Object.keys(picks).length > 0) return;
    const timer = setTimeout(
      () => (phase === 'result' ? scroll.scrollToEnd() : scroll.scrollToTop(phase === 'answering')),
      SCROLL_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [phase, picks, scroll]);

  const pick = (stepId: string, optionId: string) => {
    const next = { ...picks, [stepId]: optionId };
    setState({ picks: next, phase: 'answering' });
    setOpenStepId(firstOpenStep(steps, next));
  };

  const toggle = (stepId: string) => setOpenStepId((open) => (open === stepId ? null : stepId));

  const check = () => {
    setOpenStepId(null);
    setState({ picks, phase: 'result' });
  };

  const retry = () => {
    setState({ picks: {}, phase: 'answering' });
    setOpenStepId(firstOpenStep(steps, {}));
  };

  if (phase === 'explain') {
    return (
      <Animated.View key="explain" entering={FadeIn.duration(SCREEN_FADE_MS)}>
        <IMessageExplanation
          config={config}
          verdict={verdict}
          steps={steps}
          picks={picks}
          onRetry={retry}
          onNext={goNext}
        />
      </Animated.View>
    );
  }

  const footer = checked ? (
    <Animated.View entering={FadeIn.duration(SCREEN_FADE_MS)} style={styles.result}>
      <ResultBanner verdict={verdict} text={answersSummary(wrongCount(steps, picks), steps.length)} />
      <View style={styles.resultActions}>
        {verdict === 'success' ? (
          <>
            <CardButton
              label="Sprawdź dlaczego"
              variant="outline"
              icon="chevron"
              onPress={() => setState({ picks, phase: 'explain' })}
            />
            <CardButton label="Następna strona" icon="chevron" onPress={goNext} />
          </>
        ) : (
          <>
            <CardButton
              label="Sprawdź dlaczego"
              icon="chevron"
              onPress={() => setState({ picks, phase: 'explain' })}
            />
            <CardButton label="Spróbuj ponownie" variant="outline" icon="retry" onPress={retry} />
          </>
        )}
      </View>
    </Animated.View>
  ) : (
    <CardButton
      label="Sprawdź odpowiedź"
      icon="chevron"
      disabled={!allAnswered(steps, picks)}
      onPress={check}
    />
  );

  return (
    <Animated.View
      key="exercise"
      entering={FadeIn.duration(SCREEN_FADE_MS)}
      // Z przypiętym panelem wygaszenie zachodzi na dół treści – dodatkowy odstęp.
      style={[styles.container, pinned && { paddingBottom: CONTENT_BOTTOM + FADE_ABOVE }]}
    >
      <ContextCard context={config.context} partnerMessage={config.partner_message} />
      <Callout value={config.hint} fallback="info" />
      <StepsCard
        steps={steps}
        picks={picks}
        checked={checked}
        openStepId={openStepId}
        onToggle={toggle}
        onPick={pick}
        footer={footer}
      />
      {checked && !!message && (
        <Animated.View entering={FadeIn.duration(SCREEN_FADE_MS)}>
          <MessagePanel text={message} />
        </Animated.View>
      )}
    </Animated.View>
  );
}
