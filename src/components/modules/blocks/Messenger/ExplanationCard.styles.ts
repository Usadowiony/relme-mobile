import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

export const MARK_SIZE = 19;
export const MARK_STROKE = 1.5;

export const styles = StyleSheet.create({
  // Figma: padding 24 / 18, odstęp 22. Biała karta: shared/ExerciseCard.
  card: {
    gap: 22,
    paddingVertical: 24 - B,
    paddingHorizontal: 18 - B,
  },
  content: {
    gap: 22,
  },
  texts: {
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
  points: {
    gap: 6,
    marginTop: 6,
    paddingLeft: 6,
  },
  pointRow: {
    flexDirection: 'row',
    gap: 8,
  },
  pointText: {
    flex: 1,
  },
});
