import { Keyboard, Pressable, Text, View } from 'react-native';
import { useKeyboardVisible } from '../../../hooks/useKeyboardVisible';
import { styles } from './NoteToolbar.styles';

/** Pasek narzędzi notatki (nad klawiaturą). „Gotowe” tylko chowa klawiaturę. */
export function NoteToolbar({
  disabled,
  onAddClipping,
  onAddThenNow,
}: {
  disabled: boolean;
  onAddClipping: () => void;
  onAddThenNow: () => void;
}) {
  const typing = useKeyboardVisible();

  return (
    <View style={styles.root}>
      <Pressable onPress={onAddClipping} disabled={disabled} hitSlop={4} accessibilityRole="button">
        {({ pressed }) => (
          <View style={[styles.button, styles.clipping, pressed && styles.pressed]}>
            <Text style={[styles.text, styles.clippingText]}>+ Wycinek</Text>
          </View>
        )}
      </Pressable>
      <Pressable onPress={onAddThenNow} disabled={disabled} hitSlop={4} accessibilityRole="button">
        {({ pressed }) => (
          <View style={[styles.button, styles.thenNow, pressed && styles.pressed]}>
            <Text style={[styles.text, styles.thenNowText]}>+ Wtedy i teraz</Text>
          </View>
        )}
      </Pressable>
      <View style={styles.spacer} />
      {typing ? (
        <Pressable onPress={Keyboard.dismiss} hitSlop={10} accessibilityRole="button" accessibilityLabel="Schowaj klawiaturę">
          <Text style={[styles.text, styles.done]}>Gotowe</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
