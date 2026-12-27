import { useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { colors } from '../../../theme';
import { styles } from './LongTextField.styles';

export type LongTextTone = 'teal' | 'coral';

/** Od tylu znaków przed limitem pokazujemy licznik. */
const COUNTER_FROM = 200;

/**
 * Wieloliniowe pole na własne słowa (odpowiedź, „co się zmieniło”).
 * Rośnie z tekstem do maksymalnej wysokości, potem przewija się w środku.
 * `readOnly` pokazuje sam tekst w tej samej ramce.
 */
export function LongTextField({
  value,
  onChangeText,
  maxLength,
  label,
  placeholder,
  tone = 'teal',
  readOnly = false,
  disabled = false,
  compact = false,
  accessibilityLabel,
}: {
  value: string;
  onChangeText?: (text: string) => void;
  maxLength: number;
  /** Mały napis nad tekstem, w ramce. */
  label?: string;
  placeholder?: string;
  tone?: LongTextTone;
  readOnly?: boolean;
  /** Trwa zapis: widać pole, ale nie da się pisać. */
  disabled?: boolean;
  /** Niskie pole (np. podpis wycinka). */
  compact?: boolean;
  accessibilityLabel: string;
}) {
  const [focused, setFocused] = useState(false);
  const left = maxLength - value.length;

  return (
    <View style={[styles.box, styles[tone], focused && styles[`${tone}Focused`], disabled && styles.disabled]}>
      {label ? <Text style={[styles.label, styles[`${tone}Label`]]}>{label}</Text> : null}
      {readOnly ? (
        <Text style={styles.text}>{value}</Text>
      ) : (
        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          editable={!disabled}
          multiline
          maxLength={maxLength}
          placeholder={placeholder}
          placeholderTextColor={colors.tabInactive}
          selectionColor={colors.pathBlue}
          textAlignVertical="top"
          accessibilityLabel={accessibilityLabel}
          style={[styles.text, styles.input, compact && styles.compact]}
        />
      )}
      {!readOnly && left <= COUNTER_FROM ? (
        <Text style={styles.counter}>
          {value.length} / {maxLength}
        </Text>
      ) : null}
    </View>
  );
}
