import { View, Text } from 'react-native';
import { styles } from './ChatDivider.styles';

// ──────────────── JAK ODPOWIESZ? ────────────────
// Separator z napisem: nad odpowiedziami do wyboru i nad wyjaśnieniem.
// `compact` = niższy wariant z ekranu wyjaśnienia.

export function ChatDivider({ label, compact = false }: { label: string; compact?: boolean }) {
  return (
    <View style={[styles.row, compact && styles.compact]} accessibilityRole="header">
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
}
