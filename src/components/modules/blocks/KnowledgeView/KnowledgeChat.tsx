import { View, Text } from 'react-native';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import CircleX from 'lucide-react-native/icons/circle-x';
import { colors } from '../../../../theme';
import { ChatAvatar } from '../../shared/ChatAvatar';
import {
  styles,
  AVATAR_SIZE,
  VERDICT_ICON_SIZE,
  VERDICT_ICON_STROKE,
} from './KnowledgeChat.styles';

// ─────────────────────────────────────────────────────────────
// Przykład rozmowy (sam odczyt):
//   (👤) [ wiadomość rozmówcy ]
//                    ✓/✕ [ dobra / zła odpowiedź ]
// Awatar dobiera aplikacja wg płci użytkownika (jak w Messengerze).
// ─────────────────────────────────────────────────────────────

export function KnowledgeChat({
  message,
  reply,
  verdict,
}: {
  message: string;
  reply: string;
  verdict: 'good' | 'bad';
}) {
  const good = verdict === 'good';
  const Icon = good ? CircleCheck : CircleX;

  return (
    <View style={styles.card}>
      {!!message.trim() && (
        <View style={styles.incomingRow}>
          <View style={styles.avatar}>
            <ChatAvatar size={AVATAR_SIZE - 2} />
          </View>
          <View style={[styles.bubble, styles.incoming]}>
            <Text style={styles.text}>{message}</Text>
          </View>
        </View>
      )}
      {!!reply.trim() && (
        <View style={styles.replyRow}>
          <Icon
            size={VERDICT_ICON_SIZE}
            color={good ? colors.sectionGood : colors.sectionWrong}
            strokeWidth={VERDICT_ICON_STROKE}
          />
          <View style={[styles.bubble, good ? styles.good : styles.bad]}>
            <Text style={[styles.text, good ? styles.goodText : styles.badText]}>{reply}</Text>
          </View>
        </View>
      )}
    </View>
  );
}
