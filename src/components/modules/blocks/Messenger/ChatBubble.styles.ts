import { StyleSheet } from 'react-native';
import { colors, radii, textStyles } from '../../../../theme';

/** Czas pojawienia się nowego dymka. */
export const BUBBLE_FADE_MS = 250;

const BORDER = 1;
/** Dymek nie zajmuje całej szerokości – jak w komunikatorze. */
const MAX_WIDTH = '72%';

export const styles = StyleSheet.create({
  incomingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  outgoingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 8,
  },
  // Figma: padding 12 / 8, promień 8. Ramka 1 jest w każdym wariancie
  // (w wysłanym w kolorze tła), żeby wszystkie dymki miały równą wysokość.
  bubble: {
    maxWidth: MAX_WIDTH,
    paddingHorizontal: 12 - BORDER,
    paddingVertical: 8 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.bubble,
  },
  incoming: {
    flexShrink: 1,
    borderColor: colors.cardBorder,
    backgroundColor: colors.chatSurface,
  },
  outgoing: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  wrong: {
    borderColor: colors.wrong,
    backgroundColor: colors.wrongSurface,
  },
  better: {
    alignSelf: 'flex-start',
    maxWidth: '85%',
    borderColor: colors.betterBubbleBorder,
    backgroundColor: colors.betterBubble,
  },
  // Wspólny styl dymków w całej aplikacji (Jakarta 13/18, decyzja autora 14.11.2026).
  text: {
    ...textStyles.chatBubble,
    color: colors.chatText,
  },
  outgoingText: {
    color: colors.white,
  },
  wrongText: {
    color: colors.wrong,
  },
  betterText: {
    color: colors.betterBubbleText,
  },
});
