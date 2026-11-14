import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

export const styles = StyleSheet.create({
  // Figma: 42 pt nad odpowiedziami, 32 pt w wyjaśnieniu.
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 42,
  },
  compact: {
    height: 32,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.dividerLine,
  },
  label: {
    paddingHorizontal: 10,
    fontFamily: fonts.manrope.semibold,
    fontSize: 8,
    lineHeight: 14,
    letterSpacing: 1,
    textTransform: 'uppercase',
    color: colors.dividerLabel,
  },
});
