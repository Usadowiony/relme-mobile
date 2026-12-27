import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  root: {
    gap: 10,
  },
  title: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 25,
    lineHeight: 31,
    color: colors.pathInk,
  },
  body: {
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 25,
    color: colors.pathInk,
  },
  input: {
    padding: 0,
  },
  bodyInput: {
    minHeight: 140,
  },
  counter: {
    alignSelf: 'flex-end',
    fontFamily: fonts.outfit.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.tabInactive,
  },
});
