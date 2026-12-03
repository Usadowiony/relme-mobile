import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

/** Czas przewrócenia kartki (ms). */
export const TURN_MS = 280;

export const styles = StyleSheet.create({
  area: {
    flex: 1,
    backgroundColor: colors.overviewBackground,
  },
  zoomed: {
    overflow: 'hidden',
  },
  /** Kartka; cień przy prawej krawędzi widać tylko, gdy kartka jedzie. */
  slot: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.paper,
    boxShadow: `6px 0px 14px 0px ${colors.pageEdgeShadow}`,
  },
});
