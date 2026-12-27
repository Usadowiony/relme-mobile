import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';
import { MARGIN_X } from '../PaperBackground';

export const styles = StyleSheet.create({
  sheet: {
    flex: 1,
    overflow: 'hidden',
  },
  content: {
    paddingTop: 22,
    paddingLeft: MARGIN_X + 22,
    paddingRight: 22,
    paddingBottom: 40,
  },
  pageLabel: {
    fontFamily: fonts.outfit.bold,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  title: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 27,
    lineHeight: 34,
    letterSpacing: -0.4,
    color: colors.pathInk,
    marginBottom: 14,
  },
  /** Zakreślacz pod tytułem (cała wysokość linii – działa też przy łamaniu). */
  titleMarker: {
    backgroundColor: colors.paperMarker,
  },
  sourceChip: {
    alignSelf: 'flex-start',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: colors.pathHeaderBorder,
    backgroundColor: colors.white,
    paddingVertical: 5,
    paddingHorizontal: 11,
    marginBottom: 18,
  },
  sourceText: {
    fontFamily: fonts.outfit.semibold,
    fontSize: 13,
    lineHeight: 17,
    color: colors.tabInactive,
  },
  body: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 16,
    lineHeight: 26,
    color: colors.pathInk,
  },
  bodyStrong: {
    fontFamily: fonts.jakarta.bold,
  },
  hint: {
    marginTop: 26,
    fontFamily: fonts.outfit.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.tabInactive,
  },
  locked: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: MARGIN_X + 24,
    paddingRight: 28,
    gap: 10,
  },
  lockCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.pageLockedBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  lockedTitle: {
    textAlign: 'center',
    fontFamily: fonts.outfit.extrabold,
    fontSize: 20,
    lineHeight: 25,
    color: colors.pathInk,
  },
  lockedText: {
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 15,
    lineHeight: 20,
    color: colors.tabInactive,
  },
});
