import { StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows } from '../../../../theme';

export const BADGE_ICON_SIZE = 15;
export const ICON_STROKE = 1.5;

const BADGE = 24;
const BORDER = 1;

export const styles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 16 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.exerciseCard,
    borderColor: colors.betterBorder,
    backgroundColor: colors.betterSurface,
    boxShadow: shadows.soft,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    width: BADGE,
    height: BADGE,
    borderRadius: BADGE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.betterBubble,
  },
  title: {
    flex: 1,
    fontFamily: fonts.manrope.extrabold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.betterTitle,
  },
  body: {
    gap: 18,
    paddingHorizontal: 9,
  },
  example: {
    gap: 12,
  },
  label: {
    fontFamily: fonts.manrope.bold,
    fontSize: 12,
    lineHeight: 16,
    color: colors.chatText,
  },
});
