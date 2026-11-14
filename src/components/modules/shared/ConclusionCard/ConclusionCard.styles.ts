import { StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows } from '../../../../theme';

export const BADGE_ICON_SIZE = 16;
export const BADGE_ICON_STROKE = 1.5;

const BORDER = 1;
const BADGE = 24;

export const styles = StyleSheet.create({
  // Figma: ramka 1 pt #DDD, padding 24 / 18, odstęp 12.
  card: {
    gap: 12,
    paddingVertical: 24 - BORDER,
    paddingHorizontal: 18 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.exerciseCard,
    borderColor: colors.betterBorder,
    backgroundColor: colors.white,
    boxShadow: shadows.soft,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingBottom: 12,
  },
  badge: {
    width: BADGE,
    height: BADGE,
    borderRadius: BADGE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.reactionBadge,
  },
  title: {
    flex: 1,
    fontFamily: fonts.jakarta.extrabold,
    fontSize: 16,
    lineHeight: 20,
    color: colors.ink,
  },
  content: {
    gap: 22,
  },
});
