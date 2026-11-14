import { StyleSheet } from 'react-native';
import { colors, fonts, radii } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../ExerciseCard';

export const HEADER_ICON_SIZE = 16;
export const HEADER_ICON_STROKE = 1.5;
export const QUOTE_SIZE = 12;

const QUOTE_BORDER = 1;

export const styles = StyleSheet.create({
  // Figma: padding 18 (dół 24), odstęp 8.
  card: {
    gap: 8,
    paddingTop: 18 - B,
    paddingBottom: 24 - B,
    paddingHorizontal: 18 - B,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 34,
  },
  headerText: {
    flex: 1,
    fontFamily: fonts.dmSans.bold,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.12,
    color: colors.primaryLabel,
  },
  quote: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    padding: 14 - QUOTE_BORDER,
    borderWidth: QUOTE_BORDER,
    borderRadius: radii.tip,
    borderColor: colors.quoteBorder,
    backgroundColor: colors.quoteSurface,
  },
  // Figma: cudzysłów obrócony („), 12 pt od lewej, na wysokości 1. linii.
  quoteIcon: {
    marginLeft: 12,
    marginTop: 7,
    transform: [{ rotate: '180deg' }],
  },
  quoteBody: {
    flex: 1,
  },
  quoteText: {
    fontFamily: fonts.jakarta.italic,
    fontSize: 14,
    lineHeight: 26,
    color: colors.inkSlate,
  },
  explanation: {
    gap: 12,
  },
  title: {
    fontFamily: fonts.jakarta.extrabold,
    fontSize: 18,
    lineHeight: 26,
    color: colors.explanationText,
  },
  body: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.explanationText,
  },
  strong: {
    fontFamily: fonts.jakarta.medium,
  },
});
