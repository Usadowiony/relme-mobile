import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

export const styles = StyleSheet.create({
  container: {
    paddingTop: 6,
    paddingHorizontal: 20,
    gap: 14,
  },
  centered: {
    paddingTop: 80,
    paddingHorizontal: 40,
    gap: 16,
  },
  infoText: {
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 22,
    color: colors.pathInk,
  },
  note: {
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 13,
    lineHeight: 18,
    color: colors.tabInactive,
  },
});
