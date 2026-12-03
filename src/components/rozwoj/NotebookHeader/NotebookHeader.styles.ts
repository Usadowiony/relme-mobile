import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const CIRCLE_SIZE = 40;

export const styles = StyleSheet.create({
  root: {
    paddingBottom: 14,
    paddingLeft: 18,
    paddingRight: 46,
    borderBottomWidth: 4,
    overflow: 'hidden',
    zIndex: 2,
  },
  rootWithSpine: {
    paddingLeft: 24,
  },
  /** Grzbiet po lewej (Mój zeszyt). */
  spine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: 12,
  },
  /** Pas grzbietu zeszytu przy prawej krawędzi. */
  band: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    right: 22,
    width: 10,
  },
  content: {
    minHeight: CIRCLE_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.notebookHeaderButton,
  },
  pressed: {
    transform: [{ scale: 0.94 }],
  },
  disabled: {
    opacity: 0.4,
  },
  titleBox: {
    flex: 1,
    gap: 1,
  },
  title: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 24,
    lineHeight: 29,
    color: colors.white,
  },
  subtitle: {
    fontFamily: fonts.onest.bold,
    fontSize: 13,
    lineHeight: 17,
    color: colors.notebookHeaderSubtitle,
  },
});
