import { Text, View } from 'react-native';
import { styles } from './MarkerTitle.styles';

/**
 * Tytuł ekranu z „zakreślaczem” – jasnoniebieski pas pod dolną częścią
 * tekstu, jak markerem (Figma: „Zakreślacz – tytuły ekranów i logo”).
 * `markerColor` – inny kolor zakreślacza (Rozwój: pomarańczowy).
 */
export function MarkerTitle({ children, markerColor }: { children: string; markerColor?: string }) {
  return (
    <View style={styles.wrap}>
      <View style={[styles.marker, markerColor ? { backgroundColor: markerColor } : null]} pointerEvents="none" />
      <Text style={styles.text} numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
}
