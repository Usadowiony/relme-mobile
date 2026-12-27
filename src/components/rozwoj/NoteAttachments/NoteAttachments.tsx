import { Pressable, View } from 'react-native';
import X from 'lucide-react-native/icons/x';
import { colors } from '../../../theme';
import type { Clipping, NoteItem } from '../../../types/diary.types';
import type { ThenNow } from '../../../types/openQuestions.types';
import { ClippingCard } from '../ClippingCard';
import { ThenNowCard } from '../ThenNowCard';
import { styles, X_SIZE, X_STROKE } from './NoteAttachments.styles';

/**
 * Wycinki i porównania dołączone do notatki. Z `onRemove` (edycja) każde ma
 * krzyżyk, a karty nic nie otwierają; bez niego działają odnośniki.
 */
export function NoteAttachments({
  items,
  clippings,
  thenNow,
  onRemove,
  onOpenSource,
  onOpenThenNow,
}: {
  items: NoteItem[];
  clippings: Clipping[];
  thenNow: ThenNow[];
  onRemove?: (item: NoteItem) => void;
  onOpenSource: (clipping: Clipping) => void;
  onOpenThenNow: (item: ThenNow) => void;
}) {
  if (items.length === 0) return null;

  const card = (item: NoteItem) => {
    if (item.type === 'clipping') {
      const clipping = clippings.find((c) => c.id === item.id);
      if (!clipping) return null;
      return <ClippingCard clipping={clipping} onOpenSource={onRemove ? undefined : () => onOpenSource(clipping)} />;
    }
    const comparison = thenNow.find((t) => t.question_id === item.id);
    if (!comparison) return null;
    return <ThenNowCard item={comparison} onOpen={onRemove ? undefined : () => onOpenThenNow(comparison)} />;
  };

  return (
    <View style={styles.list}>
      {items.map((item) => (
        <View key={`${item.type}-${item.id}`} style={onRemove && styles.removable}>
          {card(item)}
          {onRemove ? (
            <View style={styles.corner}>
              <Pressable
                onPress={() => onRemove(item)}
                hitSlop={8}
                accessibilityRole="button"
                accessibilityLabel={item.type === 'clipping' ? 'Usuń wycinek z notatki' : 'Usuń porównanie z notatki'}
              >
                {({ pressed }) => (
                  <View style={[styles.remove, pressed && styles.pressed]}>
                    <X size={X_SIZE} color={colors.tabInactive} strokeWidth={X_STROKE} />
                  </View>
                )}
              </Pressable>
            </View>
          ) : null}
        </View>
      ))}
    </View>
  );
}
