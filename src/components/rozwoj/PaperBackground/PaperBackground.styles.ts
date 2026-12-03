import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

/** Bok kratki zeszytu (pt). */
export const PAPER_CELL = 20;
/** Położenie linii marginesu od lewej (pt); treść strony zaczyna się za nią. */
export const MARGIN_X = 36;

export const styles = StyleSheet.create({
  fill: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.paper,
  },
  muted: {
    backgroundColor: colors.neutral,
  },
  marginLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1.5,
    backgroundColor: colors.paperMargin,
  },
  marginFirst: {
    left: MARGIN_X,
  },
  marginSecond: {
    left: MARGIN_X + 4,
  },
});
