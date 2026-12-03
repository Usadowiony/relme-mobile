import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const THUMB_WIDTH = 136;
export const THUMB_HEIGHT = 188;
export const THUMB_GAP = 16;
/** Szerokości „linijek tekstu” w miniaturze. */
export const THUMB_BARS: `${number}%`[] = ['92%', '80%', '68%', '56%', '42%'];

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'center',
    gap: 22,
    backgroundColor: colors.overviewBackground,
  },
  hint: {
    textAlign: 'center',
    paddingHorizontal: 24,
    fontFamily: fonts.outfit.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.pathInk,
  },
  list: {
    flexGrow: 0,
  },
  separator: {
    width: THUMB_GAP,
  },
  thumbWrap: {
    width: THUMB_WIDTH,
    alignItems: 'center',
    gap: 10,
    paddingVertical: 6,
  },
  thumb: {
    width: THUMB_WIDTH,
    height: THUMB_HEIGHT,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: colors.pageLockedBorder,
    backgroundColor: colors.paper,
    overflow: 'hidden',
  },
  thumbLocked: {
    borderStyle: 'dashed',
    backgroundColor: colors.pageLockedSurface,
  },
  thumbMargin: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 16,
    width: 1,
    backgroundColor: colors.paperMargin,
  },
  thumbContent: {
    paddingTop: 14,
    paddingLeft: 26,
    paddingRight: 12,
    gap: 7,
  },
  thumbLabel: {
    fontFamily: fonts.outfit.bold,
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  thumbTitle: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 13,
    lineHeight: 16,
    color: colors.pathInk,
    marginBottom: 4,
  },
  thumbBar: {
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.pageLockedBar,
  },
  thumbLockedContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  caption: {
    fontFamily: fonts.outfit.bold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.tabInactive,
  },
  dots: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 24,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
  },
  dotLocked: {
    borderWidth: 1.5,
    borderColor: colors.pageLockedIcon,
  },
  dotCurrent: {
    width: 24,
  },
  footer: {
    textAlign: 'center',
    paddingHorizontal: 32,
    fontFamily: fonts.outfit.regular,
    fontSize: 14,
    lineHeight: 19,
    color: colors.tabInactive,
  },
});
