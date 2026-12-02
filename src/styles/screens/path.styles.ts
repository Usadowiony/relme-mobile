import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

/** Wysokość wygaszenia planszy nad dolnym paskiem (Figma: 61). */
export const FADE_HEIGHT = 61;

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.pathBoard,
  },
  viewport: {
    flex: 1,
  },
  bottomFade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: FADE_HEIGHT,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 16,
  },
  infoText: {
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
    color: colors.pathLockedTitle,
  },
  retryButton: {
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.pathBlueDark,
    backgroundColor: colors.pathBlue,
    boxShadow: `0px 3px 0px 0px ${colors.pathBlueDark}`,
  },
  retryText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 15,
    lineHeight: 19,
    color: colors.white,
  },
});
