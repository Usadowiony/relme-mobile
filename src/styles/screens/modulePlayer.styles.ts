import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

// Style ekranu src/app/(main)/modules/[id].tsx.
// (Pliki w src/app/ expo-router traktuje jak trasy, więc style ekranów leżą tutaj.)

export const styles = StyleSheet.create({
  root: {
    flex: 1, // tło rysuje ScreenBackground (zależne od bloku)
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 40,
    backgroundColor: colors.white,
  },
  infoText: {
    fontFamily: fonts.manrope.medium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.lightDark,
    textAlign: 'center',
  },
  finishIcon: {
    fontSize: 56,
  },
  finishTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 24,
    color: colors.dark,
    textAlign: 'center',
  },
  primaryButton: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  primaryButtonText: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: colors.white,
  },
  secondaryButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  secondaryButtonText: {
    fontFamily: fonts.manrope.semibold,
    fontSize: 15,
    color: colors.primary,
  },
});
