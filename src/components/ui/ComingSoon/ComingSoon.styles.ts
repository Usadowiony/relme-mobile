import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const ICON_SIZE = 30;

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.pathBoard,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
    gap: 10,
  },
  iconCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.pathBlueSoft,
    marginBottom: 6,
  },
  title: {
    fontFamily: fonts.outfit.bold,
    fontSize: 22,
    lineHeight: 27,
    color: colors.pathInk,
  },
  message: {
    fontFamily: fonts.outfit.regular,
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.pathLockedLabel,
  },
});
