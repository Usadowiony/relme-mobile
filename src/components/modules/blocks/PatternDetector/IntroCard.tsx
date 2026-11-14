import { View, Text } from 'react-native';
import Flag from 'lucide-react-native/icons/flag';
import { colors } from '../../../../theme';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { styles, ICON_SIZE, ICON_STROKE } from './IntroCard.styles';

// ─────────────────────────────────────────────────────────────
// Nagłówek ćwiczenia (Figma 1065:834):
// ┌──────────────────────────────────────────────┐
// │ ⚑ Wychwyć green oraz red flagi w wypowiedzi   │  ← stały napis
// │                                               │
// │ Detektyw wzorców                       [🔭]   │  ← config.title
// │ Zaznacz fragmenty wypowiedzi, które…          │  ← config.subtitle
// └──────────────────────────────────────────────┘
// ─────────────────────────────────────────────────────────────

const KICKER = 'Wychwyć green oraz red flagi w wypowiedzi';

export function IntroCard({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <ExerciseCard style={styles.card}>
      <View style={styles.kickerRow} accessibilityRole="header">
        <Flag size={ICON_SIZE} color={colors.primary} strokeWidth={ICON_STROKE} absoluteStrokeWidth />
        <Text style={styles.kicker}>{KICKER}</Text>
      </View>

      <View style={styles.body}>
        <View style={styles.texts}>
          {!!title.trim() && <Text style={styles.title}>{title}</Text>}
          {!!subtitle.trim() && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
        {/* Miejsce na ilustrację lornetki (czeka na eksport z Figmy). */}
        <View style={styles.illustration} />
      </View>
    </ExerciseCard>
  );
}
