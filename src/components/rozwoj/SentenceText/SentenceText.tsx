import { useMemo, useRef, useState } from 'react';
import { Text, View, type StyleProp, type TextStyle } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import { tapHaptic } from '../../../utils/haptics';
import { TEXT_COLORS, type TextColor } from '../../../utils/richText';
import { sentenceRanges } from '../../../utils/sentences';
import {
  fragmentOf,
  savedFragments,
  selectRange,
  type PageSentence,
  type SentenceRange,
} from '../../../utils/sentenceSelection';
import { charIndexAt, type TextLine } from '../../../utils/textHit';
import { parseRichText } from '../../ui/RichText';
import { styles } from './SentenceText.styles';

type Span = { text: string; strong: boolean; color: TextColor | null };
/** Kawałek akapitu: zdanie (numer na stronie) albo odstęp po zdaniu `after`. */
type Piece = { sentence: number | null; after: number | null; spans: Span[] };
/** Gdzie na ekranie leży akapit i jego linie (do trafienia palcem w zdanie). */
type ParagraphBox = { top: number; bottom: number; lines: TextLine[] };
type Selection = SentenceRange & { anchor: number };

/** Po tylu ms trzymania w miejscu zdanie jest zaznaczone. */
const HOLD_MS = 450;

/** Fragment [from, to) akapitu z zachowaniem wyróżnień i kolorów. */
function sliceSpans(spans: Span[], from: number, to: number): Span[] {
  const out: Span[] = [];
  let pos = 0;
  for (const span of spans) {
    const text = span.text.slice(Math.max(0, from - pos), Math.max(0, to - pos));
    if (text) out.push({ ...span, text });
    pos += span.text.length;
  }
  return out;
}

/** Strona → akapity z kawałkami oraz lista wszystkich zdań po kolei. */
function splitPage(body: string): { paragraphs: Piece[][]; sentences: PageSentence[] } {
  const sentences: PageSentence[] = [];
  const paragraphs = parseRichText(body).map((spans, paragraph) => {
    const text = spans.map((s) => s.text).join('');
    const pieces: Piece[] = [];
    let pos = 0;
    let after: number | null = null;
    for (const { from, to } of sentenceRanges(text)) {
      if (from > pos) pieces.push({ sentence: null, after, spans: sliceSpans(spans, pos, from) });
      after = sentences.length;
      sentences.push({ text: text.slice(from, to), paragraph });
      pieces.push({ sentence: after, after: null, spans: sliceSpans(spans, from, to) });
      pos = to;
    }
    return pieces;
  });
  return { paragraphs, sentences };
}

/**
 * Treść strony zeszytu podzielona na zdania. Przytrzymanie zaznacza zdanie,
 * przesunięcie palca dalej – kolejne (do 4), puszczenie woła `onPick`.
 * Przytrzymanie zapisanego zdania od razu woła `onPick` z całym wycinkiem.
 * Gest z gesture-handlera, żeby uzgadniał się z kartkowaniem i przewijaniem.
 */
