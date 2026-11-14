import { StyleSheet } from 'react-native';
import { layout, textStyles } from '../../../../theme';

export const KICKER_ICON_SIZE = 14;
export const KICKER_ICON_STROKE = 1;

export const styles = StyleSheet.create({
  container: {
    paddingHorizontal: layout.gutter,
  },
  hero: {
    gap: 10,
    paddingTop: 24,
    paddingBottom: 24,
    // Miejsce po prawej na ilustrację (para + blob) – jak w mockupie.
    paddingRight: '32%',
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  kicker: {
    ...textStyles.kicker,
  },
  headline: {
    ...textStyles.blockHeading,
  },
  cards: {
    gap: 18,
  },
});
