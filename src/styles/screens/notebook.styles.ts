import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

const bookShape = {
  flex: 1,
  paddingVertical: 12,
  paddingHorizontal: 10,
  gap: 8,
  backgroundColor: colors.white,
  borderWidth: 2,
  borderColor: colors.pageLockedBorder,
} as const;

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  body: {
    flex: 1,
  },
  content: {
    paddingTop: 18,
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  sectionLabel: {
    marginLeft: 4,
    marginBottom: 12,
    fontFamily: fonts.outfit.bold,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    color: colors.stageLabel,
  },
  list: {
    gap: 12,
  },
  footnote: {
    marginTop: 18,
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 14,
    lineHeight: 19,
    color: colors.tabInactive,
  },
  // ── Pusty zeszyt ──
  emptyHero: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 26,
    gap: 8,
  },
  openBook: {
    flexDirection: 'row',
    width: 96,
    height: 76,
    marginBottom: 12,
  },
  bookPage: bookShape,
  bookLeft: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  bookRight: {
    borderLeftWidth: 0,
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  bookLine: {
    height: 2,
    borderRadius: 1,
    backgroundColor: colors.pageLockedBar,
  },
  emptyTitle: {
    textAlign: 'center',
    fontFamily: fonts.outfit.extrabold,
    fontSize: 21,
    lineHeight: 26,
    color: colors.pathInk,
  },
  emptyText: {
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 15,
    lineHeight: 20,
    color: colors.tabInactive,
  },
  // ── Ładowanie / błąd ──
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 40,
  },
  infoText: {
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.pathInk,
  },
  retryButton: {
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 22,
    backgroundColor: colors.pathBlue,
    boxShadow: `0px 4px 0px 0px ${colors.pathBlueDark}`,
  },
  retryText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.white,
  },
});
