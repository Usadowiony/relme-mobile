import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const CHEVRON_SIZE = 13;
export const CHEVRON_STROKE = 3;

export const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.pathHeaderBorder,
    paddingBottom: 12,
    gap: 18,
    boxShadow: '0px 2px 4px 0px rgba(0, 0, 0, 0.1)',
    zIndex: 2,
  },
  titleRow: {
    paddingHorizontal: 20,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 14,
  },
  chapterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.pathBlueDark,
    backgroundColor: colors.pathBlueSoft,
    boxShadow: `0px 2px 0px 0px ${colors.pathBlueDark}`,
  },
  chapterButtonText: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 13,
    lineHeight: 16,
    letterSpacing: -0.13,
    color: colors.pathBlueDark,
  },
  counter: {
    fontFamily: fonts.outfit.bold,
    fontSize: 15,
    lineHeight: 19,
    color: colors.pathBlue,
  },
});
