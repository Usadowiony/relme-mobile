import { useEffect, useMemo } from 'react';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Defs, Polygon, RadialGradient, Stop } from 'react-native-svg';
import { colors } from '../../../theme';
import { styles, RAYS_SIZE, RAY_COUNT, RAY_HALF_ANGLE, TURN_DURATION, RAY_OPACITY } from './RotatingRays.styles';

/** Żółte promienie powoli kręcące się pod rozpoczętym modułem; wygasają ku krawędziom. */
export function RotatingRays() {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(withTiming(360, { duration: TURN_DURATION, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(rotation);
  }, [rotation]);

  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${rotation.value}deg` }] }));

  const polygons = useMemo(() => {
    const c = RAYS_SIZE / 2;
    const rad = (deg: number) => (deg * Math.PI) / 180;
    return Array.from({ length: RAY_COUNT }, (_, i) => {
      const angle = (360 / RAY_COUNT) * i;
      const r = i % 2 === 0 ? c : c * 0.8; // na przemian dłuższe i krótsze
      const p = (a: number) => `${c + r * Math.cos(rad(a))},${c + r * Math.sin(rad(a))}`;
      return `${c},${c} ${p(angle - RAY_HALF_ANGLE)} ${p(angle + RAY_HALF_ANGLE)}`;
    });
  }, []);

  return (
    <Animated.View style={[styles.root, style]} pointerEvents="none">
      <Svg width={RAYS_SIZE} height={RAYS_SIZE}>
        <Defs>
          <RadialGradient id="rays-fade" cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={colors.pathYellow} stopOpacity={RAY_OPACITY.inner} />
            <Stop offset="0.45" stopColor={colors.pathYellow} stopOpacity={RAY_OPACITY.middle} />
            <Stop offset="1" stopColor={colors.pathYellow} stopOpacity={RAY_OPACITY.outer} />
          </RadialGradient>
        </Defs>
        {polygons.map((points, i) => (
          <Polygon key={i} points={points} fill="url(#rays-fade)" />
        ))}
      </Svg>
    </Animated.View>
  );
}
