import { useCallback, useEffect, useRef, type RefObject } from 'react';
import {
  Keyboard,
  TextInput,
  type GestureResponderEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';

// ─────────────────────────────────────────────────────────────
// Pole, w którym się pisze, zawsze widoczne nad klawiaturą: po jej
// wysunięciu (i gdy treść urośnie) przewija listę tak, żeby pole
// zmieściło się w widocznej części. Ekran musi sam zwężać się nad
// klawiaturą (KeyboardAvoidingView).
// Pole wyższe niż widoczna część (długa notatka): po wysunięciu klawiatury
// widoczne zostaje dotknięte miejsce, a przy pisaniu na końcu – koniec tekstu.
// Pisanie w środku nie przewija (żeby tekst nie uciekał spod palca).
// ─────────────────────────────────────────────────────────────

/** Odstęp (pt) między polem a krawędzią widocznej części. */
const GAP = 12;
/** Zapas (pt) pod dotkniętym miejscem – mniej więcej jedna linia tekstu. */
const TOUCH_GAP = 40;

export function useKeyboardReveal(
  scrollRef: RefObject<ScrollViewInstance | null>,
  /** Czy kursor stoi na końcu tekstu (domyślnie tak). */
  caretAtEnd?: RefObject<boolean>,
) {
  const offset = useRef(0);
  const touchY = useRef<number | null>(null);
  const always = useRef(true);
  const caret = caretAtEnd ?? always;

  const reveal = useCallback(
    (reason: 'keyboard' | 'typing') => {
      const field = TextInput.State.currentlyFocusedInput();
      const scroll = scrollRef.current;
      if (!field || !scroll) return;
      scroll.measureInWindow((_sx, top, _sw, height) => {
        field.measureInWindow((_fx, fieldTop, _fw, fieldHeight) => {
          const bottom = top + height;
          const fieldBottom = fieldTop + fieldHeight + GAP;
          let delta = 0;
          if (fieldHeight + 2 * GAP <= height) {
            if (fieldBottom > bottom) delta = fieldBottom - bottom;
            else if (fieldTop - GAP < top) delta = fieldTop - GAP - top;
          } else if (reason === 'keyboard' && touchY.current !== null) {
            delta = Math.max(0, touchY.current + TOUCH_GAP - bottom);
          } else if (caret.current) {
            delta = Math.max(0, fieldBottom - bottom);
          }
          if (Math.abs(delta) < 1) return;
          scroll.scrollTo({ y: Math.max(0, offset.current + delta), animated: true });
        });
      });
    },
    [scrollRef, caret],
  );

  useEffect(() => {
    const sub = Keyboard.addListener('keyboardDidShow', () => reveal('keyboard'));
    return () => sub.remove();
  }, [reveal]);

  const onScroll = useCallback((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    offset.current = e.nativeEvent.contentOffset.y;
  }, []);

  const onContentSizeChange = useCallback(() => {
    if (Keyboard.isVisible()) reveal('typing');
  }, [reveal]);

  const onTouchStart = useCallback((e: GestureResponderEvent) => {
    touchY.current = e.nativeEvent.pageY;
  }, []);

  return { onScroll, onContentSizeChange, onTouchStart };
}
