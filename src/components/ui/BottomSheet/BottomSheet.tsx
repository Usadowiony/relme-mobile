import { useCallback, useEffect, type ReactNode } from 'react';
import { Keyboard, KeyboardAvoidingView, Modal, Pressable, View, useWindowDimensions } from 'react-native';
import { GestureDetector, GestureHandlerRootView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';
import { useKeyboardVisible } from '../../../hooks/useKeyboardVisible';
import { styles, OPEN_MS, CLOSE_MS, MIN_BOTTOM, MAX_HEIGHT } from './BottomSheet.styles';

/** Zamknięcie przeciągnięciem uchwytu w dół: odległość (pt) albo szybkość (pt/s). */
const CLOSE_DISTANCE = 90;
const CLOSE_VELOCITY = 900;

/**
 * Arkusz wysuwany od dołu nad całym ekranem (także nad zakładkami).
 * Otwiera się po zamontowaniu; `close` z dziecka, tło, uchwyt i „wstecz”
 * chowają go z animacją, a dopiero potem woła `onClosed`.
 * Trzyma się nad klawiaturą.
 */
export function BottomSheet({
  onClosed,
  children,
}: {
  onClosed: () => void;
  children: (close: () => void) => ReactNode;
}) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const typing = useKeyboardVisible();
  const closing = useSharedValue(false);
  const offset = useSharedValue(height);
  const backdrop = useSharedValue(0);

  useEffect(() => {
    offset.set(withTiming(0, { duration: OPEN_MS, easing: Easing.out(Easing.cubic) }));
    backdrop.set(withTiming(1, { duration: OPEN_MS }));
  }, [offset, backdrop]);

  const close = useCallback(() => {
    if (closing.get()) return;
    closing.set(true);
    Keyboard.dismiss();
    backdrop.set(withTiming(0, { duration: CLOSE_MS }));
    const slide = { duration: CLOSE_MS, easing: Easing.in(Easing.cubic) };
    offset.set(
      withTiming(height, slide, () => {
        'worklet';
        scheduleOnRN(onClosed);
      }),
    );
  }, [closing, backdrop, offset, height, onClosed]);

  const drag = usePanGesture({
    runOnJS: true,
    onUpdate: (e) => {
      if (!closing.get()) offset.set(Math.max(0, e.translationY));
    },
    onDeactivate: (e) => {
      if (closing.get()) return;
      if (!e.canceled && (e.translationY > CLOSE_DISTANCE || e.velocityY > CLOSE_VELOCITY)) close();
      else offset.set(withSpring(0, { damping: 22, stiffness: 260 }));
    },
  });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: offset.get() }] }));
  const backdropStyle = useAnimatedStyle(() => ({ opacity: backdrop.get() }));
  const paddingBottom = typing ? MIN_BOTTOM : Math.max(insets.bottom, MIN_BOTTOM);

  return (
    <Modal visible transparent animationType="none" statusBarTranslucent onRequestClose={close}>
      <GestureHandlerRootView style={styles.fill}>
        <Animated.View style={[styles.backdrop, backdropStyle]} />
        <KeyboardAvoidingView behavior="padding" style={styles.column}>
          <Pressable style={styles.outside} onPress={close} accessibilityLabel="Zamknij" />
          <Animated.View style={[styles.sheet, { paddingBottom, maxHeight: height * MAX_HEIGHT }, sheetStyle]}>
            <GestureDetector gesture={drag}>
              <View style={styles.handleArea}>
                <View style={styles.handle} />
              </View>
            </GestureDetector>
            {children(close)}
          </Animated.View>
        </KeyboardAvoidingView>
      </GestureHandlerRootView>
    </Modal>
  );
}
