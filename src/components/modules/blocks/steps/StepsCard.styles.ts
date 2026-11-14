import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';
import { STEP_NUMBER_SIZE } from './StepNumber.styles';

/** Figma: padding karty 24 / 18, odstęp 22, separator 25 pt. */
const PAD_H = 18;
const GAP = 22;
const SEPARATOR = 25;
/** Oś zaczyna się i kończy 6 pt od kółek. */
const AXIS_INSET = 6;

export const styles = StyleSheet.create({
  card: {
    gap: GAP,
    paddingVertical: 24 - B,
    paddingHorizontal: PAD_H - B,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  // Od kółka tego kroku do kółka następnego (przez odstęp, separator, odstęp).
  axis: {
    position: 'absolute',
    left: STEP_NUMBER_SIZE / 2 - 0.5,
    top: STEP_NUMBER_SIZE + AXIS_INSET,
    bottom: -(GAP + SEPARATOR + GAP) + AXIS_INSET,
  },
  // Ostatni krok: oś schodzi do separatora nad przyciskami.
  axisLast: {
    bottom: -(GAP + SEPARATOR / 2),
  },
  body: {
    flex: 1,
    gap: 14,
  },
  texts: {
    gap: 6,
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 12,
    lineHeight: 18,
    color: colors.black,
  },
  subtitle: {
    fontFamily: fonts.manrope.regular,
    fontSize: 11,
    lineHeight: 18,
    color: colors.black,
  },
  // Linia przez całą szerokość karty (wychodzi poza padding).
  separator: {
    height: SEPARATOR,
    justifyContent: 'center',
    marginHorizontal: -(PAD_H - B),
  },
  separatorLine: {
    height: 1,
    backgroundColor: colors.cardBorder,
  },
});
