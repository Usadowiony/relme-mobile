import { Pressable, Text, View } from 'react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { colors, notebookColor } from '../../../theme';
import type { ShelfNotebook } from '../../../types/rozwoj.types';
import { styles, SPINE_HEIGHT } from './NotebookSpine.styles';

export { SPINE_HEIGHT };

type Props = {
  notebook: ShelfNotebook;
  width: number;
  onPress?: () => void;
  /** Sam kształt w czerni – cień na ścianie sceny. */
  silhouette?: boolean;
};

/**
 * Grzbiet zeszytu na półce. Bez odkrytych stron – szary „pusty”;
 * z nieprzeczytaną stroną – znaczek „nowa”. Wciśnięcie: grzbiet opada
 * na swoją stopkę.
 */
export function NotebookSpine({ notebook, width, onPress, silhouette = false }: Props) {
  if (silhouette) return <View style={[styles.silhouette, { width }]} />;

  const empty = notebook.unlocked_pages === 0;
  const { color, edge } = empty
    ? { color: colors.notebookEmpty, edge: colors.notebookEmptyEdge }
    : notebookColor(notebook.color_key);
  const hasNew = !empty && notebook.new_pages > 0;
  const label = empty ? 'pusty' : `${notebook.unlocked_pages} str.`;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Zeszyt ${notebook.name}, ${empty ? 'pusty' : `${notebook.unlocked_pages} odkrytych stron`}${hasNew ? ', nowa strona' : ''}`}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.spine,
            { width, backgroundColor: color, boxShadow: `0px 4px 0px 0px ${edge}` },
            pressed && styles.pressed,
          ]}
        >
          <View style={[styles.leftBand, { backgroundColor: edge }, !empty && styles.leftBandSoft]} />
          <View style={[styles.rightBand, { backgroundColor: edge }]} />

          <View style={[styles.nameChip, empty && styles.nameChipEmpty]}>
            <Text style={[styles.name, empty && styles.nameEmpty]} numberOfLines={1}>
              {notebook.name}
            </Text>
          </View>
          {hasNew && (
            <View style={styles.newBadge}>
              <Text style={[styles.newText, { color }]}>nowa</Text>
            </View>
          )}
          <View style={styles.spacer} />
          <Text style={[styles.count, empty && styles.countEmpty]}>{label}</Text>
          <View style={[styles.chevron, empty && styles.chevronEmpty]}>
            <ChevronRight size={16} color={colors.white} strokeWidth={3} />
          </View>
        </View>
      )}
    </Pressable>
  );
}
