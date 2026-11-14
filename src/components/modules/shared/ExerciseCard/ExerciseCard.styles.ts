import { StyleSheet } from 'react-native';
import { colors, radii, shadows } from '../../../../theme';

/** Grubość ramki karty – odejmij od paddingu z Figmy (Figma liczy padding od krawędzi). */
export const EXERCISE_CARD_BORDER = 2;

export const styles = StyleSheet.create({
  card: {
    borderWidth: EXERCISE_CARD_BORDER,
    borderRadius: radii.exerciseCard,
    borderColor: colors.cardBorder,
    backgroundColor: colors.white,
    boxShadow: shadows.soft,
  },
});
