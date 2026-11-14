import { View, Text, Pressable } from 'react-native';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import { colors } from '../../../../theme';
import { styles, CHECK_SIZE, CHECK_STROKE } from './AnswerOption.styles';

// ─────────────────────────────────────────────────────────────
// Odpowiedź do wyboru w czacie (zaznaczenie przed „Wyślij”).
//   ( ) Przepraszam, masz rację…           – szara
//   (✓) Dobra, już nie dramatyzuj…         – zaznaczona: tło primary
// Wygląd na wewnętrznym View – NativeWind gubi `style` jako funkcję w Pressable.
// ─────────────────────────────────────────────────────────────

export function AnswerOption({
  text,
  selected,
  onPress,
}: {
  text: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      accessibilityLabel={text}
    >
      <View style={[styles.card, selected && styles.cardSelected]}>
        <View style={[styles.radio, selected && styles.radioSelected]}>
          {selected && (
            <CircleCheck
              size={CHECK_SIZE}
              color={colors.white}
              strokeWidth={CHECK_STROKE}
              absoluteStrokeWidth
            />
          )}
        </View>
        <Text style={[styles.text, selected && styles.textSelected]}>{text}</Text>
      </View>
    </Pressable>
  );
}
