import { StyleSheet } from 'react-native';
import { colors, fonts, radii, shadows, textStyles } from '../../../../theme';

/** Czas wypełniania paska wyniku po głosowaniu. */
export const BAR_FILL_MS = 700;
/** Czas pojawienia się wiersza z wynikiem. */
export const RESULT_FADE_MS = 200;

const BORDER = 1;
const TRACK_HEIGHT = 13;

export const styles = StyleSheet.create({
  // Figma: 17 od krawędzi do treści = ramka 1 + padding 16.
  card: {
    gap: 8,
    padding: 17 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.card,
    borderColor: colors.optionBorder,
    backgroundColor: colors.optionSurface,
    boxShadow: shadows.option,
  },
  cardSelected: {
    borderColor: colors.optionSelectedBorder,
    backgroundColor: colors.primary,
    boxShadow: shadows.optionSelected,
  },
  label: {
    ...textStyles.optionLabel,
    color: colors.textDark,
  },
  labelSelected: {
    color: colors.white,
  },

  // ── Wynik: pasek + procent ──
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  track: {
    flex: 1,
    height: TRACK_HEIGHT,
    borderWidth: BORDER,
    borderRadius: TRACK_HEIGHT / 2,
    borderColor: colors.resultTrackBorder,
    backgroundColor: colors.white,
    overflow: 'hidden',
  },
  trackSelected: {
    borderColor: colors.resultTrackSelectedBorder,
    backgroundColor: colors.resultTrackSelected,
  },
  // Wypełnienie przykrywa też ramkę toru (jak w Figmie).
  fill: {
    position: 'absolute',
    top: -BORDER,
    bottom: -BORDER,
    left: -BORDER,
    borderRadius: TRACK_HEIGHT / 2,
    backgroundColor: colors.primary,
  },
  fillSelected: {
    backgroundColor: colors.white,
  },
  // Stała szerokość (mieści „100%”), żeby paski we wszystkich odpowiedziach miały równą długość.
  percent: {
    width: 34,
    textAlign: 'right',
    fontFamily: fonts.manrope.bold,
    fontSize: 12,
    lineHeight: 18,
    color: colors.textDark,
  },
  percentSelected: {
    color: colors.white,
  },
});
