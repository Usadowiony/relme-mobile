import { StyleSheet } from 'react-native';
import { colors, fonts, shadows } from '../../../../theme';

export const STEP_NUMBER_SIZE = 30;
export const LOCK_SIZE = 14;
export const LOCK_STROKE = 1.5;

export const styles = StyleSheet.create({
  circle: {
    width: STEP_NUMBER_SIZE,
    height: STEP_NUMBER_SIZE,
    borderRadius: STEP_NUMBER_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  done: { backgroundColor: colors.stepDone },
  active: { backgroundColor: colors.stepActive },
  locked: { backgroundColor: colors.muted },
  correct: { backgroundColor: colors.verdictCorrect },
  wrong: { backgroundColor: colors.verdictWrong },
  plain: { backgroundColor: colors.reactionStep },
  number: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 14,
    lineHeight: 26,
    color: colors.white,
  },
  plainNumber: {
    fontSize: 13,
    color: colors.inkSlate,
  },
  glowBox: {
    padding: 3,
  },
  correctGlow: {
    boxShadow: shadows.verdictGlowCorrect,
  },
  wrongGlow: {
    boxShadow: shadows.verdictGlowWrong,
  },
});
