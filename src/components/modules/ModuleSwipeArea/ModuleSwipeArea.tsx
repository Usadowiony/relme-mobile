import { useMemo, useRef, type ReactNode } from 'react';
import type { ScrollViewInstance } from 'react-native';
import { GestureDetector, ScrollView, usePanGesture } from 'react-native-gesture-handler';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { useKeyboardReveal } from '../../../hooks/useKeyboardReveal';
import { useKeyboardVisible } from '../../../hooks/useKeyboardVisible';
import { ModuleScrollContext, type ModuleScroll } from './moduleScroll';
import { styles, MAX_DRAG, FADE_IN_MS } from './ModuleSwipeArea.styles';

// ─────────────────────────────────────────────────────────────
// Treść widoku z cofaniem przesunięciem palca w prawo (podgląd
// poprzedniego widoku). Do przodu tylko przyciskiem – decyzja autora
// (13.11.2026): swipe w lewo mógłby mylić użytkowników.
// Gest rusza dopiero po wyraźnym ruchu w poziomie (ACTIVE_OFFSET_X),
// a ruch w pionie (FAIL_OFFSET_Y) od razu oddaje dotyk przewijaniu.
// Treść lekko podąża za palcem; w zablokowaną stronę tylko „gumka”.
// Przy wysuniętej klawiaturze gest jest wyłączony (przesuwanie kursora
// w polu tekstowym nie może cofnąć widoku).
// ─────────────────────────────────────────────────────────────

/** Ruch w poziomie (pt), po którym gest się włącza. */
const ACTIVE_OFFSET_X = 20;
/** Ruch w pionie (pt), po którym gest odpuszcza na rzecz przewijania. */
const FAIL_OFFSET_Y = 12;
/** Próg cofnięcia: odległość (pt) albo szybkość (pt/s). */
const SWIPE_DISTANCE = 80;
const SWIPE_VELOCITY = 600;
/** Jak mocno treść podąża za palcem (dozwolony / zablokowany kierunek). */
const DRAG_FACTOR = 0.35;
const BLOCKED_DRAG_FACTOR = 0.08;

const clamp = (v: number) => Math.max(-MAX_DRAG, Math.min(MAX_DRAG, v));

export function ModuleSwipeArea({
  viewKey,
  canGoBack,
  onBack,
  children,
}: {
  /** Zmiana klucza = nowy widok (krótkie wejście fade). */
  viewKey: string;
  canGoBack: boolean;
  onBack: () => void;
  children: ReactNode;
}) {
  const offset = useSharedValue(0);
  const scrollRef = useRef<ScrollViewInstance>(null);
  const typing = useKeyboardVisible();
  const keyboardReveal = useKeyboardReveal(scrollRef);

  const scroll = useMemo<ModuleScroll>(
    () => ({
      scrollToTop: (animated = true) => scrollRef.current?.scrollTo({ y: 0, animated }),
      scrollToEnd: (animated = true) => scrollRef.current?.scrollToEnd({ animated }),
    }),
    [],
  );

  const pan = usePanGesture({
    enabled: !typing,
    activeOffsetX: [-ACTIVE_OFFSET_X, ACTIVE_OFFSET_X],
    failOffsetY: [-FAIL_OFFSET_Y, FAIL_OFFSET_Y],
    runOnJS: true,
    onUpdate: (e) => {
      const dx = e.translationX;
      const allowed = dx > 0 && canGoBack;
      offset.value = clamp(dx * (allowed ? DRAG_FACTOR : BLOCKED_DRAG_FACTOR));
    },
    onDeactivate: (e) => {
      offset.value = withSpring(0, { damping: 20, stiffness: 260 });
      if (e.canceled || !canGoBack) return;
      if (e.translationX > SWIPE_DISTANCE || e.velocityX > SWIPE_VELOCITY) onBack();
    },
  });

  const dragStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.area, dragStyle]}>
        <Animated.View key={viewKey} entering={FadeIn.duration(FADE_IN_MS)} style={styles.area}>
          <ScrollView
            ref={scrollRef}
            style={styles.area}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            scrollEventThrottle={16}
            {...keyboardReveal}
          >
            <ModuleScrollContext.Provider value={scroll}>{children}</ModuleScrollContext.Provider>
          </ScrollView>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}
