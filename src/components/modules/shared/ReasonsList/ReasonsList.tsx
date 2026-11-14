import { View, Text } from 'react-native';
import Check from 'lucide-react-native/icons/check';
import { colors } from '../../../../theme';
import { styles, CHECK_SIZE, CHECK_STROKE } from './ReasonsList.styles';

/**
 * „Dlaczego to działa?” (styl przewodni): nagłówek + punkty z zielonym ✓.
 * Puste punkty są pomijane.
 */
export function ReasonsList({ title, points }: { title: string; points: string[] }) {
  const items = points.filter((p) => p.trim().length > 0);
  if (items.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      <View style={styles.list}>
        {items.map((point, i) => (
          <View key={i} style={styles.row}>
            <View style={styles.check}>
              <Check
                size={CHECK_SIZE}
                color={colors.betterAccent}
                strokeWidth={CHECK_STROKE}
                absoluteStrokeWidth
              />
            </View>
            <Text style={styles.text}>{point}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
