import { useMemo } from 'react';
import { View, Text, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import { TEXT_COLORS, parseRich, richToPlain, type TextColor } from '../../../utils/richText';
import { styles } from './RichText.styles';

// ─────────────────────────────────────────────────────────────
// Tekst z formatowaniem z panelu (wspólne znaczniki: utils/richText.ts,
// kopia 1:1 z relme-web):
//   nowa linia (Enter)     → nowy akapit (odstęp między akapitami),
//   **fraza**              → wyróżnienie (fontFamily z `strongStyle`),
//   {zielony}fraza{/}      → kolor z palety (TEXT_COLORS).
// Łamanie linii zeruje style; nieznane {…} zostają dosłownie.
// ─────────────────────────────────────────────────────────────

type Span = { text: string; strong: boolean; color: TextColor | null };

/** Akapity → fragmenty (puste akapity pomijane). */
export function parseRichText(source: string): Span[][] {
  return source
    .split('\n')
    .map((line) =>
      parseRich(line.trim())
        .segments.filter((s) => !s.marker)
        .map((s) => ({ text: s.text, strong: s.bold, color: s.color })),
    )
    .filter((spans) => spans.some((s) => s.text.trim()));
}

/** Tekst bez znaczników (np. do accessibilityLabel). */
export function plainText(source: string): string {
  return richToPlain(source);
}

/** Tryb `lines`: cały tekst w jednym <Text>, `\n` = zwykła nowa linia. */
function RichLines({ text, style, strongStyle }: { text: string; style: StyleProp<TextStyle>; strongStyle?: StyleProp<TextStyle> }) {
  const segments = useMemo(() => parseRich(text.replace(/\s+$/, '')).segments.filter((s) => !s.marker), [text]);
  if (!segments.some((s) => s.text.trim())) return null;
  return (
    <Text style={style}>
      {segments.map((s, i) =>
        s.bold || s.color ? (
          <Text key={i} style={[s.bold && strongStyle, s.color && { color: TEXT_COLORS[s.color] }]}>
            {s.text}
          </Text>
        ) : (
          s.text
        ),
      )}
    </Text>
  );
}

export function RichText({
  text,
  style,
  strongStyle,
  paragraphGap = 12,
  containerStyle,
  lines = false,
}: {
  text: string;
  /** Styl zwykłego tekstu (czcionka, rozmiar, kolor). */
  style: StyleProp<TextStyle>;
  /** Styl wyróżnienia – zwykle sama inna grubość (fontFamily). */
  strongStyle?: StyleProp<TextStyle>;
  /** Odstęp między akapitami (Figma: 12). */
  paragraphGap?: number;
  containerStyle?: StyleProp<ViewStyle>;
  /**
   * Pola edytowane w panelu WYSIWYG (widok wiedzy, widżet): każdy Enter to
   * zwykła nowa linia (bez odstępu), pusta linia zostaje – 1:1 z podglądem panelu.
   */
  lines?: boolean;
}) {
  const paragraphs = useMemo(() => (lines ? [] : parseRichText(text)), [text, lines]);
  if (lines) return <RichLines text={text} style={style} strongStyle={strongStyle} />;
  if (paragraphs.length === 0) return null;

  return (
    <View style={[styles.container, { gap: paragraphGap }, containerStyle]}>
      {paragraphs.map((spans, i) => (
        <Text key={i} style={style}>
          {spans.map((span, j) =>
            span.strong || span.color ? (
              <Text
                key={j}
                style={[span.strong && strongStyle, span.color && { color: TEXT_COLORS[span.color] }]}
              >
                {span.text}
              </Text>
            ) : (
              span.text
            ),
          )}
        </Text>
      ))}
    </View>
  );
}
