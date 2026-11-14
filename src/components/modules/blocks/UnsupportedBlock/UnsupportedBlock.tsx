import { useEffect } from 'react';
import { View, Text } from 'react-native';
import { styles } from './UnsupportedBlock.styles';

/**
 * Karta zastępcza dla bloku, którego mobilka jeszcze nie obsługuje.
 * Od razu zalicza widok, więc moduł testowy da się przejść do końca.
 */
export function UnsupportedBlock({
  blockType,
  complete,
}: {
  blockType: string;
  complete: () => void;
}) {
  useEffect(() => {
    complete();
  }, [complete]);

  return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        <Text style={styles.icon}>🧩</Text>
        <Text style={styles.title}>Ten blok nie jest jeszcze obsługiwany</Text>
        <Text style={styles.body}>Pracujemy nad nim. Na razie możesz przejść dalej.</Text>
        <Text style={styles.type}>{blockType}</Text>
      </View>
    </View>
  );
}
