import { StyleSheet } from 'react-native';
import { colors, radii, shadows, textStyles } from '../../../../theme';

// Przykład rozmowy (eksport CSS Figmy): biała karta, ramka 2 #EBEBEB, r 10,
// padding 24 / 18, odstęp 22; awatar 29 z ramką #BABABA; dymki r 8,
// padding 12 / 8, maks. 75% szerokości; ikona werdyktu 21 (stroke 1.5), odstęp 12.

export const AVATAR_SIZE = 29;
export const VERDICT_ICON_SIZE = 21;
export const VERDICT_ICON_STROKE = 1.5;

const CARD_BORDER = 2;
const BUBBLE_BORDER = 1;
const AVATAR_BORDER = 1;

export const styles = StyleSheet.create({
  card: {
    gap: 22,
    paddingVertical: 24 - CARD_BORDER,
    paddingHorizontal: 18 - CARD_BORDER,
    borderWidth: CARD_BORDER,
    borderRadius: radii.exerciseCard,
    borderColor: colors.cardBorder,
    backgroundColor: colors.white,
    boxShadow: shadows.soft,
  },
  incomingRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    borderWidth: AVATAR_BORDER,
    borderColor: colors.knowledgeAvatarBorder,
    overflow: 'hidden',
  },
  replyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 12,
  },
  bubble: {
    flexShrink: 1,
    maxWidth: '75%',
    paddingHorizontal: 12 - BUBBLE_BORDER,
    paddingVertical: 8 - BUBBLE_BORDER,
    borderWidth: BUBBLE_BORDER,
    borderRadius: radii.bubble,
  },
  incoming: {
    borderColor: colors.cardBorder,
    backgroundColor: colors.chatSurface,
  },
  good: {
    borderColor: colors.chatGoodBorder,
    backgroundColor: colors.chatGoodSurface,
  },
  bad: {
    borderColor: colors.chatBadBorder,
    backgroundColor: colors.chatBadSurface,
  },
  text: {
    ...textStyles.chatBubble,
    color: colors.knowledgeText,
  },
  goodText: {
    color: colors.chatGoodText,
  },
  badText: {
    color: colors.chatBadText,
  },
});
