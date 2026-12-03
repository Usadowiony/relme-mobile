import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../../theme';

export const LABEL_ICON = 15;
export const LABEL_STROKE = 2.6;
export const LOCK_ICON = 16;
export const LOCK_STROKE = 2.4;

export const styles = StyleSheet.create({
  root: {
    gap: 14,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 13,
    lineHeight: 17,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    color: colors.openCoral,
  },
  question: {
    fontFamily: fonts.outfit.bold,
    fontSize: 24,
    lineHeight: 30,
    letterSpacing: -0.48,
    color: colors.pathInk,
  },
  hint: {
    fontFamily: fonts.outfit.regular,
    fontSize: 15,
    lineHeight: 21,
    color: colors.tabInactive,
  },
  info: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: colors.openInfoSurface,
  },
  lock: {
    marginTop: 1,
  },
  infoText: {
    flex: 1,
    fontFamily: fonts.outfit.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.pathInk,
  },
  error: {
    textAlign: 'center',
    fontFamily: fonts.outfit.semibold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.danger,
  },
});
