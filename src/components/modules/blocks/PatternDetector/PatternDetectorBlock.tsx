import { useCallback, useEffect, useMemo, useState } from 'react';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useModuleScroll } from '../../ModuleSwipeArea';
import { CardButton } from '../../shared/CardButton';
import { ResultBanner } from '../../shared/ResultBanner';
import type { BlockProps } from '../types';
import { HitsCard } from './HitsCard';
import { IntroCard } from './IntroCard';
import { PatternExplanation } from './PatternExplanation';
import { StatementCard } from './StatementCard';
import {
  canCheck,
  correctMarks,
  markedCounts,
  patternFragments,
  patternPieces,
  patternVerdict,
  requiredCounts,
  resultSummary,
  toggleMark,
  wrongMarks,
  type PatternMarks,
} from './patternFlow';
import { styles, SCREEN_FADE_MS } from './PatternDetectorBlock.styles';

// ─────────────────────────────────────────────────────────────
// Ćwiczenie „Detektor wzorców” (exercise-pattern-detector), Figma 1067:1374.
//
// Ekran ćwiczenia: nagłówek (IntroCard), wypowiedź (StatementCard) i
// „Twoje trafienia” (HitsCard) z przyciskami. Decyzje autora 14.11.2026:
// - tap w fragment przełącza: brak → red → green → brak; da się oznaczyć
//   każdy fragment, także neutralny (to wtedy błąd);
// - „Sprawdź odpowiedź” jest szare, dopóki liczba oznaczeń red i green
//   nie równa się liczbie flag każdego rodzaju;
// - po sprawdzeniu oznaczenia zostają (przy błędzie stonowane, przy dobrym
//   wyniku same flagi w pełnych kolorach, reszta bez tła), nad
//   przyciskami pasek wyniku („Błędnie oznaczono 2 fragmenty.”):
//     dobrze → „Sprawdź wyjaśnienie” + „Przejdź dalej” (widok zaliczony)
//     źle    → „Sprawdź wyjaśnienie” + „Spróbuj ponownie” (czyści oznaczenia)
// - wyjaśnienie jest takie samo przy obu wynikach, inny jest tylko przycisk.
// Przyciski są w karcie – bez stopki odtwarzacza.
// ─────────────────────────────────────────────────────────────

type Phase = 'answering' | 'result' | 'explain';
export type PatternDetectorState = { marks: PatternMarks; phase: Phase };

/** Przewijanie po zmianie treści – po ułożeniu nowych elementów. */
const SCROLL_DELAY_MS = 80;

export function PatternDetectorBlock({
  config,
  state,
  setState,
  completed,
  complete,
  goNext,
  setFooter,
  setBackHandler,
}: BlockProps<'exercise-pattern-detector', PatternDetectorState>) {
  const pieces = useMemo(() => patternPieces(config.text, config.flags), [config.text, config.flags]);
  const fragments = useMemo(() => patternFragments(pieces), [pieces]);
  const required = useMemo(() => requiredCounts(config.flags), [config.flags]);

  // Bez zapamiętanego stanu: nowe ćwiczenie, a widok zaliczony przed wznowieniem
  // modułu (stan żyje tylko w pamięci sesji) – prawidłowe oznaczenia z wynikiem.
  const [initial] = useState<PatternDetectorState>(() =>
    completed ? { marks: correctMarks(fragments), phase: 'result' } : { marks: {}, phase: 'answering' },
  );
  const { marks, phase } = state ?? initial;
  const checked = phase !== 'answering';
  const verdict = patternVerdict(fragments, marks);
  const scroll = useModuleScroll();

  useEffect(() => {
    setFooter('hidden');
  }, [setFooter]);

  useEffect(() => {
    if (checked && verdict === 'success') complete();
  }, [checked, verdict, complete]);

  // Na wyjaśnieniu „wstecz” wraca do wyniku, a nie do poprzedniego etapu.
  const showResult = useCallback(() => setState({ marks, phase: 'result' }), [marks, setState]);
  useEffect(() => {
    setBackHandler(phase === 'explain' ? showResult : null);
  }, [phase, showResult, setBackHandler]);

  // Wynik: przewiń do przycisków; wyjaśnienie i nowe podejście: od góry.
  useEffect(() => {
    if (phase === 'answering' && Object.keys(marks).length > 0) return;
    const timer = setTimeout(
      () => (phase === 'result' ? scroll.scrollToEnd() : scroll.scrollToTop(phase === 'answering')),
      SCROLL_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [phase, marks, scroll]);

  const toggle = (key: string) => setState({ marks: toggleMark(marks, key), phase: 'answering' });
  const check = () => setState({ marks, phase: 'result' });
  const retry = () => setState({ marks: {}, phase: 'answering' });
  const explain = () => setState({ marks, phase: 'explain' });

  if (phase === 'explain') {
    return (
      <Animated.View key="explain" entering={FadeIn.duration(SCREEN_FADE_MS)}>
        <PatternExplanation
          config={config}
          pieces={pieces}
          verdict={verdict}
          onRetry={retry}
          onNext={goNext}
        />
      </Animated.View>
    );
  }

  const footer = checked ? (
    <Animated.View entering={FadeIn.duration(SCREEN_FADE_MS)} style={styles.result}>
      <ResultBanner verdict={verdict} text={resultSummary(wrongMarks(fragments, marks))} />
      {verdict === 'success' ? (
        <>
          <CardButton label="Sprawdź wyjaśnienie" variant="outline" icon="chevron" onPress={explain} />
          <CardButton label="Przejdź dalej" icon="chevron" onPress={goNext} />
        </>
      ) : (
        <>
          <CardButton label="Sprawdź wyjaśnienie" icon="chevron" onPress={explain} />
          <CardButton label="Spróbuj ponownie" variant="outline" icon="retry" onPress={retry} />
        </>
      )}
    </Animated.View>
  ) : (
    <CardButton
      label="Sprawdź odpowiedź"
      icon="chevron"
      disabled={!canCheck(marks, required)}
      onPress={check}
    />
  );

  return (
    <Animated.View key="exercise" entering={FadeIn.duration(SCREEN_FADE_MS)} style={styles.container}>
      <IntroCard title={config.title} subtitle={config.subtitle} />
      <StatementCard
        pieces={pieces}
        marks={marks}
        required={required}
        mode={!checked ? 'answering' : verdict === 'success' ? 'solved' : 'checked'}
        onToggle={toggle}
      />
      <HitsCard marked={markedCounts(marks)} required={required} footer={footer} />
    </Animated.View>
  );
}
