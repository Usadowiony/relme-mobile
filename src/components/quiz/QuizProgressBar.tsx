import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';

// ─────────────────────────────────────────────────────────────
// QuizProgressBar — Sticky header z postępem
//
// ┌────────────────────────────────────┐
// │ ← Wstecz   PYTANIE 3 Z 12    25% │
// │ ████████████░░░░░░░░░░░░░░░░░░░░░ │
// └────────────────────────────────────┘
// ─────────────────────────────────────────────────────────────

interface Props {
  currentIndex: number;
  totalQuestions: number;
  progressPercent: number;
  canGoBack: boolean;
  onBack: () => void;
}

export function QuizProgressBar({
  currentIndex,
  totalQuestions,
  progressPercent,
  canGoBack,
  onBack,
}: Props) {
  const animatedWidth = useAnimatedStyle(() => ({
    width: withTiming(`${progressPercent}%`, {
      duration: 400,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    }),
  }));

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {/* Przycisk wstecz */}
        {canGoBack ? (
          <Pressable
            onPress={onBack}
            style={styles.backButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.backIcon}>←</Text>
          </Pressable>
        ) : (
          <View style={styles.backPlaceholder} />
        )}

        {/* Numer pytania */}
        <Text style={styles.questionNumber}>
          PYTANIE {currentIndex + 1} Z {totalQuestions}
        </Text>

        {/* Procent */}
        <Text style={styles.percentage}>{progressPercent}%</Text>
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, animatedWidth]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 18,
    color: '#333',
    fontWeight: '600',
  },
  backPlaceholder: {
    width: 40,
    height: 40,
  },
  questionNumber: {
    fontSize: 13,
    fontWeight: '700',
    color: '#666',
    letterSpacing: 1.5,
  },
  percentage: {
    fontSize: 13,
    fontWeight: '700',
    color: '#208AEF',
    width: 40,
    textAlign: 'right',
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#E8E8E8',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#208AEF',
    borderRadius: 3,
  },
});
