import { StyleSheet } from 'react-native';
import { colors } from '../../../../theme';

/** Figma Messenger: 29 pt (Komunikat JA: 35 pt przez prop size). */
export const AVATAR_SIZE = 29;
export const PLACEHOLDER_ICON_SIZE = 16;
export const PLACEHOLDER_ICON_STROKE = 1.5;

export const styles = StyleSheet.create({
  placeholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.gray,
  },
});
