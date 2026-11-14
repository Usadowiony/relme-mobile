import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { ChatAvatar } from '../../shared/ChatAvatar';
import { styles, DOT_COUNT, DOT_STEP_MS, DOT_PULSE_MS, DOT_MIN_OPACITY } from './TypingBubble.styles';

// ─────────────────────────────────────────────────────────────
// „Rozmówca pisze…”: dymek rozmówcy z trzema pulsującymi kropkami,
// widoczny chwilę przed jego odpowiedzią.
// ─────────────────────────────────────────────────────────────

export function TypingBubble() {
  return (
    <Animated.View
      entering={FadeIn.duration(200)}
      style={styles.row}
      accessibilityLabel="Rozmówca pisze"
    >
      <ChatAvatar />
      <View style={styles.bubble}>
        {Array.from({ length: DOT_COUNT }, (_, i) => (
          <Dot key={i} index={i} />
        ))}
      </View>
    </Animated.View>
  );
}

function Dot({ index }: { index: number }) {
  const opacity = useSharedValue(DOT_MIN_OPACITY);

  useEffect(() => {
    opacity.value = withDelay(
      index * DOT_STEP_MS,
      withRepeat(
        withSequence(
          withTiming(1, { duration: DOT_PULSE_MS }),
          withTiming(DOT_MIN_OPACITY, { duration: DOT_PULSE_MS }),
        ),
        -1,
      ),
    );
  }, [opacity, index]);

  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return <Animated.View style={[styles.dot, style]} />;
}
