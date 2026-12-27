import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  content: {
    gap: 14,
    paddingBottom: 6,
  },
  title: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 20,
    lineHeight: 25,
    color: colors.pathInk,
  },
  info: {
    fontFamily: fonts.outfit.regular,
    fontSize: 15,
    lineHeight: 21,
    color: colors.pathInk,
  },
  buttons: {
    gap: 14,
  },
  delete: {
    textAlign: 'center',
    paddingVertical: 6,
    fontFamily: fonts.outfit.bold,
    fontSize: 15,
    lineHeight: 19,
    color: colors.openCoral,
  },
  error: {
    textAlign: 'center',
    fontFamily: fonts.outfit.semibold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.danger,
  },
});
