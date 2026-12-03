import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

/** Szerokości szarych pasków zakrytej strony (różne, żeby nie wyglądały jak kopie). */
export const LOCKED_BAR_WIDTHS: [`${number}%`, `${number}%`][] = [
  ['62%', '38%'],
  ['80%', '38%'],
  ['52%', '38%'],
  ['72%', '38%'],
];

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingLeft: 14,
    paddingRight: 16,
    borderRadius: 16,
    borderWidth: 2,
    backgroundColor: colors.white,
  },
  pressed: {
    transform: [{ translateY: 3 }],
    boxShadow: 'none',
  },
  number: {
    width: 34,
    height: 34,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberText: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 17,
    lineHeight: 21,
    color: colors.white,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    columnGap: 8,
    rowGap: 2,
  },
  title: {
    flexShrink: 1,
    fontFamily: fonts.outfit.extrabold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.pathInk,
  },
  newBadge: {
    borderRadius: 8,
    paddingVertical: 1,
    paddingHorizontal: 8,
    backgroundColor: colors.notebookNew,
  },
  newText: {
    fontFamily: fonts.onest.extrabold,
    fontSize: 11,
    lineHeight: 15,
    color: colors.notebookNewText,
  },
  source: {
    fontFamily: fonts.outfit.regular,
    fontSize: 13,
    lineHeight: 17,
    color: colors.tabInactive,
  },
  locked: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    paddingLeft: 14,
    paddingRight: 16,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.pageLockedBorder,
    backgroundColor: colors.pageLockedSurface,
  },
  lockedNumber: {
    width: 34,
    height: 34,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.pageLockedBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedNumberText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.pageLockedIcon,
  },
  bars: {
    flex: 1,
    gap: 8,
  },
  bar: {
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.pageLockedBar,
  },
  barSmall: {
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.pageLockedBar,
  },
});
