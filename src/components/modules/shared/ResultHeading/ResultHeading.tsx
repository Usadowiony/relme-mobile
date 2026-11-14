import { View, Text } from 'react-native';
import { RichText } from '../../../ui/RichText';
import { styles } from './ResultHeading.styles';

/**
 * Duży nagłówek sekcji ekranu wyjaśnienia (styl przewodni):
 *   To nie była odpowiednia analiza       ← tytuł (Plus Jakarta ExtraBold 24)
 *   Twój sposób interpretacji… **fakty**  ← opis z akapitami i wyróżnieniami
 * Używany dla wyniku na górze ekranu i dla „Czas na wnioski”.
 */
export function ResultHeading({ title, body }: { title: string; body?: string }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title} accessibilityRole="header">
        {title}
      </Text>
      {!!body?.trim() && <RichText text={body} style={styles.body} strongStyle={styles.strong} />}
    </View>
  );
}
