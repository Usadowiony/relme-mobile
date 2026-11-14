import { StyleSheet } from 'react-native';
import { colors, fonts, layout } from '../../../../theme';

export const KICKER_ICON_SIZE = 18;
export const KICKER_ICON_STROKE = 1.5;

/** Czas przejścia między ćwiczeniem a wyjaśnieniem. */
export const SCREEN_FADE_MS = 220;

// Zrzut autora 14.11.2026: margines 32, pytanie ~36 pt pod paskiem
// postępu, napis o liczbie poprawnych 16 pt pod pytaniem, odpowiedzi
// co 16 pt (miejsce na ilustrację – z biblioteką mediów).
export const styles = StyleSheet.create({
  container: {
    gap: 32,
    paddingHorizontal: layout.gutter,
    paddingBottom: 16,
  },
  heading: {
    gap: 14,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: -4,
  },
  kicker: {
    flexShrink: 1,
    fontFamily: fonts.dmSans.bold,
    fontSize: 11,
    lineHeight: 18,
    color: colors.primaryLabel,
  },
  question: {
    fontFamily: fonts.manrope.bold,
    fontSize: 26,
    lineHeight: 31,
    color: colors.black,
  },
  hint: {
    fontFamily: fonts.manrope.medium,
    fontSize: 12,
    lineHeight: 16,
    color: colors.primaryLabel,
  },
  options: {
    gap: 16,
  },
});
