import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderTopWidth: 1.5,
    borderTopColor: colors.diaryCardBorder,
    backgroundColor: colors.diaryToolbar,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: colors.white,
  },
  clipping: {
    borderColor: colors.pathBlueDark,
  },
  thenNow: {
    borderColor: colors.thenNowGoldBorder,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  text: {
    fontFamily: fonts.outfit.bold,
    fontSize: 14,
    lineHeight: 18,
  },
  clippingText: {
    color: colors.pathBlueDark,
  },
  thenNowText: {
    color: colors.thenNowGoldText,
  },
  spacer: {
    flex: 1,
  },
  done: {
    color: colors.pathBlue,
  },
});
