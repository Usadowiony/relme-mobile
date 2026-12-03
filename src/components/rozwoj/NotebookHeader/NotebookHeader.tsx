import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './NotebookHeader.styles';

/**
 * Górny pasek ekranów zeszytu w kolorze okładki: ciemniejszy pas grzbietu
 * przy prawej krawędzi i ciemna krawędź u dołu. Treść podaje ekran.
 * Mój zeszyt: grzbiet po lewej (`spine`) i gumka w innym kolorze (`band`).
 */
export function NotebookHeader({
  color,
  edge,
  band = edge,
  spine = false,
  children,
}: {
  color: string;
  edge: string;
  band?: string;
  spine?: boolean;
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.root,
        spine && styles.rootWithSpine,
        { backgroundColor: color, borderBottomColor: edge, paddingTop: insets.top + 10 },
      ]}
    >
      {spine && <View style={[styles.spine, { backgroundColor: edge }]} />}
      <View style={[styles.band, { backgroundColor: band }]} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

/** Okrągły przycisk na pasku zeszytu (wstecz, strzałki stron). */
export function HeaderCircleButton({
  onPress,
  disabled = false,
  label,
  children,
}: {
  onPress: () => void;
  disabled?: boolean;
  label: string;
  children: ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      hitSlop={6}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
    >
      {({ pressed }) => (
        <View style={[styles.circle, pressed && styles.pressed, disabled && styles.disabled]}>{children}</View>
      )}
    </Pressable>
  );
}

/** Tytuł i podtytuł na pasku zeszytu. */
export function HeaderTitle({ title, subtitle }: { title: string; subtitle?: string | null }) {
  return (
    <View style={styles.titleBox}>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>
      {subtitle ? (
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
