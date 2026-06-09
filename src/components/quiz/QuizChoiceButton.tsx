import React from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  interpolateColor,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';

// ─────────────────────────────────────────────────────────────
// QuizChoiceButton — Kafel odpowiedzi (single / multi)
//
// Duży, wyrazisty przycisk z animacją zaznaczenia.
// ─────────────────────────────────────────────────────────────

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props {
  label: string;
  selected: boolean;
  onPress: () => void;
  /** Tryb multi — checkbox-style z ikoną, single — radio-style */
  mode: 'single' | 'multi';
  /** Zablokowany (np. maks. 3 zaznaczone w multi) */
  disabled?: boolean;
}

export function QuizChoiceButton({ label, selected, onPress, mode, disabled = false }: Props) {
  const scale = useSharedValue(1);

  const handlePress = () => {
    if (disabled && !selected) return;

    // Micro-animacja kliknięcia
    scale.value = withSequence(
      withSpring(0.96, { damping: 15, stiffness: 400 }),
      withSpring(1, { damping: 12, stiffness: 300 }),
    );

    onPress();
  };

  const animatedContainer = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      selected ? 1 : 0,
      [0, 1],
      ['#FFFFFF', '#EBF5FF'],
    );

    const borderColor = interpolateColor(
      selected ? 1 : 0,
      [0, 1],
      ['#E0E0E0', '#208AEF'],
    );

    return {
      backgroundColor: withTiming(backgroundColor, { duration: 200 }),
      borderColor: withTiming(borderColor, { duration: 200 }),
      transform: [{ scale: scale.value }],
      opacity: withTiming(disabled && !selected ? 0.5 : 1, { duration: 200 }),
    };
  });

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[styles.container, animatedContainer]}
      disabled={disabled && !selected}
    >
      {/* Ikona radio/checkbox */}
      <View style={[
        styles.indicator,
        mode === 'multi' ? styles.indicatorSquare : styles.indicatorCircle,
        selected && styles.indicatorSelected,
      ]}>
        {selected && (
          <Text style={styles.checkmark}>✓</Text>
        )}
      </View>

      {/* Tekst odpowiedzi */}
      <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={4}>
        {label}
      </Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 2,
    marginBottom: 10,
    minHeight: 58,
  },
  indicator: {
    width: 26,
    height: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    borderWidth: 2,
    borderColor: '#D0D0D0',
    backgroundColor: '#FAFAFA',
  },
  indicatorCircle: {
    borderRadius: 13,
  },
  indicatorSquare: {
    borderRadius: 6,
  },
  indicatorSelected: {
    borderColor: '#208AEF',
    backgroundColor: '#208AEF',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  label: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    fontWeight: '500',
  },
  labelSelected: {
    color: '#1A1A1A',
    fontWeight: '600',
  },
});
