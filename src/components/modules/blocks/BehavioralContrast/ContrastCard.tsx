import { View, Text } from 'react-native';
import CircleX from 'lucide-react-native/icons/circle-x';
import CircleCheck from 'lucide-react-native/icons/circle-check';
import type { ContrastListCard } from '../../../../types/modules.types';
import { styles, palettes, ICON_SIZE, ICON_STROKE, type ContrastVariant } from './ContrastCard.styles';

/**
 * Karta kontrastu: „Zamiast” (avoid, czerwona) albo „Skup się na” (focus, zielona).
 * Ikona po lewej, obok tytuł, tekst prowadzący i lista punktów.
 */
export function ContrastCard({ variant, card }: { variant: ContrastVariant; card: ContrastListCard }) {
  const palette = palettes[variant];
  const Icon = variant === 'avoid' ? CircleX : CircleCheck;
  const points = card.points.filter((p) => p.trim().length > 0);

  return (
    <View style={[styles.card, palette.card]}>
      <Icon size={ICON_SIZE} color={palette.accent} strokeWidth={ICON_STROKE} />

      <View style={styles.body}>
        <Text style={[styles.title, { color: palette.accent }]}>{card.title}</Text>
        {!!card.lead && <Text style={styles.lead}>{card.lead}</Text>}

        {points.length > 0 && (
          <View style={styles.list}>
            {points.map((point, i) => (
              <View key={i} style={styles.listItem}>
                <View style={[styles.bullet, { backgroundColor: palette.accent }]} />
                <Text style={styles.listText}>{point}</Text>
              </View>
            ))}
          </View>
        )}
      </View>
    </View>
  );
}
