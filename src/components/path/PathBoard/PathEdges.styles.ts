import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';
import type { EdgeStyle } from '../../../utils/pathBoard';

export const EDGE_WIDTH = 4;
export const EDGE_DASH = '9 7';
/** Odstęp linii od krawędzi koła modułu. */
export const EDGE_GAP = 8;

export const EDGE_COLORS: Record<EdgeStyle, string> = {
  done: colors.pathEdgeDone,
  blue: colors.pathEdgeBlue,
  yellow: colors.pathEdgeYellow,
  locked: colors.pathEdgeLocked,
};

export const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
