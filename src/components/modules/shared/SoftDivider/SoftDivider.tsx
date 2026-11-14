import { View, Text } from 'react-native';
import { styles } from './SoftDivider.styles';

// ─────────────── WYJAŚNIENIE ───────────────
// Separator z napisem w stylu przewodnim (ekrany wyjaśnień).

export function SoftDivider({ label }: { label: string }) {
  return (
    <View style={styles.row} accessibilityRole="header">
      <View style={styles.line} />
      <Text style={styles.label}>{label}</Text>
      <View style={styles.line} />
    </View>
  );
}
