import { View, Text, Pressable } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import ChevronDown from 'lucide-react-native/icons/chevron-down';
import ChevronUp from 'lucide-react-native/icons/chevron-up';
import Check from 'lucide-react-native/icons/check';
import X from 'lucide-react-native/icons/x';
import type { ChoiceOption } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import {
  styles,
  CHEVRON_SIZE,
  ICON_STROKE,
  MARK_ICON_SIZE,
  LIST_FADE_MS,
} from './StepSelect.styles';

// ─────────────────────────────────────────────────────────────
// Wybór odpowiedzi w kroku (rozwijana lista w miejscu, jak w Figmie):
//   [ Wybierz z listy...            ⌄ ]   – zamknięta / zablokowana
//   [ Wybierz z listy...            ⌃ ]   – otwarta:
//   │ Lęk / Poczucie odrzucenia        │     etykieta + opis
//   │ Czuję niepokój, że…              │
//   [ Lęk / Poczucie odrzucenia     ✓ ]   – wybrana (turkus); tap = zmiana
// Po „Sprawdź odpowiedzi” (decyzja autora 14.11.2026) wybór dostaje
// zieloną / czerwoną ramkę i ✓ / ✕, bez możliwości zmiany.
// Wygląd na wewnętrznych View – NativeWind gubi `style` jako funkcję w Pressable.
// ─────────────────────────────────────────────────────────────

const PLACEHOLDER = 'Wybierz z listy...';

export function StepSelect({
  options,
  picked,
  open,
  disabled,
  checked,
  onToggle,
  onPick,
}: {
  options: ChoiceOption[];
  picked: ChoiceOption | null;
  open: boolean;
  /** Krok zablokowany albo odpowiedzi już sprawdzone. */
  disabled: boolean;
  /** Odpowiedzi sprawdzone – pokaż werdykt wyboru. */
  checked: boolean;
  onToggle: () => void;
  onPick: (optionId: string) => void;
}) {
  if (picked && !open) {
    const tone = checked ? (picked.is_correct ? 'correct' : 'wrong') : 'picked';
    return (
      <Pressable
        onPress={onToggle}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityHint={disabled ? undefined : 'Zmień odpowiedź'}
      >
        <View style={[styles.box, styles[`${tone}Box`]]}>
          <Text style={[styles.selectedLabel, styles[`${tone}Text`]]}>{picked.label}</Text>
          <View style={[styles.mark, styles[`${tone}Mark`]]}>
            {tone === 'wrong' ? (
              <X size={MARK_ICON_SIZE} color={colors.verdictMark} strokeWidth={ICON_STROKE} absoluteStrokeWidth />
            ) : (
              <Check
                size={MARK_ICON_SIZE}
                color={tone === 'picked' ? colors.selectSelectedSurface : colors.verdictMark}
                strokeWidth={ICON_STROKE}
                absoluteStrokeWidth
              />
            )}
          </View>
        </View>
      </Pressable>
    );
  }

  const Chevron = open ? ChevronUp : ChevronDown;

  return (
    <View>
      <Pressable
        onPress={onToggle}
        disabled={disabled}
        accessibilityRole="button"
        accessibilityState={{ expanded: open, disabled }}
      >
        <View style={[styles.box, styles.emptyBox, open && styles.boxOpen]}>
          <Text style={styles.placeholder}>{PLACEHOLDER}</Text>
          <Chevron size={CHEVRON_SIZE} color={colors.muted} strokeWidth={ICON_STROKE} absoluteStrokeWidth />
        </View>
      </Pressable>

      {open && (
        <Animated.View
          entering={FadeIn.duration(LIST_FADE_MS)}
          style={styles.list}
          accessibilityRole="radiogroup"
        >
          {options.map((option, i) => (
            <Pressable
              key={option.id}
              onPress={() => onPick(option.id)}
              accessibilityRole="radio"
              accessibilityState={{ checked: option.id === picked?.id }}
            >
              <View style={[styles.item, i < options.length - 1 && styles.itemDivider]}>
                <Text style={[styles.itemLabel, option.id === picked?.id && styles.itemLabelPicked]}>
                  {option.label}
                </Text>
                {!!option.description.trim() && (
                  <Text style={styles.itemDescription}>{option.description}</Text>
                )}
              </View>
            </Pressable>
          ))}
        </Animated.View>
      )}
    </View>
  );
}
