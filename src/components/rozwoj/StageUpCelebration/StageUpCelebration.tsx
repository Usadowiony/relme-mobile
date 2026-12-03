import { useEffect } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { colors } from '../../../theme';
import { STAGE_LINES, STAGE_NAMES, GROWTH_STAGES, type GrowthCelebration } from '../../../types/rozwoj.types';
import { plural } from '../../../utils/plural';
import { successHaptic } from '../../../utils/haptics';
import { Cherry } from '../Cherry';
import { styles, PLANT_WIDTH, RAYS_SIZE } from './StageUpCelebration.styles';

/** Najpierw chwilę widać poprzedni etap, potem płynne przejście (crossfade + odbicie). */
const SWAP_DELAY = 450;
const SWAP_MS = 300;
/** Jeden obrót promieni (ms) – powoli, bez pośpiechu. */
const RAYS_TURN_MS = 24000;
const RAY_COUNT = 14;

/** Promienie jako trójkąty od środka (viewBox 100×100). */
const RAYS = Array.from({ length: RAY_COUNT }, (_, i) => {
  const a = (i / RAY_COUNT) * Math.PI * 2;
  const half = Math.PI / RAY_COUNT / 2.2;
  const p = (angle: number) => `${50 + Math.cos(angle) * 70},${50 + Math.sin(angle) * 70}`;
  return `50,50 ${p(a - half)} ${p(a + half)}`;
});

/**
 * Okno „nowy etap” po ukończeniu modułu (R3): mini-scena z wiśnią,
 * poprzedni etap przechodzi w nowy, lekka wibracja. Raz na etap –
 * o tym decyduje baza (claim_growth_celebration).
 */
export function StageUpCelebration({
  celebration,
  onClose,
}: {
  celebration: GrowthCelebration | null;
  onClose: () => void;
}) {
  const swap = useSharedValue(0);
  const bounce = useSharedValue(1);
  const spin = useSharedValue(0);
  const visible = celebration !== null;

  useEffect(() => {
    if (!visible) return;
    successHaptic();
    swap.set(0);
    swap.set(withDelay(SWAP_DELAY, withTiming(1, { duration: SWAP_MS })));
    bounce.set(1);
    const pop = withSequence(withTiming(1.08, { duration: SWAP_MS * 0.6 }), withTiming(1, { duration: SWAP_MS }));
    bounce.set(withDelay(SWAP_DELAY, pop));
    spin.set(0);
    spin.set(withRepeat(withTiming(360, { duration: RAYS_TURN_MS, easing: Easing.linear }), -1, false));
    return () => cancelAnimation(spin);
  }, [visible, swap, bounce, spin]);

  const oldStyle = useAnimatedStyle(() => ({ opacity: 1 - swap.get() }));
  const newStyle = useAnimatedStyle(() => ({ opacity: swap.get(), transform: [{ scale: bounce.get() }] }));
  const raysStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${spin.get()}deg` }] }));

  if (!celebration) return null;
  const to = Math.min(GROWTH_STAGES, Math.max(1, celebration.to_stage));
  const from = Math.min(to, Math.max(1, celebration.from_stage));
  const done = celebration.modules_done;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <View style={styles.scene}>
            <Animated.View style={[styles.rays, raysStyle]} pointerEvents="none">
              <Svg width={RAYS_SIZE} height={RAYS_SIZE} viewBox="0 0 100 100">
                {RAYS.map((points, i) => (
                  <Polygon key={i} points={points} fill={colors.stageRays} />
                ))}
              </Svg>
            </Animated.View>
            <View style={styles.plantBox}>
              <Animated.View style={[styles.plantLayer, oldStyle]}>
                <Cherry stage={from} width={PLANT_WIDTH} />
              </Animated.View>
              <Animated.View style={[styles.plantLayer, newStyle]}>
                <Cherry stage={to} width={PLANT_WIDTH} />
              </Animated.View>
            </View>
            <View style={styles.shelf} />
          </View>

          <View style={styles.body}>
            <Text style={styles.kicker}>
              Nowy etap · {to} z {GROWTH_STAGES}
            </Text>
            <Text style={styles.title}>{STAGE_NAMES[to - 1]}</Text>
            <Text style={styles.text}>
              {STAGE_LINES[to - 1]}
              {done > 0 ? ` To ${done} ${plural(done, 'moduł', 'moduły', 'modułów')} pracy nad sobą.` : ''}
            </Text>
            <Pressable onPress={onClose} accessibilityRole="button">
              {({ pressed }) => (
                <View style={[styles.button, pressed && styles.buttonPressed]}>
                  <Text style={styles.buttonText}>Dalej</Text>
                </View>
              )}
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}
