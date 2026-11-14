import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

const NUMBER = 36;
const BOX_BORDER = 1;
/** Padding karty przypomnienia (ReminderCard) – separator sięga jej krawędzi. */
const CARD_PAD = 18 - B;

// Figma 1067:1294: punkt = nagłówek (kółko 36, tekst 18 pt od kółka),
// ramka 22 pt niżej (padding 15 / 13, tytuł → treść 8); między punktami
// linia przez całą kartę, 22 pt od sąsiednich punktów.
export const styles = StyleSheet.create({
  point: {
    gap: 22,
    paddingTop: 22,
  },
  separator: {
    height: 1,
    marginTop: 22,
    marginHorizontal: -CARD_PAD,
    backgroundColor: colors.cardBorder,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 18,
  },
  number: {
    width: NUMBER,
    height: NUMBER,
    borderRadius: NUMBER / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  redNumber: { backgroundColor: colors.patternRed },
  greenNumber: { backgroundColor: colors.patternGreen },
  numberText: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 16,
    lineHeight: 26,
    color: colors.white,
  },
  texts: {
    flex: 1,
    gap: 8,
    paddingTop: 7,
  },
  title: {
    fontFamily: fonts.jakarta.semibold,
    fontSize: 16,
    lineHeight: 20,
  },
  redTitle: { color: colors.patternRed },
  greenTitle: { color: colors.patternGreen },
  quote: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 13,
    lineHeight: 20,
    color: colors.textDark,
  },
  box: {
    gap: 8,
    paddingHorizontal: 15 - BOX_BORDER,
    paddingTop: 13 - BOX_BORDER,
    paddingBottom: 13 - BOX_BORDER,
    borderWidth: BOX_BORDER,
    borderRadius: 8,
  },
  redBox: { backgroundColor: colors.patternRedBox, borderColor: colors.patternRed },
  greenBox: { backgroundColor: colors.patternGreenBox, borderColor: colors.patternGreen },
  boxTitle: {
    fontFamily: fonts.jakarta.semibold,
    fontSize: 16,
    lineHeight: 18,
  },
  boxBody: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 13,
    lineHeight: 22,
    color: colors.inkBody,
  },
  strong: {
    fontFamily: fonts.jakarta.semibold,
  },
});