export function SentenceText({
  text,
  style,
  strongStyle,
  paragraphGap,
  saved,
  picked,
  onPick,
  onSelecting,
}: {
  text: string;
  style: StyleProp<TextStyle>;
  strongStyle: StyleProp<TextStyle>;
  paragraphGap: number;
  /** Fragmenty, które są już wycinkami. */
  saved: ReadonlySet<string>;
  /** Fragment, dla którego otwarty jest arkusz. */
  picked: string | null;
  onPick: (fragment: string) => void;
  /** Trwa zaznaczanie (strona nie może się wtedy przewijać). */
  onSelecting: (selecting: boolean) => void;
}) {
  const { paragraphs, sentences } = useMemo(() => splitPage(text), [text]);
  const taken = useMemo(() => savedFragments(sentences, saved), [sentences, saved]);
  const pickedOf = useMemo(
    () => savedFragments(sentences, new Set(picked === null ? [] : [picked])),
    [sentences, picked],
  );
  const [selection, setSelection] = useState<Selection | null>(null);
  const current = useRef<Selection | null>(null);
  const boxes = useRef(new Map<number, ParagraphBox>());

  const boxOf = (i: number): ParagraphBox => {
    const box = boxes.current.get(i) ?? { top: 0, bottom: 0, lines: [] };
    boxes.current.set(i, box);
    return box;
  };

  const select = (next: Selection | null) => {
    current.current = next;
    setSelection(next);
  };

  /** Zdanie pod palcem (punkt względem całej treści; poza tekstem – najbliższe). */
  const sentenceAt = (x: number, y: number): number | null => {
    let nearest = -1;
    let best = Infinity;
    for (const [i, box] of boxes.current) {
      const distance = y < box.top ? box.top - y : Math.max(0, y - box.bottom);
      if (distance < best && i < paragraphs.length) {
        best = distance;
        nearest = i;
      }
    }
    if (nearest < 0) return null;
    const pieces = paragraphs[nearest];
    const box = boxOf(nearest);
    const full = pieces.map((p) => p.spans.map((s) => s.text).join('')).join('');
    let left = charIndexAt(full, box.lines, x, y - box.top);
    let last: number | null = null;
    for (const { sentence, spans } of pieces) {
      left -= spans.reduce((n, s) => n + s.text.length, 0);
      last = sentence ?? last;
      // Odstęp między zdaniami należy do zdania przed nim.
      if (left < 0 && last !== null) return last;
    }
    return last;
  };

  const hold = usePanGesture({
    runOnJS: true,
    activateAfterLongPress: HOLD_MS,
    maxPointers: 1,
    onActivate: (e) => {
      const anchor = sentenceAt(e.x, e.y);
      if (anchor === null) return;
      const fragment = taken[anchor];
      if (fragment !== null) {
        onPick(fragment);
        return;
      }
      tapHaptic();
      onSelecting(true);
      select({ anchor, from: anchor, to: anchor });
    },
    onUpdate: (e) => {
      const now = current.current;
      if (!now) return;
      const finger = sentenceAt(e.x, e.y);
      if (finger === null) return;
      const next = selectRange(sentences, taken, now.anchor, finger);
      if (next.from === now.from && next.to === now.to) return;
      tapHaptic();
      select({ anchor: now.anchor, ...next });
    },
    onFinalize: (e) => {
      const now = current.current;
      if (!now) return;
      select(null);
      onSelecting(false);
      if (!e.canceled) onPick(fragmentOf(sentences, now));
    },
  });

  const isSelected = (i: number) => selection !== null && i >= selection.from && i <= selection.to;
  const highlight = (i: number) =>
    isSelected(i) || pickedOf[i] !== null ? styles.picked : taken[i] !== null ? styles.saved : undefined;
  /** Odstęp po zdaniu `i` – zaznaczony tylko w środku fragmentu. */
  const gapHighlight = (i: number | null) => {
    if (i === null || i + 1 >= sentences.length) return undefined;
    if (isSelected(i) && isSelected(i + 1)) return styles.picked;
    if (pickedOf[i] !== null && pickedOf[i] === pickedOf[i + 1]) return styles.picked;
    return taken[i] !== null && taken[i] === taken[i + 1] ? styles.saved : undefined;
  };

  return (
    <GestureDetector gesture={hold}>
      <View style={{ gap: paragraphGap }} collapsable={false}>
        {paragraphs.map((pieces, i) => (
          <Text
            key={i}
            style={style}
            onLayout={(e) => {
              const { y, height } = e.nativeEvent.layout;
              Object.assign(boxOf(i), { top: y, bottom: y + height });
            }}
            onTextLayout={(e) => {
              boxOf(i).lines = e.nativeEvent.lines;
            }}
          >
            {pieces.map(({ sentence, after, spans }, j) => (
              <Text key={j} style={sentence === null ? gapHighlight(after) : highlight(sentence)}>
                {spans.map((span, k) =>
                  span.strong || span.color ? (
                    <Text
                      key={k}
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
          </Text>
        ))}
      </View>
    </GestureDetector>
  );
}
