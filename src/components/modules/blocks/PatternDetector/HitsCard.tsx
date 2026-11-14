import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import FlagTriangleRight from 'lucide-react-native/icons/flag-triangle-right';
import type { PatternFlagKind } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { FLAG_KINDS, type KindCounts } from './patternFlow';
import { styles, ICON_SIZE, ICON_STROKE } from './HitsCard.styles';

// ─────────────────────────────────────────────────────────────
// „Twoje trafienia” (Figma 1065:1104):
// ┌──────────────────────────────────────────────┐
// │ Twoje trafienia                               │
// │ (⚐) Red flag                         [ 1/2 ]  │  ← oznaczone / wymagane
// │     Sygnał ostrzegawczy                       │
// │ (⚐) Green flag                       [ 0/1 ]  │
// │     Pozytywny sygnał                          │
// │──────────────────────────────────────────────│
// │ [ footer: Sprawdź odpowiedź / wynik ]          │
// └──────────────────────────────────────────────┘
// Licznik powyżej wymaganej liczby (np. 3/2) jest wyróżniony – wtedy
// „Sprawdź odpowiedź” zostaje nieaktywne.
// ─────────────────────────────────────────────────────────────

const KIND_TEXT: Record<PatternFlagKind, { label: string; long: string }> = {
  red: { label: 'Red flag', long: 'Sygnał ostrzegawczy' },
  green: { label: 'Green flag', long: 'Pozytywny sygnał' },
};

export function HitsCard({
  marked,
  required,
  footer,
}: {
  marked: KindCounts;
  required: KindCounts;
  footer: ReactNode;
}) {
  return (
    <ExerciseCard style={styles.card}>
      <View style={styles.hits}>
        <Text style={styles.title} accessibilityRole="header">
          Twoje trafienia
        </Text>

        {FLAG_KINDS.map((kind) => {
          const over = marked[kind] > required[kind];
          const accent = kind === 'red' ? colors.patternRed : colors.patternGreen;
          return (
            <View
              key={kind}
              style={styles.row}
              accessible
              accessibilityLabel={`${KIND_TEXT[kind].label}: ${marked[kind]} z ${required[kind]}`}
            >
              <View style={[styles.badge, styles[`${kind}Badge`]]}>
                <FlagTriangleRight size={ICON_SIZE} color={accent} strokeWidth={ICON_STROKE} absoluteStrokeWidth />
              </View>
              <View style={styles.texts}>
                <Text style={styles.label}>{KIND_TEXT[kind].label}</Text>
                <Text style={styles.long}>{KIND_TEXT[kind].long}</Text>
              </View>
              <View style={[styles.count, styles[`${kind}Count`], over && styles.countOver]}>
                <Text style={[styles.countText, { color: accent }, over && styles.countOverText]}>
                  {`${marked[kind]}/${required[kind]}`}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      <View style={styles.divider} />

      <View style={styles.footer}>{footer}</View>
    </ExerciseCard>
  );
}
