import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

/** Czas jednej fazy pulsowania (tam i z powrotem = 2×). */
export const PULSE_DURATION_MS = 1400;

const SEGMENT_HEIGHT = 5;

/** Odstęp między kafelkami maleje, gdy etapów jest dużo. */
export function segmentGap(count: number): number {
  if (count > 20) return 2;
  if (count > 12) return 3;
  return 5;
}

export const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    width: '100%',
    height: SEGMENT_HEIGHT,
  },
  segment: {
    flex: 1,
    height: SEGMENT_HEIGHT,
    borderRadius: SEGMENT_HEIGHT / 2,
  },
  done: {
    backgroundColor: colors.primaryDarken,
  },
  todo: {
    backgroundColor: colors.gray,
  },
});
