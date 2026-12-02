import { Text, View } from 'react-native';
import { styles } from './MarkerTitle.styles';

/**
 * Tytuł ekranu z „zakreślaczem” – jasnoniebieski pas pod dolną częścią
 * tekstu, jak markerem (Figma: „Zakreślacz – tytuły ekranów i logo”).
 */
export function MarkerTitle({ children }: { children: string }) {
  return (
    <View style={styles.wrap}>
      <View style={styles.marker} pointerEvents="none" />
      <Text style={styles.text} numberOfLines={1}>
        {children}
      </Text>
    </View>
  );
}
