import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  contentsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 40,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: colors.notebookHeaderButton,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
  },
  contentsText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 15,
    lineHeight: 19,
    color: colors.white,
  },
  spacer: {
    flex: 1,
  },
  pager: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  counter: {
    minWidth: 44,
    textAlign: 'center',
    fontFamily: fonts.outfit.bold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.white,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  infoText: {
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    color: colors.pathInk,
  },
});
