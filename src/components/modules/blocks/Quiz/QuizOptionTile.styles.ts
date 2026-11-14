import { StyleSheet } from 'react-native';
import { colors, radii, shadows, textStyles } from '../../../../theme';

export const MARK_SIZE = 16;
export const MARK_STROKE = 2;

const BORDER = 1;
const INDICATOR = 28;
const DOT = 8;
const DIMMED_OPACITY = 0.55;

// Zrzut autora: kafelek 338 × 54, odstęp 16, kółko 28 pt 24 pt od lewej,
// tekst 22 pt za kółkiem; „twardy spód” jak w Sondażu.
export const styles = StyleSheet.create({
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 22,
    minHeight: 54,
    paddingVertical: 12 - BORDER,
    paddingLeft: 24 - BORDER,
    paddingRight: 20 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.card,
    borderColor: colors.optionBorder,
    backgroundColor: colors.optionSurface,
    boxShadow: shadows.option,
  },
  idle: {},
  selected: {
    borderColor: colors.optionSelectedBorder,
    backgroundColor: colors.primary,
    boxShadow: shadows.optionSelected,
  },
  dimmed: {
    opacity: DIMMED_OPACITY,
  },
  correct: {
    borderColor: colors.verdictCorrectText,
    backgroundColor: colors.verdictCorrect,
    boxShadow: shadows.optionCorrect,
  },
  wrong: {
    borderColor: colors.wrongDeep,
    backgroundColor: colors.verdictWrong,
    boxShadow: shadows.optionWrong,
  },
  inactive: {
    opacity: DIMMED_OPACITY,
  },

  indicator: {
    width: INDICATOR,
    height: INDICATOR,
    borderRadius: INDICATOR / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.optionBorder,
  },
  idleIndicator: {},
  dimmedIndicator: {},
  inactiveIndicator: {},
  // Wypełniony kafelek: lekko rozjaśnione koło (kropka przed sprawdzeniem,
  // ✓ / ✕ po sprawdzeniu – białe).
  selectedIndicator: {
    backgroundColor: colors.indicatorOnFilled,
  },
  correctIndicator: {
    backgroundColor: colors.indicatorOnFilled,
  },
  wrongIndicator: {
    backgroundColor: colors.indicatorOnFilled,
  },
  dot: {
    width: DOT,
    height: DOT,
    borderRadius: DOT / 2,
    backgroundColor: colors.white,
  },

  label: {
    ...textStyles.optionLabel,
    flex: 1,
    fontSize: 15,
    color: colors.textDark,
  },
  labelFilled: {
    color: colors.white,
  },
});
