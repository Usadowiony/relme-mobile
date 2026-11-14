import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

export const ICON_SIZE = 18;
export const ICON_STROKE = 1.5;

const PAD = 24;
const BADGE = 40;
const BORDER = 1;

// Figma 1065:1104: padding 24, tytuł 24 pt, wiersze 42 pt co 12 pt, linia
// przez całą szerokość 22 pt pod wierszami, przyciski 20 pt pod linią.
export const styles = StyleSheet.create({
  card: {
    paddingVertical: PAD - B,
    paddingHorizontal: PAD - B,
  },
  hits: {
    gap: 12,
  },
  title: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 16,
    lineHeight: 24,
    color: colors.textDark,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    minHeight: 42,
  },
  // Kółko: jasne tło i ramka w kolorze flagi.
  badge: {
    width: BADGE,
    height: BADGE,
    borderRadius: BADGE / 2,
    borderWidth: BORDER,
    alignItems: 'center',
    justifyContent: 'center',
  },
  redBadge: { backgroundColor: colors.patternRedSurface, borderColor: colors.patternRedLine },
  greenBadge: { backgroundColor: colors.patternGreenSurface, borderColor: colors.patternGreenLine },
  texts: {
    flex: 1,
  },
  label: {
    fontFamily: fonts.jakarta.medium,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textDark,
  },
  long: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textDark,
  },
  // Figma: pigułka 63 × 23, jasne tło i ramka w kolorze flagi.
  count: {
    minWidth: 63,
    height: 23,
    paddingHorizontal: 8,
    borderWidth: BORDER,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  redCount: { backgroundColor: colors.patternRedSurface, borderColor: colors.patternRedLine },
  greenCount: { backgroundColor: colors.patternGreenSurface, borderColor: colors.patternGreenLine },
  // Oznaczono więcej, niż jest flag (np. 3/2).
  countOver: {
    backgroundColor: colors.wrongSurface,
    borderColor: colors.wrongDeep,
  },
  countText: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 11,
    lineHeight: 16,
  },
  countOverText: {
    fontFamily: fonts.jakarta.bold,
    color: colors.wrongDeep,
  },
  divider: {
    height: 1,
    marginTop: 22,
    marginBottom: 20,
    marginHorizontal: -(PAD - B),
    backgroundColor: colors.cardBorder,
  },
  footer: {
    gap: 10,
  },
});
