import { Pressable, Text, View } from 'react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { colors } from '../../../theme';
import type { ThenNow } from '../../../types/openQuestions.types';
import { FlatButton } from '../FlatButton';
import { styles, ARROW_SIZE, ARROW_STROKE } from './ThenNowCard.styles';

/**
 * Porównanie w Moim zeszycie: do uzupełnienia (złota karta) albo gotowe.
 * Bez `onOpen` gotowa karta jest tylko do odczytu (np. w edycji notatki).
 */
export function ThenNowCard({ item, onOpen }: { item: ThenNow; onOpen?: () => void }) {
  if (item.change_text === null) {
    return (
      <View style={[styles.card, styles.pending]}>
        <View style={styles.labelRow}>
          <View style={styles.dot} />
          <Text style={styles.pendingLabel}>Wtedy i teraz · do uzupełnienia</Text>
        </View>
        <Text style={styles.question}>{item.question}</Text>
        <Text style={styles.pendingText}>Napisz, co się zmieniło.</Text>
        <View style={styles.action}>
          {onOpen ? <FlatButton label="Porównaj" tone="gold" size="sm" onPress={onOpen} /> : null}
        </View>
      </View>
    );
  }

  return (
    <Pressable
      onPress={onOpen}
      disabled={!onOpen}
      accessibilityRole={onOpen ? 'button' : undefined}
      accessibilityLabel={onOpen ? `Wtedy i teraz: ${item.question}` : undefined}
    >
      {({ pressed }) => (
        <View style={[styles.card, styles.done, pressed && styles.pressed]}>
          <Text style={styles.question}>{item.question}</Text>
          <View style={styles.pair}>
            <View style={[styles.side, styles.thenSide]}>
              <Text style={[styles.sideLabel, styles.thenLabel]}>Wtedy</Text>
              <Text style={[styles.sideText, styles.thenText]} numberOfLines={3}>
                {item.then.answer}
              </Text>
            </View>
            <ChevronRight size={ARROW_SIZE} color={colors.thenNowGoldBorder} strokeWidth={ARROW_STROKE} />
            <View style={[styles.side, styles.nowSide]}>
              <Text style={[styles.sideLabel, styles.nowLabel]}>Teraz</Text>
              <Text style={styles.sideText} numberOfLines={3}>
                {item.now.answer}
              </Text>
            </View>
          </View>
          <Text style={styles.change} numberOfLines={3}>
            „{item.change_text}”
          </Text>
        </View>
      )}
    </Pressable>
  );
}
