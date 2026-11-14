import { StyleSheet } from 'react-native';
import { colors, fonts } from '../../../../theme';

export type MarkTone = 'neutral' | 'plain' | 'red' | 'green' | 'redMuted' | 'greenMuted';

// Figma (zrzut 14.11.2026): fragment = jasne tło + kreska pod spodem,
// tekst zawsze ciemny. Ćwiczenie: linie co 38 pt (kafelek 24 + 14),
// wyjaśnienie: co 32 pt (24 + 8), neutralny tekst bez tła.
const CHIP_HEIGHT = 26;
const RADIUS = 3;
const LINE = 2;
const FRAGMENT_GAP = 4;
const CHIP_PAD = 2;

export const ROW_GAP = { exercise: 12, reveal: 6 } as const;

export const styles = StyleSheet.create({
  text: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chip: {
    height: CHIP_HEIGHT,
    justifyContent: 'center',
    borderBottomWidth: LINE,
    borderColor: 'transparent',
  },
  chipPressed: {
    opacity: 0.6,
  },
  roundStart: {
    borderTopLeftRadius: RADIUS,
    borderBottomLeftRadius: RADIUS,
  },
  roundEnd: {
    borderTopRightRadius: RADIUS,
    borderBottomRightRadius: RADIUS,
  },
  padStart: {
    paddingLeft: CHIP_PAD,
  },
  // Koniec fragmentu: wcięcie + przerwa przed następnym fragmentem.
  padEnd: {
    paddingRight: CHIP_PAD,
    marginRight: FRAGMENT_GAP,
  },
  word: {
    fontFamily: fonts.jakarta.regular,
    fontSize: 16,
    lineHeight: 22,
    color: colors.textDark,
  },
});

export const markStyles = StyleSheet.create({
  neutral: { backgroundColor: colors.patternNeutral, borderColor: colors.patternNeutralLine },
  plain: {},
  red: { backgroundColor: colors.patternRedSurface, borderColor: colors.patternRedLine },
  green: { backgroundColor: colors.patternGreenSurface, borderColor: colors.patternGreenLine },
  redMuted: { backgroundColor: colors.patternRedMutedSurface, borderColor: colors.patternRedMutedLine },
  greenMuted: { backgroundColor: colors.patternGreenMutedSurface, borderColor: colors.patternGreenMutedLine },
});
