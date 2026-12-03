import { useCallback, useEffect, useRef, type RefObject } from 'react';
import { Keyboard, TextInput, type NativeScrollEvent, type NativeSyntheticEvent, type ScrollViewInstance } from 'react-native';

// ─────────────────────────────────────────────────────────────
// Pole, w którym się pisze, zawsze widoczne nad klawiaturą: po jej
// wysunięciu (i gdy treść urośnie) przewija listę tak, żeby pole
// zmieściło się w widocznej części. Ekran musi sam zwężać się nad
// klawiaturą (KeyboardAvoidingView).
// ─────────────────────────────────────────────────────────────

/** Odstęp (pt) między polem a krawędzią widocznej części. */
const GAP = 12;

export function useKeyboardReveal(scrollRef: RefObject<ScrollViewInstance | null>) {
  const offset = useRef(0);

  const reveal = useCallback(() => {
    const field = TextInput.State.currentlyFocusedInput();
    const scroll = scrollRef.current;
    if (!field || !scroll) return;
    scroll.measureInWindow((_sx, top, _sw, height) => {
      field.measureInWindow((_fx, fieldTop, _fw, fieldHeight) => {
        const below = fieldTop + fieldHeight + GAP - (top + height);
        const above = top + GAP - fieldTop;
        // Pole wyższe niż widoczna część: ważniejszy jego dół (tam się pisze).
        const delta = below > 0 ? below : above > 0 ? -above : 0;
        if (Math.abs(delta) < 1) return;
        scroll.scrollTo({ y: Math.max(0, offset.current + delta), animated: true });
      });
    });
  }, [scrollRef]);

  useEffect(() => {
    const sub = Keyboard.addListener('keyboardDidShow', reveal);
    return () => sub.remove();
  }, [reveal]);

  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    offset.current = e.nativeEvent.contentOffset.y;
  }, []);

  const onContentSizeChange = useCallback(() => {
    if (Keyboard.isVisible()) reveal();
  }, [reveal]);

  return { onScroll, onContentSizeChange };
}
