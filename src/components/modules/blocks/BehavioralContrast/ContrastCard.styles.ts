import { StyleSheet, type ViewStyle } from 'react-native';
import { colors, radii, shadows, textStyles } from '../../../../theme';

export type ContrastVariant = 'avoid' | 'focus';

export const ICON_SIZE = 20;
export const ICON_STROKE = 2;
const BULLET_SIZE = 6;

/** Kolory wariantów karty: ramka, tło, akcent (ikona, tytuł, kropki). */
export const palettes: Record<ContrastVariant, { card: ViewStyle; accent: string }> = {
  avoid: {
    card: { borderColor: colors.negativeBorder, backgroundColor: colors.negativeSurface },
    accent: colors.negative,
  },
  focus: {
    card: { borderColor: colors.positiveBorder, backgroundColor: colors.positiveSurface },
    accent: colors.positive,
  },
};

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: radii.card,
    borderWidth: 1.5,
    boxShadow: shadows.soft,
  },
  body: {
    flex: 1,
    marginTop: -2, // wyrównanie tytułu (lineHeight 24) do ikony 20
  },
  title: {
    ...textStyles.cardTitle,
  },
  lead: {
    ...textStyles.cardLead,
  },
  list: {
    gap: 6,
    marginTop: 12,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bullet: {
    width: BULLET_SIZE,
    height: BULLET_SIZE,
    borderRadius: BULLET_SIZE / 2,
  },
  listText: {
    ...textStyles.cardListItem,
    flex: 1,
  },
});
