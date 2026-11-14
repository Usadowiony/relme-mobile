import type { ReactNode } from 'react';
import { View, Text } from 'react-native';
import type { LucideIcon } from 'lucide-react-native';
import Quote from 'lucide-react-native/icons/quote';
import type { TextBlock } from '../../../../types/modules.types';
import { colors } from '../../../../theme';
import { RichText } from '../../../ui/RichText';
import { ExerciseCard } from '../ExerciseCard';
import { SoftDivider } from '../SoftDivider';
import {
  styles,
  HEADER_ICON_SIZE,
  HEADER_ICON_STROKE,
  QUOTE_SIZE,
} from './ReminderCard.styles';

// ─────────────────────────────────────────────────────────────
// Styl przewodni – karta przypomnienia na ekranie wyjaśnienia (Figma 1025:663):
//   🖼 Przypomnijmy obraz sytuacji          ← title + icon
//   ┌ „ Wracasz z udanej pierwszej randki… ┐  ← children (np. ReminderQuote)
//   ─────────── WYJAŚNIENIE ───────────
//   To naturalne, że… (tytuł)  +  treść z **wyróżnieniami**
// Dziennik myśli: obraz sytuacji; Komunikat JA: kontekst + wiadomość partnera;
// Detektor wzorców: wypowiedź z flagami, a pod WYJAŚNIENIEM punkty (`details`).
// ─────────────────────────────────────────────────────────────

export function ReminderCard({
  title,
  icon: Icon,
  explanation,
  details,
  children,
}: {
  title: string;
  icon: LucideIcon;
  explanation?: TextBlock;
  /** Własna treść pod separatorem „WYJAŚNIENIE” (po tytule i treści wyjaśnienia). */
  details?: ReactNode;
  children: ReactNode;
}) {
  const hasExplanation = !!explanation && (!!explanation.title.trim() || !!explanation.body.trim());

  return (
    <ExerciseCard style={styles.card}>
      <View style={styles.header}>
        <Icon
          size={HEADER_ICON_SIZE}
          color={colors.primaryLabel}
          strokeWidth={HEADER_ICON_STROKE}
          absoluteStrokeWidth
        />
        <Text style={styles.headerText}>{title}</Text>
      </View>

      {children}

      {(hasExplanation || !!details) && <SoftDivider label="Wyjaśnienie" />}
      {hasExplanation && explanation && (
        <View style={styles.explanation}>
          {!!explanation.title.trim() && <Text style={styles.title}>{explanation.title}</Text>}
          {!!explanation.body.trim() && (
            <RichText text={explanation.body} style={styles.body} strongStyle={styles.strong} />
          )}
        </View>
      )}
      {details}
    </ExerciseCard>
  );
}

/** Cytat w karcie przypomnienia: szara ramka, „ i kursywa. */
export function ReminderQuote({ text }: { text: string }) {
  return (
    <View style={styles.quote}>
      <View style={styles.quoteIcon}>
        <Quote size={QUOTE_SIZE} color={colors.quoteIcon} fill={colors.quoteIcon} strokeWidth={0} />
      </View>
      <RichText
        text={text}
        style={styles.quoteText}
        strongStyle={styles.quoteText}
        paragraphGap={6}
        containerStyle={styles.quoteBody}
      />
    </View>
  );
}
