import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import ArrowDown from 'lucide-react-native/icons/arrow-down';
import ArrowUp from 'lucide-react-native/icons/arrow-up';
import { colors } from '../../../theme';
import { styles, FADE_MS, ICON_SIZE } from './JumpToCurrentButton.styles';

/**
 * Kontrastowy przycisk pod górnym paskiem (lewy górny róg): wraca do
 * bieżącego modułu, gdy użytkownik odjechał od niego na planszy.
 * Strzałka pokazuje, w którą stronę jest moduł.
 */
export function JumpToCurrentButton({
  top,
  direction,
  onPress,
}: {
  top: number;
  direction: 'up' | 'down';
  onPress: () => void;
}) {
  const [pressed, setPressed] = useState(false);
  const Arrow = direction === 'up' ? ArrowUp : ArrowDown;

  return (
    <Animated.View
      entering={FadeIn.duration(FADE_MS)}
      exiting={FadeOut.duration(FADE_MS)}
      style={[styles.root, { top }]}
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        accessibilityRole="button"
        accessibilityLabel="Wróć do bieżącego modułu"
      >
        <View style={[styles.button, pressed && styles.pressed]}>
          <Arrow size={ICON_SIZE} color={colors.white} strokeWidth={3} />
          <Text style={styles.label}>Bieżący moduł</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}
