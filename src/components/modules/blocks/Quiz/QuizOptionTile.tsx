import { View, Text, Pressable } from 'react-native';
import Check from 'lucide-react-native/icons/check';
import X from 'lucide-react-native/icons/x';
import { colors } from '../../../../theme';
import { styles, MARK_SIZE, MARK_STROKE } from './QuizOptionTile.styles';

// ─────────────────────────────────────────────────────────────
// Odpowiedź quizu (zrzut autora 14.11.2026, kafelek jak w Sondażu):
//   idle      ( ○  Więcej wspólnego czasu )  szary, „twardy spód”
//   selected  ( •  Pogłębianie bliskości  )  primary; mała KROPKA w rozjaśnionym
//                                             kole (nie ✓ – przed sprawdzeniem nic
//                                             nie zdradza)
//   dimmed    jak idle, przygaszony (limit zaznaczeń osiągnięty)
//   correct   ( ✓  … )  zielony – zaznaczona i poprawna (po sprawdzeniu)
//   wrong     ( ✕  … )  czerwony – zaznaczona i błędna
//   inactive  jak idle, przygaszony – niezaznaczona po sprawdzeniu
// Na wypełnionym kafelku ikona jest biała w lekko rozjaśnionym kole (jak w mockupie).
// ─────────────────────────────────────────────────────────────

export type QuizOptionState = 'idle' | 'selected' | 'dimmed' | 'correct' | 'wrong' | 'inactive';

const A11Y_STATE: Partial<Record<QuizOptionState, string>> = {
  correct: 'zaznaczona, poprawna',
  wrong: 'zaznaczona, błędna',
};

export function QuizOptionTile({
  label,
  state,
  onPress,
}: {
  label: string;
  state: QuizOptionState;
  onPress?: () => void;
}) {
  const checked = state === 'correct' || state === 'wrong';
  const interactive = !!onPress && !checked && state !== 'inactive';
  const filled = state === 'selected' || checked;
  const status = A11Y_STATE[state];

  return (
    <Pressable
      onPress={onPress}
      disabled={!interactive}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: state === 'selected' || checked, disabled: !interactive }}
      accessibilityLabel={status ? `${label}, ${status}` : label}
    >
      <View style={[styles.tile, styles[state]]}>
        <View style={[styles.indicator, styles[`${state}Indicator`]]}>
          {state === 'selected' && <View style={styles.dot} />}
          {state === 'correct' && (
            <Check size={MARK_SIZE} color={colors.white} strokeWidth={MARK_STROKE} absoluteStrokeWidth />
          )}
          {state === 'wrong' && (
            <X size={MARK_SIZE} color={colors.white} strokeWidth={MARK_STROKE} absoluteStrokeWidth />
          )}
        </View>
        <Text style={[styles.label, filled && styles.labelFilled]}>{label}</Text>
      </View>
    </Pressable>
  );
}
