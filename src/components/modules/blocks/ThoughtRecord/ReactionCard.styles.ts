import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { STEP_NUMBER_SIZE } from '../steps/StepNumber.styles';

/** Figma: odstęp między etapami reakcji. */
const ROW_GAP = 15;

export const styles = StyleSheet.create({
  timeline: {
    gap: ROW_GAP,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 14,
  },
  // Oś od kółka do kółka następnego etapu.
  axis: {
    position: 'absolute',
    left: STEP_NUMBER_SIZE / 2 - 0.5,
    top: STEP_NUMBER_SIZE,
    bottom: -ROW_GAP,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  stepTitle: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.ink,
  },
  stepText: {
    fontFamily: fonts.dmSans.regular,
    fontSize: 12,
    lineHeight: 18,
    color: colors.betterBubbleText,
  },
});
