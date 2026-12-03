import { useEffect, useRef, useState, type ReactNode } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import { GestureDetector, useCompetingGestures, usePanGesture, usePinchGesture } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { styles, TURN_MS } from './PagePager.styles';

// ─────────────────────────────────────────────────────────────
// Kartkowanie zeszytu. Jedna wspólna pozycja `pos` (pt, strona × szerokość);
// każda kartka liczy z niej swoje przesunięcie, więc zmiana strony nigdy
// nie migocze. Do przodu: bieżąca kartka odjeżdża w lewo i odsłania
// następną leżącą pod spodem. Wstecz: poprzednia wsuwa się z lewej na
// wierzch. Szczypanie zmniejsza kartkę; puszczona poniżej progu → przegląd.
// Tylko transform (bez zaginania kartek) – decyzja ze SPEC Rozwoju.
// ─────────────────────────────────────────────────────────────

/** Ruch w poziomie (pt), po którym kartkowanie rusza; pion oddaje przewijaniu. */
const ACTIVE_OFFSET_X = 14;
const FAIL_OFFSET_Y = 12;
/** Zmiana strony po przesunięciu o tę część szerokości albo szybkim machnięciu (pt/s). */
const TURN_FRACTION = 0.3;
const TURN_VELOCITY = 600;
/** Opór za pierwszą i ostatnią stroną. */
const EDGE_RESISTANCE = 0.25;
/** Szczypanie: najmniejsza skala i próg otwarcia przeglądu. */
const MIN_ZOOM = 0.45;
const OVERVIEW_ZOOM = 0.8;

const TIMING = { duration: TURN_MS, easing: Easing.out(Easing.cubic) };

type Props = {
  count: number;
  index: number;
  onIndexChange: (index: number) => void;
  onPinchOut: () => void;
  renderPage: (index: number) => ReactNode;
};

export function PagePager({ count, index, onIndexChange, onPinchOut, renderPage }: Props) {
  const [width, setWidth] = useState(0);
  const pos = useSharedValue(0);
  const startPos = useSharedValue(0);
  const zoom = useSharedValue(1);
  const widthSV = useSharedValue(0);
  const positioned = useRef(false);
  /** Strona, na którą sam pager właśnie animuje (żeby efekt nie zaczynał animacji od nowa). */
  const settlingTo = useRef<number | null>(null);

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w !== width) setWidth(w);
  };

  useEffect(() => {
    if (!width) return;
    widthSV.set(width);
    if (!positioned.current) {
      positioned.current = true;
      pos.set(index * width);
      return;
    }
    if (settlingTo.current === index) {
      settlingTo.current = null;
      return;
    }
    pos.set(withTiming(index * width, TIMING));
  }, [index, width, pos, widthSV]);

  const settle = (target: number) => {
    settlingTo.current = target;
    onIndexChange(target);
  };

  const last = count - 1;

  const pan = usePanGesture({
    activeOffsetX: [-ACTIVE_OFFSET_X, ACTIVE_OFFSET_X],
    failOffsetY: [-FAIL_OFFSET_Y, FAIL_OFFSET_Y],
    maxPointers: 1,
    onActivate: () => {
      'worklet';
      startPos.set(pos.get());
    },
    onUpdate: (e) => {
      'worklet';
      const max = last * widthSV.get();
      let next = startPos.get() - e.translationX;
      if (next < 0) next *= EDGE_RESISTANCE;
      else if (next > max) next = max + (next - max) * EDGE_RESISTANCE;
      pos.set(next);
    },
    onDeactivate: (e) => {
      'worklet';
      const w = widthSV.get();
      if (!w) return;
      const from = Math.round(startPos.get() / w);
      let target = from;
      if (!e.canceled) {
        if (e.translationX < -w * TURN_FRACTION || e.velocityX < -TURN_VELOCITY) target = from + 1;
        else if (e.translationX > w * TURN_FRACTION || e.velocityX > TURN_VELOCITY) target = from - 1;
      }
      target = Math.max(0, Math.min(last, target));
      pos.set(withTiming(target * w, TIMING));
      if (target !== from) scheduleOnRN(settle, target);
    },
  });

  const pinch = usePinchGesture({
    onUpdate: (e) => {
      'worklet';
      zoom.set(Math.max(MIN_ZOOM, Math.min(1.05, e.scale)));
    },
    onDeactivate: () => {
      'worklet';
      const open = zoom.get() < OVERVIEW_ZOOM;
      zoom.set(withTiming(1, { duration: open ? 0 : 200 }));
      if (open) scheduleOnRN(onPinchOut);
    },
  });

  const gesture = useCompetingGestures(pinch, pan);

  const zoomStyle = useAnimatedStyle(() => ({
    transform: [{ scale: zoom.get() }],
    borderRadius: zoom.get() < 1 ? 18 : 0,
  }));

  // Zamontowane tylko sąsiedztwo bieżącej strony.
  const slots: number[] = [];
  for (let i = Math.max(0, index - 1); i <= Math.min(last, index + 1); i++) slots.push(i);

  return (
    <GestureDetector gesture={gesture}>
      <View style={styles.area} onLayout={onLayout}>
        <Animated.View style={[styles.area, styles.zoomed, zoomStyle]}>
          {width > 0 &&
            slots.map((i) => (
              <PagerSlot key={i} index={i} count={count} pos={pos} width={width}>
                {renderPage(i)}
              </PagerSlot>
            ))}
        </Animated.View>
      </View>
    </GestureDetector>
  );
}

function PagerSlot({
  index,
  count,
  pos,
  width,
  children,
}: {
  index: number;
  count: number;
  pos: SharedValue<number>;
  width: number;
  children: ReactNode;
}) {
  const style = useAnimatedStyle(() => {
    // t < 0: kartka już przewrócona (odjeżdża w lewo); t ≥ 0: leży na swoim miejscu.
    const t = index - pos.get() / width;
    return { transform: [{ translateX: t < 0 ? Math.max(-1, t) * width : 0 }] };
  });
  return <Animated.View style={[styles.slot, { zIndex: count - index }, style]}>{children}</Animated.View>;
}
