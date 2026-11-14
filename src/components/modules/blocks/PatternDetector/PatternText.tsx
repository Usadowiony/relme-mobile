import { Fragment, useCallback, useMemo, useState } from 'react';
import { View, Text, Pressable, type LayoutChangeEvent } from 'react-native';
import type { PatternFlagKind } from '../../../../types/modules.types';
import type { PatternMarks, PatternPiece } from './patternFlow';
import { styles, markStyles, ROW_GAP, type MarkTone } from './PatternText.styles';

// ─────────────────────────────────────────────────────────────
// Wypowiedź podzielona na fragmenty (Figma: zaokrąglone prostokąty pod
// każdą linią fragmentu):
//   [Mój były partner był wariatem i niczego nie rozumiał,] [ale przy…]
// Fragment = ciąg słów ze wspólnym tłem; brzegi zaokrąglone na początku
// i końcu fragmentu oraz tam, gdzie fragment łamie się na nową linię.
//
// Tryby:
//   answering – tap w dowolne słowo przełącza cały fragment
//               (brak → red → green → brak), kolory pełne;
//   checked   – po sprawdzeniu: oznaczenia zostają, ale stonowane
//               (decyzja autora 14.11.2026), tapnięcia wyłączone;
//   solved    – po dobrym wyniku: flagi w pełnych kolorach, neutralny
//               tekst bez tła, tapnięcia wyłączone;
//   reveal    – wyjaśnienie: jak solved, ciaśniejsze linie (Figma 32 pt).
// ─────────────────────────────────────────────────────────────

export type PatternTextMode = 'answering' | 'checked' | 'solved' | 'reveal';

type Word = { text: string; index: number };

/** Łatwiejsze trafienie palcem w niskie (24 pt) kafelki – połowa odstępu między liniami. */
const HIT_SLOP = { top: 6, bottom: 6 };

const KIND_LABEL: Record<PatternFlagKind, string> = {
  red: 'oznaczono jako red flag',
  green: 'oznaczono jako green flag',
};

/** Słowa fragmentu; spacja po słowie należy do słowa (ciągłe tło fragmentu). */
function splitWords(text: string): Word[] {
  const parts = text.match(/\S+\s*/g) ?? [];
  return parts.map((part, index) => ({
    text: index === parts.length - 1 ? part.trimEnd() : part.replace(/\s+$/, ' '),
    index,
  }));
}

function toneOf(kind: PatternFlagKind | undefined, mode: PatternTextMode): MarkTone {
  if (!kind) return mode === 'reveal' || mode === 'solved' ? 'plain' : 'neutral';
  if (mode === 'checked') return kind === 'red' ? 'redMuted' : 'greenMuted';
  return kind;
}

export function PatternText({
  pieces,
  marks,
  mode,
  onToggle,
}: {
  pieces: PatternPiece[];
  marks: PatternMarks;
  mode: PatternTextMode;
  onToggle?: (key: string) => void;
}) {
  const interactive = mode === 'answering' && !!onToggle;
  const [pressedKey, setPressedKey] = useState<string | null>(null);

  // Pozycja Y każdego słowa – do wykrycia złamania fragmentu na nową linię.
  const [rows, setRows] = useState<Record<string, number>>({});
  const onWordLayout = useCallback((id: string, e: LayoutChangeEvent) => {
    const y = Math.round(e.nativeEvent.layout.y);
    setRows((prev) => (prev[id] === y ? prev : { ...prev, [id]: y }));
  }, []);

  const words = useMemo(
    () => pieces.map((p) => ('fragment' in p ? splitWords(p.fragment.text) : [])),
    [pieces],
  );

  return (
    <View style={[styles.text, { rowGap: mode === 'reveal' ? ROW_GAP.reveal : ROW_GAP.exercise }]}>
      {pieces.map((piece, pi) => {
        if (!('fragment' in piece)) return null; // odstęp = przerwa między fragmentami
        const { fragment } = piece;
        const kind = marks[fragment.key];
        const tone = toneOf(kind, mode);
        const list = words[pi];
        const pressed = pressedKey === fragment.key;
        const label = kind ? `${fragment.text}, ${KIND_LABEL[kind]}` : fragment.text;

        return (
          <Fragment key={fragment.key}>
            {list.map((word) => {
              const id = `${fragment.key}:${word.index}`;
              const y = rows[id];
              const prevY = rows[`${fragment.key}:${word.index - 1}`];
              const nextY = rows[`${fragment.key}:${word.index + 1}`];
              const lineStart = word.index === 0 || (y !== undefined && prevY !== y);
              const lineEnd = word.index === list.length - 1 || (y !== undefined && nextY !== y);
              const first = word.index === 0;
              const last = word.index === list.length - 1;

              const chip = (
                <View
                  style={[
                    styles.chip,
                    markStyles[tone],
                    pressed && styles.chipPressed,
                    // Wcięcia tylko na stałych brzegach fragmentu; na złamaniu linii
                    // zmienia się samo zaokrąglenie (nie wpływa na zawijanie słów).
                    first && styles.padStart,
                    last && styles.padEnd,
                    lineStart && styles.roundStart,
                    lineEnd && styles.roundEnd,
                  ]}
                >
                  <Text style={styles.word}>{word.text}</Text>
                </View>
              );

              if (!interactive) {
                return (
                  <View key={id} onLayout={(e) => onWordLayout(id, e)}>
                    {chip}
                  </View>
                );
              }

              // Czytnik ekranu widzi fragment jako jeden przycisk (na pierwszym słowie).
              return (
                <Pressable
                  key={id}
                  onLayout={(e) => onWordLayout(id, e)}
                  onPress={() => onToggle?.(fragment.key)}
                  onPressIn={() => setPressedKey(fragment.key)}
                  onPressOut={() => setPressedKey(null)}
                  accessible={first}
                  accessibilityRole="button"
                  accessibilityLabel={first ? label : undefined}
                  accessibilityHint={first ? 'Dotknij, aby zmienić oznaczenie' : undefined}
                  importantForAccessibility={first ? 'yes' : 'no-hide-descendants'}
                  hitSlop={HIT_SLOP}
                >
                  {chip}
                </Pressable>
              );
            })}
          </Fragment>
        );
      })}
    </View>
  );
}
