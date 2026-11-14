import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

export const ICON_SIZE = 18;
export const ICON_STROKE = 2;

export const styles = StyleSheet.create({
  // Figma: padding 18 (dół 24), odstęp 8.
  card: {
    gap: 8,
    paddingTop: 18 - B,
    paddingBottom: 24 - B,
    paddingHorizontal: 18 - B,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 37,
  },
  kicker: {
    flex: 1,
    fontFamily: fonts.dmSans.bold,
    fontSize: 12,
    lineHeight: 14,
    color: colors.chatText,
  },
  context: {
    gap: 4,
  },
  title: {
    fontFamily: fonts.manrope.extrabold,
    fontSize: 16,
    lineHeight: 26,
    color: colors.explanationText,
  },
  body: {
    fontFamily: fonts.manrope.medium,
    fontSize: 12,
    lineHeight: 18,
    color: colors.explanationText,
  },
  strong: {
    fontFamily: fonts.manrope.extrabold,
  },
  // Figma: dymek 16 pt pod opisem, 10 pt nad dolnym marginesem.
  message: {
    paddingTop: 16,
    paddingBottom: 10,
  },
});
