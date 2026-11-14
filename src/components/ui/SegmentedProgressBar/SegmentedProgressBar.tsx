import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { colors } from '../../../theme';
import { styles, PULSE_DURATION_MS, segmentGap } from './SegmentedProgressBar.styles';

// ─────────────────────────────────────────────────────────────
// Pasek postępu z kafelkami: jeden kafelek na etap.
//   done    – etap zaliczony (primary-darken)
//   current – etap, na którym jesteś (pulsuje primary-darken ↔ primary-soft)
//   todo    – etap przed Tobą (gray)
// Szerokość i wysokość paska są stałe, kafelki dzielą ją po równo.
// ─────────────────────────────────────────────────────────────

export type SegmentState = 'done' | 'current' | 'todo';

export function SegmentedProgressBar({ segments }: { segments: SegmentState[] }) {
  const gap = segmentGap(segments.length);

  return (
    <View style={[styles.track, { gap }]} accessibilityRole="progressbar">
      {segments.map((state, i) =>
        state === 'current' ? (
          <PulsingSegment key={i} />
        ) : (
          <View key={i} style={[styles.segment, state === 'done' ? styles.done : styles.todo]} />
        ),
      )}
    </View>
  );
}

function PulsingSegment() {
  const phase = useSharedValue(0);

  useEffect(() => {
    phase.value = withRepeat(
      withTiming(1, { duration: PULSE_DURATION_MS, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
    return () => cancelAnimation(phase);
  }, [phase]);

  const pulseStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      phase.value,
      [0, 1],
      [colors.primaryDarken, colors.primarySoft],
    ),
  }));

  return <Animated.View style={[styles.segment, pulseStyle]} />;
}
