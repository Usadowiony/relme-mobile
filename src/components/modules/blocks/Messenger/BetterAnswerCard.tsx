import { View, Text } from 'react-native';
import MessageCircleCheck from 'lucide-react-native/icons/message-circle-check';
import type { MessengerConclusion } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { ReasonsList } from '../../shared/ReasonsList';
import { ChatBubble } from './ChatBubble';
import { styles, BADGE_ICON_SIZE, ICON_STROKE } from './BetterAnswerCard.styles';

// ┌──────────────────────────────────────────┐
// │ (💬) Jak możesz odpowiedzieć lepiej?     │
// │   Przykładowa odpowiedź                  │
// │   [ Słyszę, że jesteś zmęczona… ]        │
// │   Dlaczego to działa?                    │  ← wspólne ReasonsList
// │   ✓ Uznajesz i nazywasz jej uczucia      │    (styl przewodni)
// └──────────────────────────────────────────┘

const EXAMPLE_LABEL = 'Przykładowa odpowiedź';
const REASONS_LABEL = 'Dlaczego to działa?';

export function BetterAnswerCard({ better }: { better: MessengerConclusion['better'] }) {
  return (
    <View style={styles.card}>
      <View style={styles.titleRow}>
        <View style={styles.badge}>
          <MessageCircleCheck
            size={BADGE_ICON_SIZE}
            color={colors.betterAccent}
            strokeWidth={ICON_STROKE}
            absoluteStrokeWidth
          />
        </View>
        <Text style={styles.title}>{better.title}</Text>
      </View>

      <View style={styles.body}>
        {!!better.example.trim() && (
          <View style={styles.example}>
            <Text style={styles.label}>{EXAMPLE_LABEL}</Text>
            <ChatBubble side="outgoing" tone="better" text={better.example} />
          </View>
        )}
        <ReasonsList title={REASONS_LABEL} points={better.reasons} />
      </View>
    </View>
  );
}
