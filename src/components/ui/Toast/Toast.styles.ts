import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const ANIM_MS = 200;

export const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    alignItems: 'center',
    zIndex: 30,
  },
  box: {
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: colors.toast,
  },
  text: {
    flexShrink: 1,
    fontFamily: fonts.outfit.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.toastText,
  },
  action: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.toastAction,
  },
});
