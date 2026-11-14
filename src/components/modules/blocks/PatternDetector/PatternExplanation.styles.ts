import { StyleSheet } from 'react-native';
import { colors, fonts, radii } from '../../../../theme';

export const CHECK_SIZE = 16;
export const CHECK_STROKE = 2;

const BADGE = 26;
const BORDER = 1;

// Figma 1067:1254: margines boczny 20 (nagłówek 25), odstęp między
// sekcjami 26.
export const styles = StyleSheet.create({
  screen: {
    gap: 26,
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  // Nagłówek ~26 pt pod paskiem postępu; nagłówek + przewijanie dają 32.
  heading: {
    gap: 8,
    marginTop: -6,
    paddingHorizontal: 5,
  },
  headingTitle: {
    fontFamily: fonts.jakarta.bold,
    fontSize: 22,
    lineHeight: 26,
    color: colors.primaryDarken,
  },
  headingBody: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 18,
    color: colors.textDark,
  },
  strong: {
    fontFamily: fonts.jakarta.semibold,
  },
  // Wypowiedź: 16 pt pod nagłówkiem karty, 16 pt nad separatorem.
  statement: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  // Figma 1067:1333: jasnoszara karta, padding 16, ✓ w kółku 26, treść
  // wcięta pod tytuł (34 pt), 16 pt pod nagłówkiem.
  conclusion: {
    gap: 16,
    padding: 16 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.exerciseCard,
    borderColor: colors.patternConclusionBorder,
    backgroundColor: colors.patternConclusionSurface,
  },
  conclusionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  conclusionBadge: {
    width: BADGE,
    height: BADGE,
    borderRadius: BADGE / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.patternConclusionBadge,
  },
  conclusionTitle: {
    flex: 1,
    fontFamily: fonts.jakarta.bold,
    fontSize: 18,
    lineHeight: 26,
    color: colors.textDark,
  },
  conclusionText: {
    paddingLeft: 34,
    paddingRight: 18,
  },
  conclusionBody: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.inkBody,
  },
});
