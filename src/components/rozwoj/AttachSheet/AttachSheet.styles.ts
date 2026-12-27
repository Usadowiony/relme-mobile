import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    flexShrink: 1,
  },
  content: {
    gap: 12,
    paddingBottom: 8,
  },
  title: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 20,
    lineHeight: 25,
    color: colors.pathInk,
  },
  empty: {
    paddingBottom: 12,
    fontFamily: fonts.outfit.regular,
    fontSize: 15,
    lineHeight: 21,
    color: colors.tabInactive,
  },
});
