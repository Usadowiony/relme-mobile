import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import { colors } from '../../../../theme';
import { styles, BADGE_ICON_SIZE, BADGE_ICON_STROKE } from './ConclusionCard.styles';

// ─────────────────────────────────────────────────────────────
// Styl przewodni – karta wniosków po błędnej odpowiedzi (Figma 1022:608):
// ┌──────────────────────────────────────────────┐
// │ (?) Jak powinna wyglądać reakcja?             │  ← plakietka + tytuł
// │ …treść (children, odstęp 22)…                 │
// └──────────────────────────────────────────────┘
// Dziennik myśli: reakcja krok po kroku; Komunikat JA: „Tak mogła brzmieć
// Twoja odpowiedź”.
// ─────────────────────────────────────────────────────────────

export function ConclusionCard({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: LucideIcon;
  children: ReactNode;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Icon
            size={BADGE_ICON_SIZE}
            color={colors.reactionIcon}
            strokeWidth={BADGE_ICON_STROKE}
            absoluteStrokeWidth
          />
        </View>
        <Text style={styles.title} accessibilityRole="header">
          {title}
        </Text>
      </View>

      <View style={styles.content}>{children}</View>
    </View>
  );
}
