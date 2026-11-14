import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

/** Czas przejścia między rozmową a wyjaśnieniem (i pojawiania się sekcji). */
export const SCREEN_FADE_MS = 220;

/** Ikony nagłówka karty: polecenie (message-circle-more) i werdykt (✓ / ✕). */
export const KICKER_ICON = {
  size: 19,
  stroke: 2,
  verdictSize: 18,
  verdictStroke: 1.5,
} as const;

export const styles = StyleSheet.create({
  // Figma: margines 16, karta 20 pt pod paskiem postępu (nagłówek 16 + przewijanie 16 = 32).
  container: {
    paddingHorizontal: 16,
    marginTop: -12,
    paddingBottom: 16,
  },
  // Figma: padding 18 (dół 24), odstęp 14. Biała karta: shared/ExerciseCard.
  card: {
    gap: 14,
    paddingTop: 18 - B,
    paddingBottom: 24 - B,
    paddingHorizontal: 18 - B,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 45,
    paddingBottom: 8,
  },
  kicker: {
    flexShrink: 1,
    fontFamily: fonts.dmSans.bold,
    fontSize: 11,
    lineHeight: 24,
    color: colors.chatText,
  },
  answers: {
    gap: 14,
  },
  options: {
    gap: 12,
  },
  // Figma: 26 pt między ostatnią odpowiedzią a „Wyślij” (14 odstępu + 12).
  send: {
    marginTop: 12,
  },
  // Figma: wynik ~35 pt pod ostatnim dymkiem (14 odstępu + 21).
  result: {
    gap: 18,
    marginTop: 21,
  },
  resultActions: {
    gap: 10,
  },
});
