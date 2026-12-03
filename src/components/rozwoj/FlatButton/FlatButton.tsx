import { Pressable, Text, View } from 'react-native';
import { styles } from './FlatButton.styles';

/**
 * Przycisk z płaską „stopką” (ekrany Rozwoju): koral = zapis,
 * złoty = przejście dalej, biały = akcja poboczna. Wciśnięty opada na stopkę.
 */
export function FlatButton({
  label,
  onPress,
  tone = 'coral',
  size = 'lg',
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  tone?: 'coral' | 'gold' | 'white';
  size?: 'sm' | 'lg';
  disabled?: boolean;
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
          <Text style={[styles.text, styles[`${size}Text`], styles[`${tone}Text`], disabled && styles.disabledText]}>
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}
