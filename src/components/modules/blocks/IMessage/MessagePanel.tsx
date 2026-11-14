import { View, Text } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { colors } from '../../../../theme';
import { styles, PANEL_FADE_MS, FADE_STOPS, PINNED_PADDING } from './MessagePanel.styles';

// ─────────────────────────────────────────────────────────────
// Panel „Treść odpowiedzi:” (Figma 1058:1643) – turkusowa karta z wiadomością
// złożoną z wybranych odpowiedzi.
//   MessagePanel        – zwykła karta (na końcu treści po sprawdzeniu,
//                          bez etykiety w „Tak mogła brzmieć Twoja odpowiedź”)
//   PinnedMessagePanel  – przypięta do dołu ekranu w trakcie wybierania
//                          (stopka bloku), z białym wygaszeniem treści nad nią
//                          (Figma 1058:1641).
// ─────────────────────────────────────────────────────────────

const LABEL = 'Treść odpowiedzi:';

export function MessagePanel({ text, showLabel = true }: { text: string; showLabel?: boolean }) {
  return (
    <View style={styles.panel} accessibilityLabel={showLabel ? `${LABEL} ${text}` : text}>
      {showLabel && <Text style={styles.label}>{LABEL}</Text>}
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

export function PinnedMessagePanel({ text }: { text: string }) {
  const insets = useSafeAreaInsets();

  return (
    <Animated.View
      entering={FadeIn.duration(PANEL_FADE_MS)}
      style={[styles.pinned, { paddingBottom: PINNED_PADDING + insets.bottom }]}
    >
      <View style={styles.fade} pointerEvents="none">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id="messagePanelFade" x1="0" y1="0" x2="0" y2="1">
              {FADE_STOPS.map(([offset, opacity]) => (
                <Stop
                  key={offset}
                  offset={offset}
                  stopColor={colors.messagePanelFade}
                  stopOpacity={opacity}
                />
              ))}
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#messagePanelFade)" />
        </Svg>
      </View>
      <MessagePanel text={text} />
    </Animated.View>
  );
}

