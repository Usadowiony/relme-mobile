import { View, Text } from 'react-native';
import PencilLine from 'lucide-react-native/icons/pencil-line';
import type { TextBlock } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { RichText } from '../../../ui/RichText';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { PartnerMessage } from './PartnerMessage';
import { styles, ICON_SIZE, ICON_STROKE } from './ContextCard.styles';

// ─────────────────────────────────────────────────────────────
// Nagłówek ćwiczenia (Figma 1058:1186):
// ┌──────────────────────────────────────────────┐
// │ ✎ Stwórz prawidłową odpowiedź                 │
// │ Kontekst wiadomości                           │  ← context.title
// │ Partner w emocjach kieruje do Ciebie…         │  ← context.body
// │ (👩) [ Znowu nie wyniosłeś śmieci! ]           │  ← partner_message
// └──────────────────────────────────────────────┘
// ─────────────────────────────────────────────────────────────

const KICKER = 'Stwórz prawidłową odpowiedź';

export function ContextCard({ context, partnerMessage }: { context: TextBlock; partnerMessage: string }) {
  return (
    <ExerciseCard style={styles.card}>
      <View style={styles.kickerRow} accessibilityRole="header">
        <PencilLine size={ICON_SIZE} color={colors.primary} strokeWidth={ICON_STROKE} absoluteStrokeWidth />
        <Text style={styles.kicker}>{KICKER}</Text>
      </View>

      {(!!context.title.trim() || !!context.body.trim()) && (
        <View style={styles.context}>
          {!!context.title.trim() && <Text style={styles.title}>{context.title}</Text>}
          {!!context.body.trim() && (
            <RichText
              text={context.body}
              style={styles.body}
              strongStyle={styles.strong}
              paragraphGap={6}
            />
          )}
        </View>
      )}

      {!!partnerMessage.trim() && (
        <View style={styles.message}>
          <PartnerMessage text={partnerMessage} />
        </View>
      )}
    </ExerciseCard>
  );
}
