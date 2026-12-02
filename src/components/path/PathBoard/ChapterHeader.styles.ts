import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';
import { CHAPTER_HEADER_HEIGHT } from '../boardLayout';

export const LOCK_SIZE = 12;

export const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: CHAPTER_HEADER_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    gap: 14,
  },
  line: {
    flex: 1,
    height: 2,
    backgroundColor: colors.pathBlue,
  },
  lineLocked: {
    backgroundColor: colors.pathLockedLine,
  },
  center: {
    alignItems: 'center',
    maxWidth: '62%',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  label: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.pathBlue,
  },
  labelLocked: {
    color: colors.pathLockedLabel,
  },
  title: {
    fontFamily: fonts.outfit.semibold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: -0.16,
    color: colors.pathInk,
  },
  titleLocked: {
    color: colors.pathLockedTitle,
  },
});
