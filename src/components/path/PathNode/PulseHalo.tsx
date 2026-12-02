import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { styles, WAVE_DURATION, WAVE_SCALE } from './PulseHalo.styles';

/** Poświata pod dostępnym modułem + subtelna fala rozchodząca się na zewnątrz. */
export function PulseHalo() {
  return (
    <View style={styles.root} pointerEvents="none">
      <Wave delay={0} />
      <Wave delay={WAVE_DURATION / 2} />
      <View style={styles.ring} />
      <View style={styles.halo} />
    </View>
  );
}

function Wave({ delay }: { delay: number }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(
      delay,
      withRepeat(withTiming(1, { duration: WAVE_DURATION, easing: Easing.out(Easing.quad) }), -1, false),
    );
    return () => cancelAnimation(progress);
  }, [delay, progress]);

  const style = useAnimatedStyle(() => ({
    opacity: 0.8 * (1 - progress.value),
    transform: [{ scale: 1 + (WAVE_SCALE - 1) * progress.value }],
  }));

  return <Animated.View style={[styles.wave, style]} />;
}
