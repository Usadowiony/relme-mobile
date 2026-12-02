import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const FADE_MS = 160;
export const STATUS_ICON = 14;
const STATUS = 30;

export const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 15,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.pathBackdrop,
  },
  fill: {
    flex: 1,
  },
  panel: {
    marginTop: 10,
    marginHorizontal: 16,
    maxHeight: '70%',
    borderRadius: 18,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.pathHeaderBorder,
    boxShadow: '0px 8px 20px 0px rgba(38, 56, 80, 0.15)',
    overflow: 'hidden',
  },
  list: {
    padding: 8,
    gap: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  rowCurrent: {
    backgroundColor: colors.pathBlueSoft,
  },
  status: {
    width: STATUS,
    height: STATUS,
    borderRadius: STATUS / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.pathTrack,
  },
  statusDone: {
    backgroundColor: colors.pathGreenBadge,
  },
  statusCurrent: {
    backgroundColor: colors.pathBlue,
  },
  statusLocked: {
    backgroundColor: colors.pathLocked,
  },
  statusNumber: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.white,
  },
  texts: {
    flex: 1,
  },
  label: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 11,
    lineHeight: 14,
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
    color: colors.pathInk,
  },
  titleLocked: {
    color: colors.pathLockedTitle,
  },
  count: {
    fontFamily: fonts.outfit.bold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.pathBlue,
  },
});
