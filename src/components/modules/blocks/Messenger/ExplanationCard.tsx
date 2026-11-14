import { View, Text } from 'react-native';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import CircleX from 'lucide-react-native/icons/circle-x';
import { colors } from '../../../../theme';
import { RichText } from '../../../ui/RichText';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { Callout } from '../../shared/Callout';
import { ChatBubble } from './ChatBubble';
import { ChatDivider } from './ChatDivider';
import type { MessengerTurn } from './messengerFlow';
import { styles, MARK_SIZE, MARK_STROKE } from './ExplanationCard.styles';

// ─────────────────────────────────────────────────────────────
// Wyjaśnienie jednego wyboru (ekran „Sprawdź dlaczego”):
// ┌──────────────────────────────────────────┐
// │ (👩) [ Znowu nie wyniosłeś śmieci ]      │
// │          [ Dasz sobie radę, dzielna… ] ⓧ │
// │ ─────────────── WYJAŚNIENIE ──────────── │
// │ Na czym polegał błąd?                    │
// │ Treść (akapity, **wyróżnienia**) • punkty │
// │ [ ✨ Zapamiętaj / 💡 Złota zasada ]      │
// └──────────────────────────────────────────┘
// Widżet: wspólny Callout (jeden w całej aplikacji).
// ─────────────────────────────────────────────────────────────

export function ExplanationCard({ turn }: { turn: MessengerTurn }) {
  const { node, option } = turn;
  const { explanation } = option;
  const points = explanation.points.filter((p) => p.trim().length > 0);
  const Mark = option.is_correct ? CircleCheck : CircleX;

  return (
    <ExerciseCard style={styles.card}>
      <ChatBubble side="incoming" text={node.message} />
      <ChatBubble
        side="outgoing"
        tone={option.is_correct ? 'default' : 'wrong'}
        text={option.text}
        trailing={
          <Mark
            size={MARK_SIZE}
            color={option.is_correct ? colors.correct : colors.wrongIcon}
            strokeWidth={MARK_STROKE}
            absoluteStrokeWidth
          />
        }
      />

      <ChatDivider label="Wyjaśnienie" compact />

      <View style={styles.content}>
        <View style={styles.texts}>
          <Text style={styles.title}>{explanation.title}</Text>
          {!!explanation.body.trim() && (
            <RichText
              text={explanation.body}
              style={styles.body}
              strongStyle={styles.strong}
              paragraphGap={8}
            />
          )}
          {points.length > 0 && (
            <View style={styles.points}>
              {points.map((point, i) => (
                <View key={i} style={styles.pointRow}>
                  <Text style={styles.body}>{'•'}</Text>
                  <Text style={[styles.body, styles.pointText]}>{point}</Text>
                </View>
              ))}
            </View>
          )}
        </View>

        <Callout value={explanation.widget} />
      </View>
    </ExerciseCard>
  );
}
