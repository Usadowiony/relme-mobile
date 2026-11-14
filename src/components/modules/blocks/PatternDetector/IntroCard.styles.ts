import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

export const ICON_SIZE = 19;
export const ICON_STROKE = 1.5;

// Figma 1065:834: karta 370 × 189, padding 24, nagłówek 30 pt, treść 22 pt
// niżej (tytuł → opis 14 pt), tekst 252 pt, ilustracja 53 × 89 po prawej.
export const styles = StyleSheet.create({
  card: {
    gap: 22,
    padding: 24 - B,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 30,
  },
  kicker: {
    flex: 1,
    fontFamily: fonts.dmSans.bold,
    fontSize: 11,
    lineHeight: 14,
    color: colors.textDark,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  texts: {
    flex: 1,
    gap: 14,
  },
  title: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 19,
    lineHeight: 22,
    color: colors.textDark,
  },
  subtitle: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 21,
    color: colors.textDark,
  },
  illustration: {
    width: 53,
    height: 89,
    marginTop: -4,
  },
});
