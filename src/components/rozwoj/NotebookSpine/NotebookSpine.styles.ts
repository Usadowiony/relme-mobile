import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

/** Wysokość grzbietu (bez 4 pt stopki pod spodem). */
export const SPINE_HEIGHT = 38;

export const styles = StyleSheet.create({
  spine: {
    height: SPINE_HEIGHT,
    borderTopLeftRadius: 7,
    borderBottomLeftRadius: 7,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingLeft: 20,
    paddingRight: 12,
    overflow: 'hidden',
  },
  /** Wciśnięty: opada na stopkę (stopka znika). */
  pressed: {
    transform: [{ translateY: 4 }],
    boxShadow: 'none',
  },
  silhouette: {
    height: SPINE_HEIGHT + 4,
    borderTopLeftRadius: 7,
    borderBottomLeftRadius: 7,
    borderTopRightRadius: 9,
    borderBottomRightRadius: 9,
    backgroundColor: colors.rozwojShadow,
  },
  leftBand: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 8,
  },
  leftBandSoft: {
    opacity: 0.7,
  },
  rightBand: {
    position: 'absolute',
    right: 36,
    top: 0,
    bottom: 0,
    width: 6,
  },
  nameChip: {
    flexShrink: 1,
    backgroundColor: colors.notebookLabel,
    borderRadius: 6,
    paddingVertical: 2,
    paddingHorizontal: 9,
  },
  nameChipEmpty: {
    backgroundColor: colors.notebookEmptyLabel,
  },
  name: {
    fontFamily: fonts.outfit.bold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.notebookLabelText,
  },
  nameEmpty: {
    color: colors.notebookEmptyEdge,
  },
  newBadge: {
    backgroundColor: colors.notebookLabel,
    borderRadius: 7,
    paddingVertical: 1,
    paddingHorizontal: 7,
  },
  newText: {
    fontFamily: fonts.onest.extrabold,
    fontSize: 11,
    lineHeight: 15,
  },
  spacer: {
    flex: 1,
  },
  count: {
    fontFamily: fonts.onest.bold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.notebookCount,
    marginRight: 34,
  },
  countEmpty: {
    color: colors.notebookCountEmpty,
  },
  chevron: {
    position: 'absolute',
    right: 9,
    opacity: 0.9,
  },
  chevronEmpty: {
    opacity: 0.55,
  },
});
