import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { NODE_SIZE, type Point } from '../boardLayout';
import { styles, BADGE_GAP, ROW_WIDTH } from './NodeBadge.styles';

export type NodeBadgeLabel = 'Kontynuuj' | 'Rozpocznij';

/**
 * Badge pod modułem („Kontynuuj” – żółty, „Rozpocznij” – niebieski).
 * Rysowany w osobnej warstwie NAD wszystkimi modułami (nic go nie przykrywa)
 * i klikalny – otwiera ten sam podgląd co moduł.
 */
export function NodeBadge({ label, center, onPress }: { label: NodeBadgeLabel; center: Point; onPress: () => void }) {
  const [pressed, setPressed] = useState(false);
  const yellow = label === 'Kontynuuj';

  return (
    <View
      style={[styles.row, { left: center.x - ROW_WIDTH / 2, top: center.y + NODE_SIZE / 2 + BADGE_GAP }]}
      pointerEvents="box-none"
    >
      <Pressable
        onPress={onPress}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <View style={[styles.wrap, pressed && styles.pressed]}>
          <View style={[styles.pointer, yellow ? styles.yellow : styles.blue]} />
          <View style={[styles.badge, yellow ? styles.yellow : styles.blue]}>
            <Text style={[styles.text, yellow ? styles.textYellow : styles.textBlue]}>{label}</Text>
          </View>
        </View>
      </Pressable>
    </View>
  );
}
