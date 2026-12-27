import { StyleSheet } from 'react-native';
import { colors } from '../../../theme';

export const X_SIZE = 14;
export const X_STROKE = 3;
/** O tyle krzyżyk wystaje poza róg karty. */
const OVERHANG = 8;

export const styles = StyleSheet.create({
  list: {
    gap: 14,
  },
  /** Miejsce na krzyżyk: musi leżeć w środku rodzica, żeby Android go klikał. */
  removable: {
    paddingTop: OVERHANG,
    paddingRight: OVERHANG,
    marginTop: -OVERHANG,
    marginRight: -OVERHANG,
  },
  corner: {
    position: 'absolute',
    top: 0,
    right: 0,
  },
  remove: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.diaryCardBorder,
    backgroundColor: colors.white,
  },
  pressed: {
    transform: [{ scale: 0.92 }],
  },
});
