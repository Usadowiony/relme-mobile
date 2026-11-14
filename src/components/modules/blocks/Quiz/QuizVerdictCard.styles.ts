import { StyleSheet } from 'react-native';
import { colors, fonts, radii } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

export const MARK_ICON_SIZE = 12;
export const MARK_STROKE = 1.5;

const PAD_H = 18;
const ANSWER_BORDER = 1.5;
const MARK = 18;

// Wymiary jak w kartach kroków Dziennika (StepVerdictCard, Figma 1025:795).
export const styles = StyleSheet.create({
  card: {
    gap: 14,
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
  answer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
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
