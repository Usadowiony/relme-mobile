import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.paper,
  },
  body: {
    flex: 1,
  },
  content: {
    gap: 18,
    paddingTop: 20,
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  date: {
    marginBottom: -10,
    fontFamily: fonts.outfit.regular,
    fontSize: 13,
    lineHeight: 17,
    color: colors.tabInactive,
  },
  error: {
    textAlign: 'center',
    fontFamily: fonts.outfit.semibold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.danger,
  },
  deleteBox: {
    gap: 10,
    marginTop: 10,
  },
  delete: {
    alignSelf: 'center',
    paddingVertical: 8,
    fontFamily: fonts.outfit.bold,
    fontSize: 15,
    lineHeight: 19,
    color: colors.openCoral,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingHorizontal: 40,
  },
  infoText: {
    textAlign: 'center',
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 22,
    color: colors.pathInk,
  },
});
