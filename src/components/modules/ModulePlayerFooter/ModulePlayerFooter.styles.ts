import { StyleSheet } from 'react-native';
import { colors, layout, radii, textStyles } from '../../../theme';
import type { FooterAction, FooterTone } from '../blocks/types';

export const CHEVRON_SIZE = 20;
export const CHEVRON_STROKE = 2;

const TONE_COLORS: Record<FooterTone, string> = {
  primary: colors.primary,
  success: colors.success,
  danger: colors.danger,
};

export function toneColor(action: FooterAction): string {
  return action.disabled ? colors.disabled : TONE_COLORS[action.tone ?? 'primary'];
}

export function primaryTextColor(action: FooterAction): string {
  return action.disabled ? colors.disabledText : colors.neutral;
}

export const styles = StyleSheet.create({
  container: {
    gap: 10,
    paddingHorizontal: layout.gutter,
    paddingTop: 12,
  },
  button: {
    height: 56,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 48,
    borderRadius: radii.button,
  },
  chevron: {
    position: 'absolute',
    right: 24,
  },
  secondary: {
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.white,
  },
  secondaryText: {
    ...textStyles.button,
    color: colors.primary,
  },
  primaryText: {
    ...textStyles.button,
  },
});
