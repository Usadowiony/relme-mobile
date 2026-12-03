import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const PEN_SIZE = 14;
export const PEN_STROKE = 2.6;

export const styles = StyleSheet.create({
  root: {
    gap: 12,
  },
  badge: {
    alignSelf: 'flex-start',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: colors.thenNowGoldBorder,
    backgroundColor: colors.thenNowGoldSurface,
  },
  badgeText: {
    fontFamily: fonts.onest.bold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.thenNowGoldText,
  },
  question: {
    fontFamily: fonts.outfit.bold,
    fontSize: 23,
    lineHeight: 29,
    letterSpacing: -0.46,
    color: colors.pathInk,
  },
  card: {
    gap: 5,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 2,
  },
  thenCard: {
    borderStyle: 'dashed',
    borderColor: colors.thenBorder,
    backgroundColor: colors.thenSurface,
    transform: [{ rotate: '-0.8deg' }],
  },
  nowCard: {
    borderColor: colors.pathBlue,
    backgroundColor: colors.white,
    boxShadow: `0px 3px 0px 0px ${colors.openFieldEdge}`,
  },
  label: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
  },
  thenLabel: {
    color: colors.tabInactive,
  },
  nowLabel: {
    color: colors.pathBlue,
  },
  answer: {
    fontFamily: fonts.outfit.regular,
    fontSize: 15,
    lineHeight: 22,
    color: colors.pathInk,
  },
  thenAnswer: {
    color: colors.thenText,
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 6,
  },
  pen: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.openCoral,
  },
  changeTitle: {
    flex: 1,
    fontFamily: fonts.outfit.extrabold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.pathInk,
  },
  error: {
    fontFamily: fonts.outfit.semibold,
    fontSize: 14,
    lineHeight: 19,
    textAlign: 'center',
    color: colors.danger,
  },
});
