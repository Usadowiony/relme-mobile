import type { ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import { styles } from './ExerciseCard.styles';

/**
 * Biała karta ćwiczenia (Figma: „obszar rozmowy” – ramka 2 pt #EBEBEB,
 * promień 10, miękki cień). Odstępy wewnątrz nadaje blok przez `style`.
 */
export function ExerciseCard({
  children,
  style,
}: {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, style]}>{children}</View>;
}
