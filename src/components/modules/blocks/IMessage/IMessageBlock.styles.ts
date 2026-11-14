import { StyleSheet } from 'react-native';

/** Czas przejścia między ćwiczeniem a wyjaśnieniem (i pojawiania się wyniku). */
export const SCREEN_FADE_MS = 220;
/** Dolny odstęp treści (z przypiętym panelem dochodzi zakładka wygaszenia). */
export const CONTENT_BOTTOM = 16;

export const styles = StyleSheet.create({
  // Jak w Dzienniku myśli: margines 16, odstęp między kartami 20.
  container: {
    gap: 20,
    paddingHorizontal: 16,
    marginTop: -12,
    paddingBottom: CONTENT_BOTTOM,
  },
  // Figma: pasek wyniku, 18 pt, przyciski co 10 pt.
  result: {
    gap: 18,
  },
  resultActions: {
    gap: 10,
  },
});
