import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  card: {
    gap: 6,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.diaryCardBorder,
    backgroundColor: colors.white,
    boxShadow: `0px 3px 0px 0px ${colors.diaryCardBorder}`,
  },
  pressed: {
    transform: [{ translateY: 3 }],
    boxShadow: 'none',
  },
  top: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 10,
  },
  title: {
    flex: 1,
    fontFamily: fonts.outfit.bold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.pathInk,
  },
  date: {
    fontFamily: fonts.outfit.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.tabInactive,
  },
  body: {
    fontFamily: fonts.outfit.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.tabInactive,
  },
  /** Notatka bez tytułu: początek tekstu zamiast tytułu. */
  bodyFirst: {
    flex: 1,
    color: colors.pathInk,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 2,
  },
  chip: {
    paddingVertical: 2,
    paddingHorizontal: 9,
    borderRadius: 8,
  },
  clippingChip: {
    backgroundColor: colors.paperMarker,
  },
  thenNowChip: {
    backgroundColor: colors.thenNowGoldSurface,
  },
  chipText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 12,
    lineHeight: 16,
  },
  clippingText: {
    color: colors.pathInk,
  },
  thenNowText: {
    color: colors.thenNowGoldText,
  },
});
