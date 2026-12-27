import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
    backgroundColor: colors.backdrop,
  },
  card: {
    gap: 12,
    padding: 24,
    borderRadius: 20,
    backgroundColor: colors.white,
  },
  title: {
    fontFamily: fonts.manrope.bold,
    fontSize: 19,
    color: colors.dark,
  },
  message: {
    fontFamily: fonts.manrope.medium,
    fontSize: 15,
    lineHeight: 22,
    color: colors.lightDark,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  flex: {
    flex: 1,
  },
  button: {
    minHeight: 48,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  cancel: {
    backgroundColor: colors.gray,
  },
  confirm: {
    backgroundColor: colors.primary,
  },
  cancelText: {
    fontFamily: fonts.manrope.semibold,
    fontSize: 15,
    color: colors.dark,
    textAlign: 'center',
  },
  confirmText: {
    fontFamily: fonts.manrope.bold,
    fontSize: 15,
    color: colors.white,
    textAlign: 'center',
  },
  dismissText: {
    paddingVertical: 6,
    fontFamily: fonts.manrope.semibold,
    fontSize: 15,
    color: colors.lightDark,
    textAlign: 'center',
  },
});
