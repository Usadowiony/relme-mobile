import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

export const styles = StyleSheet.create({
  // Jak w Dzienniku myśli: margines boczny ~20, odstęp między sekcjami 26.
  screen: {
    gap: 26,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  firstHeading: {
    marginTop: 10,
  },
  // Przypomnienie kontekstu – typografia stylu przewodniego (jak cytat w Dzienniku).
  reminder: {
    gap: 4,
  },
  contextTitle: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 14,
    lineHeight: 22,
    color: colors.ink,
  },
  contextBody: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.inkSlate,
  },
  contextStrong: {
    fontFamily: fonts.jakarta.semibold,
  },
  message: {
    paddingTop: 12,
    paddingBottom: 4,
  },
});
