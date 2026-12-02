import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

export const LOGOUT_ICON = 18;

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.pathBoard,
  },
  body: {
    padding: 20,
    gap: 20,
  },
  greeting: {
    fontFamily: fonts.outfit.semibold,
    fontSize: 18,
    lineHeight: 23,
    color: colors.pathInk,
  },
  logout: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    height: 52,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.pathHeaderBorder,
    backgroundColor: colors.white,
    boxShadow: `0px 3px 0px 0px ${colors.pathHeaderBorder}`,
  },
  logoutPressed: {
    transform: [{ translateY: 2 }],
    boxShadow: 'none',
  },
  logoutText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.danger,
  },
});
