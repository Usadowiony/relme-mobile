import { StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows } from '../../../../theme';

export const ICON_STROKE = 1.5;
export const SUCCESS_ICON_SIZE = 20;
export const FAILURE_ICON_SIZE = 21;
export const FADE_MS = 300;

const ICON_BOX = 28;
const BORDER = 1;

export const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 55,
    paddingHorizontal: 12 - BORDER,
    paddingVertical: 5,
    borderWidth: BORDER,
    borderRadius: radii.banner,
    boxShadow: shadows.soft,
  },
  success: {
    borderColor: colors.correctIconSurface,
    backgroundColor: colors.correctSurface,
  },
  failure: {
    borderColor: colors.wrongIconSurface,
    backgroundColor: colors.wrongSurface,
  },
  iconBox: {
    width: ICON_BOX,
    height: ICON_BOX,
    borderRadius: radii.banner,
    alignItems: 'center',
    justifyContent: 'center',
  },
  successIconBox: {
    backgroundColor: colors.correctIconSurface,
  },
  failureIconBox: {
    backgroundColor: colors.wrongIconSurface,
  },
  text: {
    flex: 1,
    fontFamily: fonts.dmSans.medium,
    fontSize: 12,
    lineHeight: 24,
  },
  successText: {
    color: colors.verdictCorrectText,
  },
  failureText: {
    color: colors.wrongDeep,
  },
});
