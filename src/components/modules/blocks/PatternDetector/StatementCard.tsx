import { View, Text, type StyleProp, type ViewStyle } from 'react-native';
import FlagTriangleRight from 'lucide-react-native/icons/flag-triangle-right';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { colors } from '../../../../theme';
import { ExerciseCard } from '../../shared/ExerciseCard';
import { PatternText, type PatternTextMode } from './PatternText';
import {
  FLAG_KINDS,
  markedCounts,
  taskText,
  type KindCounts,
  type PatternMarks,
  type PatternPiece,
} from './patternFlow';
import { styles, ICON_SIZE, ICON_STROKE, LEGEND_ICON_SIZE } from './StatementCard.styles';

// ─────────────────────────────────────────────────────────────
// Wypowiedź do analizy (Figma 1065:967):
// ┌──────────────────────────────────────────────┐
// │              ⚐ 1/3  ◉ ○ ○                     │  ← oznaczone / wszystkie,
// │   Znajdź 2 sygnały ostrzegawcze i 1 pozytywny │    kółko na każdą flagę
// │  Dotknij fragmentu: [Red] › [Green] › [Brak]  │  ← podpowiedź (autor 14.11)
// │                                               │
// │ [Mój były partner…] [ale przy Tobie…]         │  ← PatternText
// └──────────────────────────────────────────────┘
// Kółka: najpierw red, potem green; wypełniają się w miarę oznaczania
// (ile oznaczono danym rodzajem, nie czy trafnie).
// ─────────────────────────────────────────────────────────────

export function StatementCard({
  pieces,
  marks,
  required,
  mode,
  onToggle,
}: {
  pieces: PatternPiece[];
  marks: PatternMarks;
  required: KindCounts;
  mode: PatternTextMode;
  onToggle: (key: string) => void;
}) {
  const marked = markedCounts(marks);
  const total = required.red + required.green;
  const done = Math.min(marked.red, required.red) + Math.min(marked.green, required.green);
  const flagColor = required.red > 0 ? colors.patternRed : colors.patternGreen;

  return (
    <ExerciseCard style={styles.card}>
      <View style={styles.head}>
        <View
          style={styles.counter}
          accessible
          accessibilityLabel={`Oznaczono ${done} z ${total} sygnałów`}
        >
          <FlagTriangleRight size={ICON_SIZE} color={flagColor} strokeWidth={ICON_STROKE} absoluteStrokeWidth />
          <Text style={styles.counterText}>{`${done}/${total}`}</Text>
          <View style={styles.dots}>
            {FLAG_KINDS.flatMap((kind) =>
              Array.from({ length: required[kind] }, (_, i) => (
                <View
                  key={`${kind}${i}`}
                  style={[styles.dot, i < marked[kind] && styles[`${kind}DotFilled`]]}
                />
              )),
            )}
          </View>
        </View>
        <Text style={styles.task}>{taskText(required)}</Text>

        {mode === 'answering' && (
          <View
            style={styles.legend}
            accessible
            accessibilityLabel="Dotknij fragmentu: raz – red flag, drugi raz – green flag, trzeci raz – bez oznaczenia"
          >
            <Text style={styles.legendText}>Dotknij fragmentu:</Text>
            <LegendChip label="Red flag" style={styles.legendRed} />
            <ChevronRight size={LEGEND_ICON_SIZE} color={colors.muted} strokeWidth={2} />
            <LegendChip label="Green flag" style={styles.legendGreen} />
            <ChevronRight size={LEGEND_ICON_SIZE} color={colors.muted} strokeWidth={2} />
            <LegendChip label="Brak" style={styles.legendNone} />
          </View>
        )}
      </View>

      <PatternText pieces={pieces} marks={marks} mode={mode} onToggle={onToggle} />
    </ExerciseCard>
  );
}

function LegendChip({ label, style }: { label: string; style: StyleProp<ViewStyle> }) {
  return (
    <View style={[styles.legendChip, style]}>
      <Text style={styles.legendChipText}>{label}</Text>
    </View>
  );
}
