import { StyleSheet } from 'react-native';

/** Czas przejścia między ćwiczeniem a wyjaśnieniem (i pojawiania się wyniku). */
export const SCREEN_FADE_MS = 220;

export const styles = StyleSheet.create({
  // Figma: margines 16, odstęp między kartami 20; pierwsza karta 20 pt pod
  // paskiem postępu (nagłówek 16 + przewijanie 16 = 32).
  container: {
    gap: 20,
    paddingHorizontal: 16,
    marginTop: -12,
    paddingBottom: 16,
  },
  // Figma: pasek wyniku, 18 pt, przyciski co 10 pt.
  result: {
    gap: 18,
  },
  resultActions: {
    gap: 10,
  },
});
