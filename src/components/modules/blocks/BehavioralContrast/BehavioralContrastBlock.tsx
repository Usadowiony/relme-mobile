import { useEffect } from 'react';
import { View, Text } from 'react-native';
import Brain from 'lucide-react-native/icons/brain';
import { colors } from '../../../../theme';
import type { BlockProps } from '../types';
import { Callout } from '../../shared/Callout';
import { ContrastCard } from './ContrastCard';
import { styles, KICKER_ICON_SIZE, KICKER_ICON_STROKE } from './BehavioralContrastBlock.styles';

// ─────────────────────────────────────────────────────────────
// Blok wiedzy „Kontrast Zachowań” (knowledge-behavioral-contrast)
//
//   🧠 Szybkie przypomnienie:          [ilustracja]
//   Lepiej wysłuchać partnera…
//   ┌ ⊗ Zamiast ─────────────┐
//   └────────────────────────┘
//   ┌ ✓ Skup się na ─────────┐
//   └────────────────────────┘
//   ┌ widżet (opcja) ────────┐
//
// Sam odczyt – widok zalicza się od razu po wyświetleniu.
// ─────────────────────────────────────────────────────────────

export function BehavioralContrastBlock({
  config,
  complete,
}: BlockProps<'knowledge-behavioral-contrast'>) {
  useEffect(() => {
    complete();
  }, [complete]);

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        {!!config.kicker && (
          <View style={styles.kickerRow}>
            <Brain
              size={KICKER_ICON_SIZE}
              color={colors.primaryDarken}
              strokeWidth={KICKER_ICON_STROKE}
            />
            <Text style={styles.kicker}>{config.kicker}</Text>
          </View>
        )}
        <Text style={styles.headline}>{config.headline}</Text>
      </View>

      <View style={styles.cards}>
        <ContrastCard variant="avoid" card={config.avoid} />
        <ContrastCard variant="focus" card={config.focus} />
        <Callout value={config.remember} />
      </View>
    </View>
  );
}
