import { StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows } from '../../../../theme';

const RADIO = 22;
/** Figma: kółko z ptaszkiem ma 11 pt; ikona lucide ma margines, więc 13. */
export const CHECK_SIZE = 13;
export const CHECK_STROKE = 1.5;

const BORDER = 1;

export const styles = StyleSheet.create({
  // Figma: padding 15 / 11 (z ramką), wysokość min. 50.
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 50,
    paddingHorizontal: 15 - BORDER,
    paddingVertical: 11 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.bubble,
    borderColor: colors.optionBorder,
    backgroundColor: colors.optionSurface,
    boxShadow: shadows.chatOption,
  },
  cardSelected: {
    borderColor: colors.chatOptionSelectedBorder,
    backgroundColor: colors.primary,
    boxShadow: shadows.chatOptionSelected,
  },
  radio: {
    width: RADIO,
    height: RADIO,
    borderRadius: RADIO / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.optionBorder,
  },
  radioSelected: {
    backgroundColor: colors.chatOptionSelectedBorder,
  },
  text: {
    flex: 1,
    fontFamily: fonts.manrope.medium,
    fontSize: 10,
    lineHeight: 14,
    color: colors.chatOptionText,
  },
  textSelected: {
    fontFamily: fonts.manrope.bold,
    color: colors.white,
  },
});
