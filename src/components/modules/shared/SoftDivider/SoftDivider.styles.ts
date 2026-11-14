import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

export const styles = StyleSheet.create({
  // Figma: 47 pt wysokości, linia w połowie.
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 47,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: colors.softDividerLine,
  },
  label: {
    paddingHorizontal: 10,
    fontFamily: fonts.jakarta.semibold,
    fontSize: 8,
    lineHeight: 14,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.softDividerLabel,
  },
});
