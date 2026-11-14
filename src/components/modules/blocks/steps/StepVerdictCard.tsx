import { Fragment } from 'react';
import { View, Text } from 'react-native';
import Check from 'lucide-react-native/icons/check';
import X from 'lucide-react-native/icons/x';
import type { ChoiceStep } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { RichText } from '../../../ui/RichText';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { StepNumber } from './StepNumber';
import { pickedOption, type StepPicks } from './stepsFlow';
import { styles, MARK_ICON_SIZE, MARK_STROKE } from './StepVerdictCard.styles';

// ─────────────────────────────────────────────────────────────
// Kroki na ekranie wyjaśnienia (styl przewodni, Figma 1025:795):
// ┌──────────────────────────────────────────────┐
// │ (1) KROK 1: Zidentyfikuj główną emocję        │  ← zielone / czerwone
// │     Jaka emocja powinna Ci towarzyszyć?       │    kółko z poświatą
// │   [ Lęk / Poczucie odrzucenia          ✓ ]    │
// │ Prawidłowa odpowiedź!                         │  ← „Dlaczego to zła
// │ Wyjaśnienie wybranej odpowiedzi…              │     odpowiedź?”
// │──────────────────────────────────────────────│
// └──────────────────────────────────────────────┘
// ─────────────────────────────────────────────────────────────

const VERDICT_TITLE = {
  correct: 'Prawidłowa odpowiedź!',
  wrong: 'Dlaczego to zła odpowiedź?',
} as const;

export function StepVerdictCard({ steps, picks }: { steps: ChoiceStep[]; picks: StepPicks }) {
  return (
    <ExerciseCard style={styles.card}>
      {steps.map((step, i) => {
        const option = pickedOption(step, picks);
        if (!option) return null;
        const tone = option.is_correct ? 'correct' : 'wrong';
        const Mark = option.is_correct ? Check : X;

        return (
          <Fragment key={step.id}>
            {i > 0 && (
              <View style={styles.separator}>
                <View style={styles.separatorLine} />
              </View>
            )}

            <View style={styles.header}>
              <StepNumber number={i + 1} variant={tone} />
              <View style={styles.texts}>
                <Text style={styles.title}>{`KROK ${i + 1}: ${step.title}`}</Text>
                {!!step.subtitle.trim() && <Text style={styles.subtitle}>{step.subtitle}</Text>}
              </View>
            </View>

            <View style={[styles.answer, styles[`${tone}Answer`]]}>
              <Text style={[styles.answerLabel, styles[`${tone}Text`]]}>{option.label}</Text>
              <View style={[styles.mark, styles[`${tone}Mark`]]}>
                <Mark
                  size={MARK_ICON_SIZE}
                  color={colors.verdictMark}
                  strokeWidth={MARK_STROKE}
                  absoluteStrokeWidth
                />
              </View>
            </View>

            <View style={styles.verdict}>
              <Text style={[styles.verdictTitle, styles[`${tone}Title`]]}>{VERDICT_TITLE[tone]}</Text>
              {!!option.explanation.trim() && (
                <RichText text={option.explanation} style={styles.body} strongStyle={styles.strong} />
              )}
            </View>
          </Fragment>
        );
      })}
    </ExerciseCard>
  );
}
