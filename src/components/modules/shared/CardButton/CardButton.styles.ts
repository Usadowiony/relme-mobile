import { StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows } from '../../../../theme';

export const ICON_SIZE = 18;
export const ICON_STROKE = 1.5;

const OUTLINE = 1.5;

export const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.cardButton,
    boxShadow: shadows.cardButton,
  },
  // Figma: „Wyślij” 43 / w karcie 46 / pod wyjaśnieniem 49.
  sm: {
    height: 43,
    borderRadius: radii.sendButton,
  },
  md: {
    height: 46,
  },
  lg: {
    height: 49,
  },
  xl: {
    height: 57,
  },
  /** Pełny przycisk pod wyjaśnieniem: ciemniejsza ramka (Figma 1022:634). */
  filledEdge: {
    borderWidth: 1,
    borderColor: colors.primaryEdge,
  },
  filled: {
    backgroundColor: colors.primary,
  },
  outline: {
    borderWidth: OUTLINE,
    borderColor: colors.primary,
    backgroundColor: colors.chatSurface,
  },
  disabled: {
    opacity: 0.45,
  },
  filledDisabled: {
    backgroundColor: colors.disabledSurface,
  },
  label: {
    fontFamily: fonts.dmSans.bold,
    fontSize: 13,
    lineHeight: 24,
    textAlign: 'center',
  },
  labelSm: {
    fontSize: 12,
  },
  // Figma: ikona 18 pt, ~18 pt od prawej krawędzi.
  icon: {
    position: 'absolute',
    right: 18,
  },
});
