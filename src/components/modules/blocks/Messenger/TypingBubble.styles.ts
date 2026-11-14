import { StyleSheet } from 'react-native';
import { colors, radii } from '../../../../theme';

export const DOT_COUNT = 3;
/** Przesunięcie pulsu kolejnej kropki i czas połowy pulsu. */
export const DOT_STEP_MS = 160;
export const DOT_PULSE_MS = 380;
export const DOT_MIN_OPACITY = 0.3;

const DOT = 5;
const BORDER = 1;

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  // Ta sama wysokość co jednowierszowy dymek (8 + 15 + 8).
  bubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    height: 31,
    paddingHorizontal: 12 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.bubble,
    borderColor: colors.cardBorder,
    backgroundColor: colors.chatSurface,
  },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    backgroundColor: colors.dividerLabel,
  },
});
