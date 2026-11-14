import { useCallback, useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import ListChecks from 'lucide-react-native/icons/list-checks';
import { colors } from '../../../../theme';
import { useModuleScroll } from '../../ModuleSwipeArea';
import { ResultBanner, answersSummary } from '../../shared/ResultBanner';
import type { BlockProps } from '../types';
import { QuizExplanation } from './QuizExplanation';
import { QuizOptionTile, type QuizOptionState } from './QuizOptionTile';
import {
  canCheck,
  correctCount,
  correctCountHint,
  correctPicks,
  quizVerdict,
  togglePick,
  wrongPicks,
  type QuizPicks,
} from './quizFlow';
import { styles, KICKER_ICON_SIZE, KICKER_ICON_STROKE, SCREEN_FADE_MS } from './QuizBlock.styles';

// ─────────────────────────────────────────────────────────────
// Ćwiczenie „Quiz” (exercise-quiz), wg zrzutu autora 14.11.2026:
//   ☑ Zaznacz prawidłową odpowiedź.        ← config.instruction
//   Co powinno być najważniejsze…?          ← config.question
//   Poprawne są dwie odpowiedzi             ← tylko przy 2+ poprawnych
//   ( ◉ Pogłębianie bliskości )             ← QuizOptionTile
//   ( ○ Więcej wspólnego czasu )
//   [ pasek wyniku – po sprawdzeniu ]
//   stopka: ( Sprawdź odpowiedź › )
// Po sprawdzeniu (stopka odtwarzacza, dwa przyciski):
//   dobrze → „Sprawdź dlaczego” + „Dalej” (widok zaliczony)
//   źle    → „Sprawdź dlaczego” + „Spróbuj ponownie”
// (górny = „Sprawdź dlaczego” zawsze, jak w pozostałych ćwiczeniach)
// Zaznaczone odpowiedzi dostają ✓ / ✕; pominiętych poprawnych nie
// zdradzamy (są dopiero w wyjaśnieniu). Ilustracja (config.image) –
// razem z biblioteką mediów.
// ─────────────────────────────────────────────────────────────

type Phase = 'answering' | 'result' | 'explain';
export type QuizState = { picks: QuizPicks; phase: Phase };

/** Przewijanie po zmianie treści – po ułożeniu nowych elementów. */
const SCROLL_DELAY_MS = 80;

export function QuizBlock({
  config,
  state,
  setState,
  completed,
  complete,
  goNext,
  setFooter,
  setBackHandler,
}: BlockProps<'exercise-quiz', QuizState>) {
  const { options } = config;
  const limit = correctCount(options);

  const [initial] = useState<QuizState>(() =>
    completed ? { picks: correctPicks(options), phase: 'result' } : { picks: [], phase: 'answering' },
  );
  const { picks, phase } = state ?? initial;
  const checked = phase !== 'answering';
  const verdict = quizVerdict(options, picks);
  const ready = canCheck(picks, limit);
  const hint = correctCountHint(limit);
  const scroll = useModuleScroll();

  useEffect(() => {
    if (checked && verdict === 'success') complete();
  }, [checked, verdict, complete]);

  const showResult = useCallback(() => setState({ picks, phase: 'result' }), [picks, setState]);
  useEffect(() => {
    setBackHandler(phase === 'explain' ? showResult : null);
  }, [phase, showResult, setBackHandler]);

  // Stopka odtwarzacza: przed sprawdzeniem jeden przycisk, po – dwa;
  // na wyjaśnieniu przycisk jest w treści (bez stopki).
  useEffect(() => {
    const explain = () => setState({ picks, phase: 'explain' });
    const retry = () => setState({ picks: [], phase: 'answering' });

    if (phase === 'explain') {
      setFooter('hidden');
    } else if (phase === 'answering') {
      setFooter({
        primary: {
          label: 'Sprawdź odpowiedź',
          onPress: () => setState({ picks, phase: 'result' }),
          disabled: !ready,
          showChevron: true,
        },
      });
    } else if (verdict === 'success') {
      setFooter({
        secondary: { label: 'Sprawdź dlaczego', onPress: explain },
        primary: { label: 'Dalej', onPress: goNext, showChevron: true },
      });
    } else {
      setFooter({
        secondary: { label: 'Sprawdź dlaczego', onPress: explain },
        primary: { label: 'Spróbuj ponownie', onPress: retry },
      });
    }
  }, [phase, picks, ready, verdict, goNext, setFooter, setState]);

  // Wynik: przewiń do paska wyniku; wyjaśnienie i nowe podejście: od góry.
  useEffect(() => {
    if (phase === 'answering' && picks.length > 0) return;
    const timer = setTimeout(
      () => (phase === 'result' ? scroll.scrollToEnd() : scroll.scrollToTop(phase === 'answering')),
      SCROLL_DELAY_MS,
    );
    return () => clearTimeout(timer);
  }, [phase, picks, scroll]);

  if (phase === 'explain') {
    return (
      <Animated.View key="explain" entering={FadeIn.duration(SCREEN_FADE_MS)}>
        <QuizExplanation
          config={config}
          picks={picks}
          verdict={verdict}
          onRetry={() => setState({ picks: [], phase: 'answering' })}
          onNext={goNext}
        />
      </Animated.View>
    );
  }

  const optionState = (id: string, isCorrect: boolean): QuizOptionState => {
    const picked = picks.includes(id);
    if (checked) return picked ? (isCorrect ? 'correct' : 'wrong') : 'inactive';
    if (picked) return 'selected';
    return limit > 1 && picks.length >= limit ? 'dimmed' : 'idle';
  };

  return (
    <Animated.View key="exercise" entering={FadeIn.duration(SCREEN_FADE_MS)} style={styles.container}>
      <View style={styles.heading}>
        {!!config.instruction.trim() && (
          <View style={styles.kickerRow}>
            <ListChecks
              size={KICKER_ICON_SIZE}
              color={colors.primaryLabel}
              strokeWidth={KICKER_ICON_STROKE}
              absoluteStrokeWidth
            />
            <Text style={styles.kicker}>{config.instruction}</Text>
          </View>
        )}
        <Text style={styles.question} accessibilityRole="header">
          {config.question}
        </Text>
        {hint && <Text style={styles.hint}>{hint}</Text>}
      </View>

      <View style={styles.options} accessibilityRole={limit > 1 ? undefined : 'radiogroup'}>
        {options.map((option) => (
          <QuizOptionTile
            key={option.id}
            label={option.text}
            state={optionState(option.id, option.is_correct)}
            onPress={() => setState({ picks: togglePick(picks, option.id, limit), phase: 'answering' })}
          />
        ))}
      </View>

      {checked && (
        <ResultBanner verdict={verdict} text={answersSummary(wrongPicks(options, picks), limit)} />
      )}
    </Animated.View>
  );
}
