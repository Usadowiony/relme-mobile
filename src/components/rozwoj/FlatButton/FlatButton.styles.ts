import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderWidth: 2,
  },
  sm: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 12,
  },
  lg: {
    paddingVertical: 13,
    paddingHorizontal: 18,
    borderRadius: 16,
  },
  coral: {
    borderColor: colors.celebrateButtonEdge,
    backgroundColor: colors.celebrateButton,
    boxShadow: `0px 4px 0px 0px ${colors.celebrateButtonEdge}`,
  },
  gold: {
    borderColor: colors.thenNowGoldBorder,
    backgroundColor: colors.thenNowGold,
    boxShadow: `0px 3px 0px 0px ${colors.thenNowGoldBorder}`,
  },
  white: {
    borderColor: colors.pathTrack,
    backgroundColor: colors.white,
    boxShadow: `0px 3px 0px 0px ${colors.pathTrack}`,
  },
  teal: {
    borderColor: colors.pathBlueDark,
    backgroundColor: colors.pathBlue,
    boxShadow: `0px 4px 0px 0px ${colors.pathBlueDark}`,
  },
  tealOutline: {
    borderColor: colors.pathBlue,
    backgroundColor: colors.white,
    boxShadow: `0px 3px 0px 0px ${colors.pathBlue}`,
  },
  pressed: {
    transform: [{ translateY: 3 }],
    boxShadow: 'none',
  },
  disabled: {
    borderColor: colors.disabled,
    backgroundColor: colors.disabled,
    boxShadow: 'none',
  },
  text: {
    flexShrink: 1,
    textAlign: 'center',
    fontFamily: fonts.outfit.extrabold,
  },
  smText: {
    fontSize: 14,
    lineHeight: 18,
  },
  lgText: {
    fontSize: 16,
    lineHeight: 20,
  },
  coralText: {
    color: colors.white,
  },
  goldText: {
    color: colors.pathInk,
  },
  whiteText: {
    color: colors.pathInk,
  },
  tealText: {
    color: colors.white,
  },
  tealOutlineText: {
    color: colors.pathBlue,
  },
  disabledText: {
    color: colors.disabledText,
  },
});
