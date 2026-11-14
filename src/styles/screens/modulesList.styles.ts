import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../theme';

// Style ekranu src/app/(main)/modules/index.tsx.

export const BACK_ICON_SIZE = 24;
export const BACK_ICON_STROKE = 3;

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.white,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  headerSide: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontFamily: fonts.manrope.bold,
    fontSize: 20,
    color: colors.dark,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
    paddingHorizontal: 40,
  },
  infoText: {
    fontFamily: fonts.manrope.medium,
    fontSize: 16,
    lineHeight: 24,
    color: colors.lightDark,
    textAlign: 'center',
  },
  retryButton: {
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    backgroundColor: colors.primary,
  },
  retryText: {
    fontFamily: fonts.manrope.bold,
    fontSize: 16,
    color: colors.white,
  },
  list: {
    gap: 14,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
});
