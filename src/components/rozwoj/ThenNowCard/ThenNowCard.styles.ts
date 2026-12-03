import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const ARROW_SIZE = 18;
export const ARROW_STROKE = 3;

export const styles = StyleSheet.create({
  card: {
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 2,
  },
  pending: {
    borderColor: colors.thenNowGoldBorder,
    backgroundColor: colors.thenNowGoldSurface,
  },
  done: {
    borderColor: colors.thenNowDoneBorder,
    backgroundColor: colors.white,
    boxShadow: `0px 3px 0px 0px ${colors.thenNowDoneBorder}`,
  },
  pressed: {
    transform: [{ translateY: 3 }],
    boxShadow: 'none',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.openCoral,
  },
  pendingLabel: {
    flexShrink: 1,
    fontFamily: fonts.outfit.extrabold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    color: colors.thenNowGoldText,
  },
  question: {
    fontFamily: fonts.outfit.bold,
    fontSize: 16,
    lineHeight: 21,
    color: colors.pathInk,
  },
  pendingText: {
    fontFamily: fonts.outfit.regular,
    fontSize: 14,
    lineHeight: 19,
    color: colors.pathInk,
  },
  action: {
    alignSelf: 'flex-end',
    paddingBottom: 3,
  },
  pair: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  side: {
    flex: 1,
    alignSelf: 'stretch',
    gap: 2,
    paddingVertical: 7,
    paddingHorizontal: 9,
    borderRadius: 10,
  },
  thenSide: {
    backgroundColor: colors.thenSurface,
  },
  nowSide: {
    backgroundColor: colors.openInfoSurface,
  },
  sideLabel: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  thenLabel: {
    color: colors.tabInactive,
  },
  nowLabel: {
    color: colors.pathBlue,
  },
  sideText: {
    fontFamily: fonts.outfit.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.pathInk,
  },
  thenText: {
    color: colors.thenText,
  },
  change: {
    fontFamily: fonts.outfit.semibold,
    fontSize: 13,
    lineHeight: 18,
    color: colors.thenNowGoldText,
  },
});
