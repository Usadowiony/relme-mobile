import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const FADE_MS = 180;
export const ICON_SIZE = 15;

export const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 16,
    zIndex: 5,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.pathBlueDark,
    backgroundColor: colors.pathBlue,
    boxShadow: `0px 3px 0px 0px ${colors.pathBlueDark}, 0px 6px 10px 0px rgba(38, 56, 80, 0.18)`,
  },
  pressed: {
    transform: [{ translateY: 2 }],
    boxShadow: `0px 1px 0px 0px ${colors.pathBlueDark}`,
  },
  label: {
    fontFamily: fonts.outfit.bold,
    fontSize: 13,
    lineHeight: 16,
    color: colors.white,
  },
});
