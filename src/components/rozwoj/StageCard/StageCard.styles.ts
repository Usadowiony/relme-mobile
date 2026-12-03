import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

/** Szerokość wiśni w miniaturze. */
export const THUMB_PLANT = 24;

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.pathBlueDark,
    borderRadius: 22,
    paddingTop: 12,
    paddingHorizontal: 14,
    paddingBottom: 14,
    gap: 12,
    boxShadow: `0px 5px 0px 0px ${colors.stageCardEdge}`,
  },
  top: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 10,
  },
  heading: {
    flexShrink: 1,
    gap: 3,
  },
  label: {
    fontFamily: fonts.outfit.bold,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    color: colors.stageLabel,
  },
  name: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 21,
    lineHeight: 25,
    color: colors.pathInk,
  },
  chip: {
    flexShrink: 0,
    maxWidth: '55%',
    borderRadius: 9,
    paddingVertical: 5,
    paddingHorizontal: 10,
    backgroundColor: colors.stageChip,
  },
  chipText: {
    fontFamily: fonts.onest.bold,
    fontSize: 12,
    lineHeight: 15,
    color: colors.stageChipText,
  },
  thumbs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  thumb: {
    width: 32,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 2,
  },
  thumbCurrent: {
    borderWidth: 2,
    borderColor: colors.stageCurrent,
    backgroundColor: colors.stageCurrentSurface,
  },
  thumbFuture: {
    opacity: 0.45,
  },
});
