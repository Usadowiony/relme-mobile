import { StyleSheet } from 'react-native';
import { colors, radii, textStyles } from '../../../../theme';

export const AVATAR_SIZE = 35;

const BORDER = 1;

export const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  // Figma: padding 14 / 10, promień 8. Tekst: wspólny styl dymków (Jakarta 13/18).
  bubble: {
    flexShrink: 1,
    paddingHorizontal: 14 - BORDER,
    paddingVertical: 10 - BORDER,
    borderWidth: BORDER,
    borderRadius: radii.bubble,
    borderColor: colors.cardBorder,
    backgroundColor: colors.chatSurface,
  },
  text: {
    ...textStyles.chatBubble,
    color: colors.chatText,
  },
});
