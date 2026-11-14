import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

export const ICON_SIZE = 18;
export const ICON_STROKE = 1.5;
export const LEGEND_ICON_SIZE = 12;

const PAD = 24;
const DOT = 17;
const DOT_BORDER = 1.5;

// Figma 1065:967: padding 24, licznik wyśrodkowany (32 pt), polecenie
// 2 pt niżej, tekst 24 pt pod poleceniem.
export const styles = StyleSheet.create({
  card: {
    gap: 24,
    paddingTop: PAD - B,
    paddingBottom: PAD - B,
    paddingHorizontal: PAD - B,
  },
  head: {
    alignItems: 'center',
    gap: 2,
  },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 32,
  },
  counterText: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 18,
    lineHeight: 32,
    color: colors.textDark,
  },
  dots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  // Puste kółko ciemne; oznaczone – w kolorze flagi (jasne wypełnienie).
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    borderWidth: DOT_BORDER,
    borderColor: colors.patternDotEmpty,
  },
  redDotFilled: { backgroundColor: colors.patternRedSurface, borderColor: colors.patternRed },
  greenDotFilled: { backgroundColor: colors.patternGreenSurface, borderColor: colors.patternGreen },
  task: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    color: colors.textDark,
  },
  // Podpowiedź, jak działa tapnięcie (spoza Figmy – prośba autora 14.11.2026).
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 10,
  },
  legendText: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 11,
    lineHeight: 16,
    color: colors.inkMuted,
    marginRight: 2,
  },
  legendChip: {
    paddingHorizontal: 5,
    borderBottomWidth: 1.5,
    borderRadius: 3,
  },
  legendChipText: {
    fontFamily: fonts.jakarta.medium,
    fontSize: 11,
    lineHeight: 16,
    color: colors.textDark,
  },
  legendRed: { backgroundColor: colors.patternRedSurface, borderColor: colors.patternRedLine },
  legendGreen: { backgroundColor: colors.patternGreenSurface, borderColor: colors.patternGreenLine },
  legendNone: { backgroundColor: colors.patternNeutral, borderColor: colors.patternNeutralLine },
});
