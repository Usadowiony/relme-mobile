import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

/** Rozpoczęty moduł bez zaliczonych widoków też pokazuje kawałek żółci. */
export const MIN_PARTIAL = 0.15;

export const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
    gap: 4,
  },
  segment: {
    flex: 1,
    height: 8,
    borderRadius: 4,
    overflow: 'hidden',
    backgroundColor: colors.pathTrack,
  },
  done: {
    backgroundColor: colors.pathBlue,
  },
  partial: {
    height: '100%',
    backgroundColor: colors.pathYellow,
  },
});
