import React, { useCallback } from 'react';
import { View, Text, StyleSheet, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  clamp,
} from 'react-native-reanimated';
import type { ScaleLabels } from '../../types/quiz.types';

// ─────────────────────────────────────────────────────────────
// QuizSlider — Suwak skali 1-10
//
// Chwytny thumb + etykiety start/mid/end.
// Snap do najbliższej wartości po puszczeniu.
// ─────────────────────────────────────────────────────────────

interface Props {
  labels: ScaleLabels;
  min?: number;
  max?: number;
  value: number | null;
  onValueChange: (value: number) => void;
}

const THUMB_SIZE = 32;
const TRACK_HEIGHT = 6;
const ACTIVE_TRACK_HEIGHT = 6;

export function QuizSlider({
  labels,
  min = 1,
  max = 10,
  value,
  onValueChange,
}: Props) {
  const trackWidth = useSharedValue(0);
  const thumbX = useSharedValue(0);
  const isDragging = useSharedValue(false);
  const steps = max - min;

  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    trackWidth.value = w;

    // Ustaw pozycję thumba na aktualną wartość
    if (value !== null) {
      const fraction = (value - min) / steps;
      thumbX.value = fraction * w;
    } else {
      // Domyślnie na środku
      thumbX.value = w / 2;
    }
  }, [value, min, steps]);

  const snapToValue = useCallback((val: number) => {
    onValueChange(val);
  }, [onValueChange]);

  const startX = useSharedValue(0);

  const pan = Gesture.Pan()
    .onBegin(() => {
      isDragging.value = true;
      startX.value = thumbX.value;
    })
    .onUpdate((e) => {
      const newX = clamp(startX.value + e.translationX, 0, trackWidth.value);
      thumbX.value = newX;
    })
    .onEnd(() => {
      isDragging.value = false;

      // Snap do najbliższego kroku
      const w = trackWidth.value;
      if (w === 0) return;

      const fraction = thumbX.value / w;
      const rawValue = min + fraction * steps;
      const snappedValue = Math.round(clamp(rawValue, min, max));

      // Animuj do snapniętej pozycji
      const snappedFraction = (snappedValue - min) / steps;
      thumbX.value = withSpring(snappedFraction * w, {
        damping: 20,
        stiffness: 300,
      });

      runOnJS(snapToValue)(snappedValue);
    });

  // Obsługa tap — kliknięcie na track ustawia wartość
  const tap = Gesture.Tap()
    .onEnd((e) => {
      const w = trackWidth.value;
      if (w === 0) return;

      const tapX = clamp(e.x, 0, w);
      const fraction = tapX / w;
      const rawValue = min + fraction * steps;
      const snappedValue = Math.round(clamp(rawValue, min, max));

      const snappedFraction = (snappedValue - min) / steps;
      thumbX.value = withSpring(snappedFraction * w, {
        damping: 20,
        stiffness: 300,
      });

      runOnJS(snapToValue)(snappedValue);
    });

  const composed = Gesture.Race(pan, tap);

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: thumbX.value - THUMB_SIZE / 2 }],
  }));

  const fillStyle = useAnimatedStyle(() => ({
    width: thumbX.value,
  }));

  // Generuj etykiety kroków
  const stepLabels = Array.from({ length: steps + 1 }, (_, i) => min + i);

  return (
    <View style={styles.container}>
      {/* Etykiety skali */}
      <View style={styles.labelsRow}>
        <Text style={styles.labelText}>{labels.start}</Text>
        <Text style={styles.labelText}>{labels.mid}</Text>
        <Text style={styles.labelText}>{labels.end}</Text>
      </View>

      {/* Track + Thumb */}
      <GestureDetector gesture={composed}>
        <View style={styles.trackContainer} onLayout={onLayout}>
          {/* Background track */}
          <View style={styles.track} />

          {/* Active fill */}
          <Animated.View style={[styles.trackFill, fillStyle]} />

          {/* Tick marks */}
          <View style={styles.tickContainer}>
            {stepLabels.map((_, i) => (
              <View
                key={i}
                style={[
                  styles.tick,
                  i === 0 && { left: 0 },
                  i === steps && { right: 0, left: undefined },
                  i > 0 && i < steps && { left: `${(i / steps) * 100}%` },
                ]}
              />
            ))}
          </View>

          {/* Thumb */}
          <Animated.View style={[styles.thumb, thumbStyle]}>
            {value !== null && (
              <Text style={styles.thumbValue}>{value}</Text>
            )}
          </Animated.View>
        </View>
      </GestureDetector>

      {/* Numery pod suwakiem */}
      <View style={styles.numbersRow}>
        <Text style={styles.numberText}>{min}</Text>
        <Text style={styles.numberText}>{Math.round((min + max) / 2)}</Text>
        <Text style={styles.numberText}>{max}</Text>
      </View>

      {/* Aktualna wartość */}
      {value !== null && (
        <Text style={styles.currentValue}>Twoja odpowiedź: {value}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 4,
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  labelText: {
    fontSize: 12,
    color: '#888',
    fontWeight: '500',
    maxWidth: '30%',
    textAlign: 'center',
  },
  trackContainer: {
    height: 44,
    justifyContent: 'center',
    position: 'relative',
  },
  track: {
    height: TRACK_HEIGHT,
    backgroundColor: '#E0E0E0',
    borderRadius: TRACK_HEIGHT / 2,
    position: 'absolute',
    left: 0,
    right: 0,
  },
  trackFill: {
    height: ACTIVE_TRACK_HEIGHT,
    backgroundColor: '#208AEF',
    borderRadius: ACTIVE_TRACK_HEIGHT / 2,
    position: 'absolute',
    left: 0,
  },
  tickContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '50%',
    height: 0,
  },
  tick: {
    position: 'absolute',
    width: 2,
    height: 10,
    backgroundColor: '#CCC',
    borderRadius: 1,
    top: -5,
  },
  thumb: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: THUMB_SIZE / 2,
    backgroundColor: '#208AEF',
    position: 'absolute',
    top: (44 - THUMB_SIZE) / 2,
    justifyContent: 'center',
    alignItems: 'center',
    // Fallback shadow for React Native Web / React Native >= 0.73
    boxShadow: '0px 2px 6px rgba(32, 138, 239, 0.3)',
    elevation: 5,
  },
  thumbValue: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '800',
  },
  numbersRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: 4,
  },
  numberText: {
    fontSize: 12,
    color: '#AAA',
    fontWeight: '600',
  },
  currentValue: {
    textAlign: 'center',
    marginTop: 16,
    fontSize: 15,
    fontWeight: '600',
    color: '#208AEF',
  },
});
