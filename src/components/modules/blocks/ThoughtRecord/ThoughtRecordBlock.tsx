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
import { SituationCard } from './SituationCard';
import { ThoughtRecordExplanation } from './ThoughtRecordExplanation';
import { styles, SCREEN_FADE_MS } from './ThoughtRecordBlock.styles';

// ─────────────────────────────────────────────────────────────
// Ćwiczenie „Dziennik myśli ABC” (exercise-thought-record)
//
// Ekran ćwiczenia (Figma 953:1128): obraz sytuacji (wersja bez ilustracji),
// opcjonalna „Wskazówka”, karta kroków 2–5. Kroki odblokowują się po kolei;
// po wyborze lista następnego kroku rozwija się sama. Przed sprawdzeniem
// każdą odpowiedź można zmienić (tap w wybór).
// „Sprawdź odpowiedzi” (aktywne, gdy wszystkie kroki mają wybór):
//   wybory dostają zieloną / czerwoną ramkę (decyzja autora 14.11.2026),
//   pod krokami pasek „Wybrano…” i przyciski:
//     dobrze → „Sprawdź dlaczego” + „Następna strona” (widok zaliczony)
//     źle    → „Sprawdź dlaczego” + „Spróbuj ponownie” (od początku)
// „Sprawdź dlaczego” = podekran wyjaśnienia w stylu przewodnim;
// swipe w prawo wraca do wyniku. Przyciski są w karcie – bez stopki.
// ─────────────────────────────────────────────────────────────

type Phase = 'answering' | 'result' | 'explain';
export type ThoughtRecordState = { picks: StepPicks; phase: Phase };

/** Przewijanie po zmianie treści – po ułożeniu nowych elementów. */
const SCROLL_DELAY_MS = 80;

export function ThoughtRecordBlock({
  config,
  state,
  setState,
  completed,
  complete,
  goNext,
  setFooter,
  setBackHandler,
}: BlockProps<'exercise-thought-record', ThoughtRecordState>) {
  const { steps } = config;

  // Bez zapamiętanego stanu: nowe ćwiczenie, a widok zaliczony przed wznowieniem
  // modułu (stan żyje tylko w pamięci sesji) – prawidłowe odpowiedzi z wynikiem.
  const [initial] = useState<ThoughtRecordState>(() =>
    completed
      ? { picks: correctStepPicks(steps), phase: 'result' }
      : { picks: {}, phase: 'answering' },
  );
  const { picks, phase } = state ?? initial;
  const checked = phase !== 'answering';
  const verdict = stepsVerdict(steps, picks);

  const [openStepId, setOpenStepId] = useState<string | null>(() =>
    checked ? null : firstOpenStep(steps, picks),
  );
  const scroll = useModuleScroll();

  // Przyciski są w karcie – bez stopki odtwarzacza.
  useEffect(() => {
    setFooter('hidden');
  }, [setFooter]);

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
        <ThoughtRecordExplanation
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
      label="Sprawdź odpowiedzi"
      icon="chevron"
      disabled={!allAnswered(steps, picks)}
      onPress={check}
    />
  );

  return (
    <Animated.View key="exercise" entering={FadeIn.duration(SCREEN_FADE_MS)} style={styles.container}>
      <SituationCard situation={config.situation} />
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
    </Animated.View>
  );
}
