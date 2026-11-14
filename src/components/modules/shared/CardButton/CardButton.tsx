import { View, Text, Pressable } from 'react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import RefreshCcw from 'lucide-react-native/icons/refresh-ccw';
import { colors } from '../../../../theme';
import { styles, ICON_SIZE, ICON_STROKE } from './CardButton.styles';

// ─────────────────────────────────────────────────────────────
// Przycisk w treści ćwiczenia (nie w stopce odtwarzacza), np. w karcie
// Messengera: „Wyślij”, „Sprawdź dlaczego”, „Następna strona”,
// „Spróbuj ponownie”.
//
//   filled   ( ███  Następna strona   › )   tło primary, biały tekst
//   outline  (     Sprawdź dlaczego   › )   obrys primary, jasne tło
//
// Ikona (strzałka / odświeżenie) przy prawej krawędzi, tekst zawsze
// wyśrodkowany. Rozmiar: sm (43, „Wyślij”), md (46), lg (49),
// xl (57, pod ekranem wyjaśnienia – styl przewodni, ciemniejsza ramka).
// Wyłączony: pełny robi się szary (Figma „Sprawdź odpowiedzi”),
// obrysowany półprzezroczysty.
// ─────────────────────────────────────────────────────────────

export type CardButtonVariant = 'filled' | 'outline';
export type CardButtonIcon = 'chevron' | 'retry';
export type CardButtonSize = 'sm' | 'md' | 'lg' | 'xl';

const ICONS = { chevron: ChevronRight, retry: RefreshCcw } as const;

export function CardButton({
  label,
  onPress,
  variant = 'filled',
  icon,
  size = 'md',
  disabled = false,
}: {
  label: string;
  onPress: () => void;
  variant?: CardButtonVariant;
  icon?: CardButtonIcon;
  size?: CardButtonSize;
  disabled?: boolean;
}) {
  const Icon = icon ? ICONS[icon] : null;
  const filledOff = disabled && variant === 'filled';
  const contentColor = filledOff ? colors.muted : variant === 'filled' ? colors.white : colors.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <View
        style={[
          styles.button,
          styles[size],
          styles[variant],
          size === 'xl' && variant === 'filled' && styles.filledEdge,
          disabled && (filledOff ? styles.filledDisabled : styles.disabled),
        ]}
      >
        <Text style={[styles.label, size === 'sm' && styles.labelSm, { color: contentColor }]}>
          {label}
        </Text>
        {Icon && (
          <View style={styles.icon}>
            <Icon
              size={ICON_SIZE}
              color={contentColor}
              strokeWidth={ICON_STROKE}
              absoluteStrokeWidth
            />
          </View>
        )}
      </View>
    </Pressable>
  );
}
