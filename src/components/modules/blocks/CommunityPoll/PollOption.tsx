import { useEffect } from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { styles, BAR_FILL_MS, RESULT_FADE_MS } from './PollOption.styles';

// ─────────────────────────────────────────────────────────────
// Jedna odpowiedź sondażu.
//
// Przed głosowaniem:            Po głosowaniu (wyniki):
// ┌──────────────────────┐      ┌──────────────────────┐
// │ Lepsza komunikacja   │      │ Lepsza komunikacja   │
// └──────────────────────┘      │ ███░░░░░░░░░░░░  6%  │
//                               └──────────────────────┘
// Wybrana odpowiedź: tło primary, biały tekst i białe wypełnienie paska.
// ─────────────────────────────────────────────────────────────

export function PollOption({
  label,
  selected,
  percent,
  disabled,
  onPress,
}: {
  label: string;
  selected: boolean;
  /** Udział w głosach (0–100); null = wyniki jeszcze niewidoczne. */
  percent: number | null;
  disabled: boolean;
  onPress: () => void;
}) {
  const showResult = percent !== null;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || showResult}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected, disabled: disabled || showResult }}
      accessibilityLabel={showResult ? `${label}, ${percent}%` : label}
    >
      <View style={[styles.card, selected && styles.cardSelected]}>
        <Text style={[styles.label, selected && styles.labelSelected]}>{label}</Text>
        {showResult && <ResultBar percent={percent} selected={selected} />}
      </View>
    </Pressable>
  );
}

function ResultBar({ percent, selected }: { percent: number; selected: boolean }) {
  const fill = useSharedValue(0);

  useEffect(() => {
    fill.value = withTiming(percent, { duration: BAR_FILL_MS, easing: Easing.out(Easing.cubic) });
  }, [fill, percent]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${fill.value}%` }));

  return (
    <Animated.View entering={FadeIn.duration(RESULT_FADE_MS)} style={styles.resultRow}>
      <View style={[styles.track, selected && styles.trackSelected]}>
        <Animated.View style={[styles.fill, selected && styles.fillSelected, fillStyle]} />
      </View>
      <Text style={[styles.percent, selected && styles.percentSelected]}>{percent}%</Text>
    </Animated.View>
  );
}
