import { useState, type ReactElement } from 'react';
import { Pressable, Text, View } from 'react-native';
import { styles } from './ShortList.styles';

/** Tyle najnowszych pozycji widać bez rozwijania. */
const SHORT = 3;

/** Lista pokazująca 3 pierwsze pozycje i „Pokaż wszystkie (N)”. */
export function ShortList<T>({ items, renderItem }: { items: T[]; renderItem: (item: T) => ReactElement }) {
  const [expanded, setExpanded] = useState(false);
  const shown = expanded ? items : items.slice(0, SHORT);

  return (
    <View style={styles.list}>
      {shown.map(renderItem)}
      {items.length > SHORT ? (
        <Pressable onPress={() => setExpanded(!expanded)} hitSlop={8} accessibilityRole="button">
          <Text style={styles.toggle}>{expanded ? 'Pokaż mniej' : `Pokaż wszystkie (${items.length})`}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}
