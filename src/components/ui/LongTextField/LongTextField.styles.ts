import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  box: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    gap: 5,
    borderRadius: 18,
    borderWidth: 2,
    backgroundColor: colors.white,
  },
  teal: {
    borderColor: colors.pathBlue,
    boxShadow: `0px 3px 0px 0px ${colors.openFieldEdge}`,
  },
  tealFocused: {
    borderColor: colors.pathBlueDark,
  },
  coral: {
    borderColor: colors.openCoral,
    boxShadow: `0px 3px 0px 0px ${colors.openChangeEdge}`,
  },
  coralFocused: {
    borderColor: colors.celebrateButtonEdge,
  },
  disabled: {
    opacity: 0.6,
  },
  label: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  tealLabel: {
    color: colors.pathBlue,
  },
  coralLabel: {
    color: colors.openCoral,
  },
  text: {
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 23,
    color: colors.pathInk,
  },
  input: {
    minHeight: 110,
    maxHeight: 210,
    padding: 0,
  },
  compact: {
    minHeight: 48,
    maxHeight: 120,
  },
  counter: {
    alignSelf: 'flex-end',
    fontFamily: fonts.outfit.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.tabInactive,
  },
});
