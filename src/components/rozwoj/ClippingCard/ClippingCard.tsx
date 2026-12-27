import { Pressable, Text, View } from 'react-native';
import SquarePen from 'lucide-react-native/icons/square-pen';
import { colors, notebookColor } from '../../../theme';
import type { Clipping } from '../../../types/diary.types';
import { clippingSource } from '../../../utils/diary';
import { styles, PEN_SIZE, PEN_STROKE } from './ClippingCard.styles';

type Shown = Pick<Clipping, 'fragment' | 'comment' | 'notebook_name' | 'color_key' | 'page'>;

/**
 * Wycinek: zdanie z zakreślaczem, pasek i źródło w kolorze zeszytu, pod
 * spodem podpis. `onPress` – cała karta jest przyciskiem; `onOpenSource` –
 * przyciskiem jest samo źródło; `addLabel` – zachęta, gdy nie ma podpisu.
 */
export function ClippingCard({
  clipping,
  onPress,
  onOpenSource,
  addLabel,
}: {
  clipping: Shown;
  onPress?: () => void;
  onOpenSource?: () => void;
  addLabel?: string;
}) {
  const { color, edge } = notebookColor(clipping.color_key);
  const source = clippingSource(clipping);

  const card = (
    <View style={styles.card}>
      <View style={[styles.bar, { backgroundColor: color }]} />
      <View style={styles.content}>
        <Text style={styles.fragment}>
          <Text style={styles.marker}>{clipping.fragment}</Text>
        </Text>
        {onOpenSource && clipping.page ? (
          <Pressable
            onPress={onOpenSource}
            hitSlop={10}
            accessibilityRole="link"
            accessibilityLabel={`Otwórz stronę: ${source}`}
          >
            <Text style={[styles.source, styles.link, { color: edge }]}>{source}</Text>
          </Pressable>
        ) : (
          <Text style={[styles.source, { color: edge }]}>{source}</Text>
        )}
        {clipping.comment ? (
          <View style={styles.commentRow}>
            <View style={styles.pen}>
              <SquarePen size={PEN_SIZE} color={colors.thenNowGoldBorder} strokeWidth={PEN_STROKE} />
            </View>
            <Text style={styles.comment}>{clipping.comment}</Text>
          </View>
        ) : addLabel ? (
          <Text style={styles.add}>{addLabel}</Text>
        ) : null}
      </View>
    </View>
  );

  if (!onPress) return card;
  return (
    <Pressable onPress={onPress} accessibilityRole="button">
      {({ pressed }) => <View style={pressed && styles.pressed}>{card}</View>}
    </Pressable>
  );
}
