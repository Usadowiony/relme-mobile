import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

const sheetShape = {
  position: 'absolute',
  borderTopLeftRadius: 8,
  borderBottomLeftRadius: 8,
  borderTopRightRadius: 14,
  borderBottomRightRadius: 14,
  backgroundColor: colors.paper,
  borderWidth: 1.5,
  borderColor: 'rgba(38, 56, 80, 0.14)',
} as const;

export const styles = StyleSheet.create({
  root: {
    marginRight: 9,
    marginBottom: 9,
  },
  pressed: {
    transform: [{ translateY: 2 }],
  },
  /** Kartki wystające spod okładki (od najdalszej). */
  sheet: sheetShape,
  sheet3: { left: 15, top: 15, right: -9, bottom: -9 },
  sheet2: { left: 12, top: 12, right: -6, bottom: -6 },
  sheet1: { left: 9, top: 9, right: -3, bottom: -3 },
  cover: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    backgroundColor: colors.myNotebookCover,
    paddingVertical: 16,
    paddingLeft: 26,
    paddingRight: 64,
    overflow: 'hidden',
  },
  spine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 12,
    backgroundColor: colors.myNotebookSpine,
  },
  band: {
    position: 'absolute',
    right: 40,
    top: 0,
    bottom: 0,
    width: 10,
    backgroundColor: colors.myNotebookBand,
  },
  chevron: {
    position: 'absolute',
    right: 11,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  label: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: 9,
    paddingHorizontal: 12,
    gap: 2,
    boxShadow: '0px 2px 0px 0px rgba(0, 0, 0, 0.12)',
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
    fontSize: 18,
    lineHeight: 23,
    color: colors.pathInk,
  },
  badge: {
    borderRadius: 7,
    paddingVertical: 1,
    paddingHorizontal: 7,
    backgroundColor: colors.notebookNew,
  },
  badgeText: {
    fontFamily: fonts.onest.extrabold,
    fontSize: 11,
    lineHeight: 15,
    color: colors.notebookNewText,
  },
  subtitle: {
    fontFamily: fonts.outfit.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.tabInactive,
  },
});
