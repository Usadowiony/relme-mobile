import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const CHEVRON_SIZE = 20;
export const CHEVRON_STROKE = 3;

export const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingHorizontal: 18,
    paddingBottom: 14,
    borderBottomWidth: 1.5,
    borderBottomColor: colors.diaryCardBorder,
    backgroundColor: colors.white,
  },
  back: {
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pressed: {
    opacity: 0.6,
  },
  backText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.tabInactive,
  },
});
