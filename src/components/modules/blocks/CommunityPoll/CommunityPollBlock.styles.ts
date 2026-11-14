import { StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows, textStyles } from '../../../../theme';

export const KICKER_ICON_SIZE = 19;
export const KICKER_ICON_STROKE = 1.5;

const BORDER = 1;
/** Wewnętrzny odstęp karty z Figmy (od krawędzi, razem z ramką). */
const CARD_PADDING = 24;

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    // Figma: 20 pt od paska postępu do karty; nagłówek (16) + przewijanie (16) dają 32.
    marginTop: -12,
  },
  card: {
    gap: 22,
    padding: CARD_PADDING - BORDER,
    // Przed głosowaniem karta ma większy dół (Figma: 30), po – równe 24.
    paddingBottom: 30 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.card,
    borderColor: colors.cardBorder,
    backgroundColor: colors.white,
    boxShadow: shadows.soft,
  },
  cardWithResults: {
    paddingBottom: CARD_PADDING - BORDER,
  },
  heading: {
    gap: 10,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 30,
    paddingBottom: 8,
  },
  kicker: {
    flexShrink: 1,
    fontFamily: fonts.dmSans.bold,
    fontSize: 11,
    lineHeight: 24,
    color: colors.primaryLabel,
  },
  question: {
    ...textStyles.questionHeading,
  },
  // Jak napis o liczbie poprawnych w quizie.
  hint: {
    fontFamily: fonts.manrope.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.primaryLabel,
  },
  options: {
    gap: 16,
    paddingTop: 14,
  },
  count: {
    textAlign: 'center',
    fontFamily: fonts.manrope.medium,
    fontSize: 14,
    lineHeight: 18,
    color: colors.textMuted,
  },
  countValue: {
    fontFamily: fonts.manrope.bold,
    color: colors.primary,
  },
  error: {
    textAlign: 'center',
    fontFamily: fonts.manrope.medium,
    fontSize: 13,
    lineHeight: 18,
    color: colors.danger,
  },
});
