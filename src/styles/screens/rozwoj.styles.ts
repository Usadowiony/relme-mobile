import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.rozwojGround,
  },
  content: {
    paddingBottom: 28,
  },
  body: {
    paddingTop: 20,
    paddingHorizontal: 16,
    gap: 22,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 40,
    backgroundColor: colors.rozwojWall,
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
