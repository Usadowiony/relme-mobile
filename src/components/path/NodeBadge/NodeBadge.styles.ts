import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

/** Odstęp badge'a od dolnej krawędzi modułu (z „spodem” modułu). */
export const BADGE_GAP = 16;
/** Szerokość pasa, na środku którego stoi badge. */
export const ROW_WIDTH = 160;
const POINTER = 10;

export const styles = StyleSheet.create({
  row: {
    position: 'absolute',
    width: ROW_WIDTH,
    alignItems: 'center',
    zIndex: 10,
  },
  wrap: {
    alignItems: 'center',
  },
  pressed: {
    transform: [{ translateY: 2 }],
  },
  badge: {
    paddingVertical: 5,
    paddingHorizontal: 11,
    borderRadius: 8,
    borderWidth: 1.5,
  },
  yellow: {
    backgroundColor: colors.pathYellow,
    borderColor: colors.pathYellowDark,
    boxShadow: `0px 2px 0px 0px ${colors.pathYellowDark}`,
  },
  blue: {
    backgroundColor: colors.pathBlue,
    borderColor: colors.pathBlueDark,
    boxShadow: `0px 2px 0px 0px ${colors.pathBlueDark}`,
  },
  /** „Dzióbek” wskazujący moduł: obrócony kwadrat nad badge (rysowany pod nim). */
  pointer: {
    position: 'absolute',
    top: -POINTER / 2 + 1,
    width: POINTER,
    height: POINTER,
    borderWidth: 1.5,
    borderRadius: 1.5,
    transform: [{ rotate: '45deg' }],
    boxShadow: 'none',
  },
  text: {
    fontFamily: fonts.outfit.bold,
    fontSize: 14,
    lineHeight: 17,
  },
  textYellow: {
    color: colors.pathOnYellow,
  },
  textBlue: {
    color: colors.white,
  },
});
