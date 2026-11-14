import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

export const styles = StyleSheet.create({
  // Figma: wcięcie 8 względem kart, odstęp tytuł–opis 12.
  container: {
    gap: 12,
    paddingHorizontal: 8,
  },
  title: {
    fontFamily: fonts.jakarta.extrabold,
    fontSize: 24,
    lineHeight: 30,
    color: colors.ink,
  },
  body: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 22.75,
    color: colors.inkMuted,
  },
  strong: {
    fontFamily: fonts.jakarta.medium,
  },
});
