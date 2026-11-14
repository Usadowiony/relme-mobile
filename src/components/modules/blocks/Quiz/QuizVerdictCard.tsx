import { Fragment } from 'react';
import { View, Text } from 'react-native';
import Check from 'lucide-react-native/icons/check';
import X from 'lucide-react-native/icons/x';
import type { QuizOption } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { RichText } from '../../../ui/RichText';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { styles, MARK_ICON_SIZE, MARK_STROKE } from './QuizVerdictCard.styles';

// ─────────────────────────────────────────────────────────────
// Odpowiedzi na ekranie wyjaśnienia (styl przewodni, jak kroki w Dzienniku):
// ┌──────────────────────────────────────────────┐
// │ [ Pogłębianie bliskości                ✓ ]    │  ← zaznaczona, poprawna
// │ Prawidłowa odpowiedź!                         │
// │ Wyjaśnienie…                                  │
// │──────────────────────────────────────────────│
// │ [ Wspólny rozwój                       ✕ ]    │  ← zaznaczona, błędna
// │ Dlaczego to zła odpowiedź?                    │
// └──────────────────────────────────────────────┘
// Tylko zaznaczone odpowiedzi – poprawnych, których nie zaznaczono, nie
// zdradzamy (decyzja autora 14.11.2026).
// ─────────────────────────────────────────────────────────────

type Kind = 'correct' | 'wrong';

const TITLE: Record<Kind, string> = {
  correct: 'Prawidłowa odpowiedź!',
  wrong: 'Dlaczego to zła odpowiedź?',
};

export function QuizVerdictCard({ options, picks }: { options: QuizOption[]; picks: string[] }) {
  const picked = picks
    .map((id) => options.find((o) => o.id === id))
    .filter((o): o is QuizOption => !!o);
  const rows = picked.map((option) => ({
    option,
    kind: (option.is_correct ? 'correct' : 'wrong') as Kind,
  }));

  return (
    <ExerciseCard style={styles.card}>
      {rows.map(({ option, kind }, i) => {
        const Mark = kind === 'wrong' ? X : Check;
        return (
          <Fragment key={option.id}>
            {i > 0 && (
              <View style={styles.separator}>
                <View style={styles.separatorLine} />
              </View>
            )}

            <View style={[styles.answer, styles[`${kind}Answer`]]}>
              <Text style={[styles.answerLabel, styles[`${kind}Text`]]}>{option.text}</Text>
              <View style={[styles.mark, styles[`${kind}Mark`]]}>
                <Mark size={MARK_ICON_SIZE} color={colors.verdictMark} strokeWidth={MARK_STROKE} absoluteStrokeWidth />
              </View>
            </View>

            <View style={styles.verdict}>
              <Text style={[styles.verdictTitle, styles[`${kind}Title`]]}>{TITLE[kind]}</Text>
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
