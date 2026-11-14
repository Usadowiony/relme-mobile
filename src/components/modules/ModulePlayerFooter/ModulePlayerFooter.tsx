import { View, Text, Pressable } from 'react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import type { FooterAction } from '../blocks/types';
import {
  styles,
  toneColor,
  primaryTextColor,
  CHEVRON_SIZE,
  CHEVRON_STROKE,
} from './ModulePlayerFooter.styles';

// ┌────────────────────────────────────┐
// │ (      Sprawdź dlaczego       )    │  ← opcjonalny (secondary)
// │ (           Dalej            › )    │
// └────────────────────────────────────┘
// Cofanie: przesunięcie palcem w prawo po treści (bez przycisku).

export function ModulePlayerFooter({
  bottomInset,
  primary,
  secondary,
}: {
  bottomInset: number;
  primary: FooterAction;
  secondary?: FooterAction;
}) {
  const textColor = primaryTextColor(primary);

  return (
    <View style={[styles.container, { paddingBottom: Math.max(bottomInset, 16) }]}>
      {secondary && (
        <Pressable
          onPress={secondary.onPress}
          disabled={secondary.disabled}
          accessibilityRole="button"
        >
          <View style={[styles.button, styles.secondary]}>
            <Text style={styles.secondaryText}>{secondary.label}</Text>
          </View>
        </Pressable>
      )}

      <Pressable
        onPress={primary.onPress}
        disabled={primary.disabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: !!primary.disabled }}
      >
        <View style={[styles.button, { backgroundColor: toneColor(primary) }]}>
          <Text style={[styles.primaryText, { color: textColor }]}>{primary.label}</Text>
          {primary.showChevron && (
            <View style={styles.chevron}>
              <ChevronRight size={CHEVRON_SIZE} color={textColor} strokeWidth={CHEVRON_STROKE} />
            </View>
          )}
        </View>
      </Pressable>
    </View>
  );
}
