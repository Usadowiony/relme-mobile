import { StyleSheet } from 'react-native';
import { colors, fonts, radii } from '../../../../theme';

export const PANEL_FADE_MS = 220;
/** Wygaszenie: przezroczyste u góry → białe przy dolnej krawędzi (Figma: biel od 4% dołu). */
export const FADE_STOPS: [offset: number, opacity: number][] = [
  [0, 0],
  [0.45, 0.85],
  [0.96, 1],
];

/** Ile wygaszenie zachodzi nad przypiętą stopką (na przewijaną treść). */
export const FADE_ABOVE = 24;
/** Figma: kontener 402 pt z paddingiem 16 wokół panelu (dół + insets). */
export const PINNED_PADDING = 16;

const BORDER = 1;

export const styles = StyleSheet.create({
  // Figma: padding 19 / 15, promień 8, tło primary.
  panel: {
    paddingHorizontal: 19 - BORDER,
    paddingVertical: 15 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.bubble,
    borderColor: colors.messagePanelBorder,
    backgroundColor: colors.primary,
  },
  label: {
    fontFamily: fonts.manrope.bold,
    fontSize: 14,
    lineHeight: 26,
    color: colors.white,
  },
  text: {
    fontFamily: fonts.manrope.regular,
    fontSize: 12,
    lineHeight: 18,
    color: colors.white,
  },
  pinned: {
    paddingHorizontal: PINNED_PADDING,
    paddingTop: PINNED_PADDING,
  },
  fade: {
    position: 'absolute',
    top: -FADE_ABOVE,
    left: 0,
    right: 0,
    bottom: 0,
  },
});
