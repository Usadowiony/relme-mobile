import { StyleSheet } from 'react-native';

/** Czas przejścia między ćwiczeniem a wyjaśnieniem (i pojawiania się wyniku). */
export const SCREEN_FADE_MS = 220;

export const styles = StyleSheet.create({
  // Figma 1065:832: margines 16, odstęp między kartami 14; pierwsza karta
  // 20 pt pod paskiem postępu (nagłówek 16 + przewijanie 16 = 32).
  container: {
    gap: 14,
    paddingHorizontal: 16,
    marginTop: -12,
    paddingBottom: 16,
  },
  // Pasek wyniku i przyciski co 10 pt.
  result: {
    gap: 10,
  },
});
