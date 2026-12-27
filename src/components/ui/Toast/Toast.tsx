import { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { styles, ANIM_MS } from './Toast.styles';

/** Jak długo widać komunikat (ms). */
const VISIBLE_MS = 4000;

export type ToastContent = {
  text: string;
  action?: { label: string; onPress: () => void };
};

/** Krótki komunikat u dołu ekranu, opcjonalnie z przyciskiem (np. „Cofnij”). */
export function Toast({ toast, onHide }: { toast: ToastContent | null; onHide: () => void }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(onHide, VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [toast, onHide]);

  if (!toast) return null;
  const { action } = toast;

  return (
    <View style={styles.layer} pointerEvents="box-none">
      <Animated.View
        entering={FadeInDown.duration(ANIM_MS)}
        exiting={FadeOutDown.duration(ANIM_MS)}
        style={styles.box}
        accessibilityLiveRegion="polite"
      >
        <Text style={styles.text}>{toast.text}</Text>
        {action ? (
          <Pressable
            onPress={() => {
              action.onPress();
              onHide();
            }}
            hitSlop={12}
            accessibilityRole="button"
          >
            <Text style={styles.action}>{action.label}</Text>
          </Pressable>
        ) : null}
      </Animated.View>
    </View>
  );
}
