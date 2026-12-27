import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './FlatButton.styles';

/**
 * Przycisk z płaską „stopką” (ekrany Rozwoju): koral = zapis,
 * złoty = przejście dalej, biały = akcja poboczna, morski = notatki
 * (`tealOutline` – biały z morską ramką). Wciśnięty opada na stopkę.
 */
export function FlatButton({
  label,
  onPress,
  tone = 'coral',
  size = 'lg',
  disabled = false,
  icon,
}: {
  label: string;
  onPress: () => void;
  tone?: 'coral' | 'gold' | 'white' | 'teal' | 'tealOutline';
  size?: 'sm' | 'lg';
  disabled?: boolean;
  /** Ikona przed napisem. */
  icon?: ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      {({ pressed }) => (
        <View
          style={[styles.button, styles[size], styles[tone], pressed && styles.pressed, disabled && styles.disabled]}
        >
          {icon}
          <Text style={[styles.text, styles[`${size}Text`], styles[`${tone}Text`], disabled && styles.disabledText]}>
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
