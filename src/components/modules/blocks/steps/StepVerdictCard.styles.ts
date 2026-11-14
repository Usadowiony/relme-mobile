import { StyleSheet } from 'react-native';
import { colors, fonts, radii } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

export const MARK_ICON_SIZE = 12;
export const MARK_STROKE = 1.5;

const PAD_H = 18;
const ANSWER_BORDER = 1.5;
const MARK = 18;

export const styles = StyleSheet.create({
  // Figma: padding 24 / 18, odstęp 22.
  card: {
    gap: 22,
    paddingVertical: 24 - B,
    paddingHorizontal: PAD_H - B,
  },
  separator: {
    height: 25,
    justifyContent: 'center',
    marginHorizontal: -(PAD_H - B),
  },
  separatorLine: {
    height: 1,
    backgroundColor: colors.cardBorder,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  texts: {
    flex: 1,
    gap: 4,
    paddingTop: 3,
  },
  title: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.black,
  },
  subtitle: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 12,
    lineHeight: 18,
    color: colors.black,
  },
  // Figma: ramka 282 pt wyśrodkowana w karcie, padding 22 / 15.
  answer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    marginHorizontal: 22,
    paddingHorizontal: 22 - ANSWER_BORDER,
    paddingVertical: 15 - ANSWER_BORDER,
    borderWidth: ANSWER_BORDER,
    borderRadius: radii.bubble,
    backgroundColor: colors.white,
  },
  correctAnswer: { borderColor: colors.verdictCorrect },
  wrongAnswer: { borderColor: colors.verdictWrong },
  answerLabel: {
    flex: 1,
    fontFamily: fonts.jakarta.bold,
    fontSize: 14,
    lineHeight: 18,
  },
  correctText: { color: colors.verdictCorrectText },
  wrongText: { color: colors.verdictWrongText },
  mark: {
    width: MARK,
    height: MARK,
    borderRadius: MARK / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  correctMark: { backgroundColor: colors.verdictCorrect },
  wrongMark: { backgroundColor: colors.verdictWrong },
  verdict: {
    gap: 14,
    paddingTop: 10,
  },
  verdictTitle: {
    fontFamily: fonts.jakarta.extrabold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 1,
  },
  correctTitle: { color: colors.verdictCorrectText },
  wrongTitle: { color: colors.verdictWrong },
  body: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 18,
    color: colors.inkBody,
  },
  strong: {
    fontFamily: fonts.jakarta.medium,
  },
});
