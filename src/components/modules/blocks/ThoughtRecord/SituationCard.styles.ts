import { StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows } from '../../../../theme';
import { EXERCISE_CARD_BORDER as B } from '../../shared/ExerciseCard';

export const ICON_SIZE = 26;
export const ICON_STROKE = 2;
export const BLOB_SOFT = { width: 132.527, height: 129.5 } as const;
export const BLOB_TALL = { width: 154.189, height: 186.335 } as const;

const SITUATION_BORDER = 2;
const CIRCLE = 124;

export const styles = StyleSheet.create({
  // Figma: padding 18 (dół 24), odstęp 28; bloby przycięte do karty.
  card: {
    gap: 28,
    paddingTop: 18 - B,
    paddingBottom: 24 - B,
    paddingHorizontal: 18 - B,
    overflow: 'hidden',
  },
  // Bloby w tle (pozycje z Figmy, przeliczone na nieobrócony kształt + obrót).
  blobCircle: {
    position: 'absolute',
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: CIRCLE / 2,
    left: 256 - B,
    top: 15.7 - B,
    backgroundColor: colors.situationBlobCircle,
  },
  blobSoft: {
    position: 'absolute',
    left: -35.9 - B,
    top: -13.3 - B,
    transform: [{ rotate: '150.9deg' }],
  },
  blobTall: {
    position: 'absolute',
    left: 21.4 - B,
    top: 113.1 - B,
    transform: [{ rotate: '76.64deg' }],
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 32,
  },
  kicker: {
    flex: 1,
    fontFamily: fonts.dmSans.bold,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.12,
    color: colors.primaryLabel,
  },
  // Figma: ramka 310 pt wyśrodkowana, min. 117 pt, tekst 260 pt.
  situation: {
    justifyContent: 'center',
    minHeight: 117,
    marginHorizontal: 12,
    paddingHorizontal: 25 - SITUATION_BORDER,
    paddingVertical: 14 - SITUATION_BORDER,
    borderWidth: SITUATION_BORDER,
    borderRadius: radii.tip,
    borderColor: colors.situationBorder,
    backgroundColor: colors.stepDone,
    boxShadow: shadows.situation,
  },
  situationText: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.white,
  },
  situationStrong: {
    fontFamily: fonts.jakarta.bold,
  },
});
