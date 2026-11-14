import { Platform, StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

export const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  card: {
    alignItems: 'center',
    gap: 10,
    paddingVertical: 32,
    paddingHorizontal: 24,
    borderRadius: 20,
    backgroundColor: colors.gray,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 18,
    color: colors.dark,
    textAlign: 'center',
  },
  body: {
    fontFamily: fonts.manrope.medium,
    fontSize: 15,
    lineHeight: 22,
    color: colors.lightDark,
    textAlign: 'center',
  },
  type: {
    marginTop: 6,
    fontSize: 12,
    color: colors.lightDark,
    opacity: 0.6,
    fontFamily: Platform.select({ ios: 'Menlo', default: 'monospace' }),
  },
});
