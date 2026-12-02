import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../theme';

export const OPEN_MS = 280;
export const CLOSE_MS = 220;
/** Start/koniec animacji: arkusz schowany pod dolną krawędzią. */
export const OFFSCREEN = 700;
/** Zamknięcie przeciągnięciem w dół: odległość (pt) albo szybkość (pt/s). */
export const CLOSE_DISTANCE = 110;
export const CLOSE_VELOCITY = 900;

export const HEADER_ICON = 26;
export const CHIP_ICON = 15;
export const INFO_ICON = 18;
const ICON_CIRCLE = 56;

export const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    justifyContent: 'flex-end',
    zIndex: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: colors.pathBackdrop,
  },
  fill: {
    flex: 1,
  },
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 10,
    paddingBottom: 24,
    gap: 16,
    boxShadow: '0px -4px 16px 0px rgba(38, 56, 80, 0.12)',
  },
  handle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.pathTrack,
    marginBottom: 6,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconCircle: {
    width: ICON_CIRCLE,
    height: ICON_CIRCLE,
    borderRadius: ICON_CIRCLE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  icon_available: {
    backgroundColor: colors.pathBlue,
    borderColor: colors.pathBlueDark,
  },
  'icon_in-progress': {
    backgroundColor: colors.pathYellow,
    borderColor: colors.pathYellowDark,
  },
  icon_completed: {
    backgroundColor: colors.white,
    borderColor: colors.pathGreen,
  },
  icon_locked: {
    backgroundColor: colors.pathLocked,
    borderColor: colors.pathLockedBorder,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  kicker: {
    fontFamily: fonts.outfit.bold,
    fontSize: 12,
    lineHeight: 15,
    letterSpacing: 0.6,
    textTransform: 'uppercase',
    color: colors.pathLockedLabel,
  },
  title: {
    fontFamily: fonts.outfit.bold,
    fontSize: 22,
    lineHeight: 27,
    letterSpacing: -0.3,
    color: colors.pathInk,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: colors.pathChip,
  },
  chipKind: {
    backgroundColor: colors.pathBlueSoft,
  },
  chipText: {
    fontFamily: fonts.outfit.bold,
    fontSize: 13,
    lineHeight: 16,
    color: colors.pathLockedTitle,
  },
  chipKindText: {
    color: colors.pathBlueDark,
  },
  description: {
    fontFamily: fonts.outfit.regular,
    fontSize: 16,
    lineHeight: 23,
    color: colors.pathInk,
  },
  note: {
    fontFamily: fonts.outfit.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.pathLockedLabel,
  },
  doneRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  doneText: {
    flex: 1,
    fontFamily: fonts.outfit.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.pathGreen,
  },
  lockedBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: colors.pathLockedBorder,
    backgroundColor: colors.pathLocked,
    marginTop: 4,
  },
  lockedText: {
    flex: 1,
    fontFamily: fonts.outfit.semibold,
    fontSize: 14,
    lineHeight: 19,
    color: colors.pathLockedTitle,
  },
  cta: {
    height: 56,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    marginTop: 4,
  },
  ctaPressed: {
    transform: [{ translateY: 2 }],
    boxShadow: 'none',
  },
  cta_available: {
    backgroundColor: colors.pathBlue,
    borderColor: colors.pathBlueDark,
    boxShadow: `0px 4px 0px 0px ${colors.pathBlueDark}`,
  },
  'cta_in-progress': {
    backgroundColor: colors.pathYellow,
    borderColor: colors.pathYellowDark,
    boxShadow: `0px 4px 0px 0px ${colors.pathYellowDark}`,
  },
  cta_completed: {
    backgroundColor: colors.white,
    borderColor: colors.pathBlue,
    boxShadow: `0px 4px 0px 0px ${colors.pathBlue}`,
  },
  cta_locked: {},
  ctaText: {
    fontFamily: fonts.outfit.extrabold,
    fontSize: 16,
    lineHeight: 20,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  ctaText_available: {
    color: colors.white,
  },
  'ctaText_in-progress': {
    color: colors.pathOnYellow,
  },
  ctaText_completed: {
    color: colors.pathBlue,
  },
  ctaText_locked: {},
});
