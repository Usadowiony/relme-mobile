import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { ChatAvatar } from '../../shared/ChatAvatar';
import { styles, BUBBLE_FADE_MS } from './ChatBubble.styles';

// ─────────────────────────────────────────────────────────────
// Dymek czatu.
//   incoming  (👩) [ wiadomość rozmówcy ]           – z awatarem, po lewej
//   outgoing                 [ Twoja odpowiedź ] ⓧ – po prawej, opcjonalna ikona
// Ton dymka wysłanego: default (primary), wrong (czerwony obrys – błędna
// odpowiedź w wyniku), better (zielony – przykładowa lepsza odpowiedź,
// bez wyrównania do prawej).
// ─────────────────────────────────────────────────────────────

export type BubbleTone = 'default' | 'wrong' | 'better';

export function ChatBubble({
  side,
  text,
  tone = 'default',
  trailing,
}: {
  side: 'incoming' | 'outgoing';
  text: string;
  tone?: BubbleTone;
  /** Element za dymkiem wysłanym (np. ikona ✕ / ✓ w wyjaśnieniu). */
  trailing?: ReactNode;
}) {
  if (side === 'incoming') {
    return (
      <Animated.View entering={FadeIn.duration(BUBBLE_FADE_MS)} style={styles.incomingRow}>
        <ChatAvatar />
        <View style={[styles.bubble, styles.incoming]}>
          <Text style={styles.text}>{text}</Text>
        </View>
      </Animated.View>
    );
  }

  if (tone === 'better') {
    return (
      <View style={[styles.bubble, styles.better]}>
        <Text style={[styles.text, styles.betterText]}>{text}</Text>
      </View>
    );
  }

  return (
    <Animated.View entering={FadeIn.duration(BUBBLE_FADE_MS)} style={styles.outgoingRow}>
      <View style={[styles.bubble, tone === 'wrong' ? styles.wrong : styles.outgoing]}>
        <Text style={[styles.text, tone === 'wrong' ? styles.wrongText : styles.outgoingText]}>
          {text}
        </Text>
      </View>
      {trailing}
    </Animated.View>
  );
}
