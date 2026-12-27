import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  list: {
    gap: 12,
  },
  toggle: {
    paddingVertical: 4,
    textAlign: 'center',
    fontFamily: fonts.outfit.bold,
    fontSize: 15,
    lineHeight: 19,
    color: colors.pathBlue,
  },
});
