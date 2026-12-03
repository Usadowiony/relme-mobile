import { useState } from 'react';
import { FlatList, Pressable, Text, View, type LayoutChangeEvent } from 'react-native';
import { GestureDetector, usePinchGesture } from 'react-native-gesture-handler';
import { scheduleOnRN } from 'react-native-worklets';
import Lock from 'lucide-react-native/icons/lock';
import { colors } from '../../../theme';
import type { NotebookPage } from '../../../types/rozwoj.types';
import { styles, THUMB_WIDTH, THUMB_GAP, THUMB_BARS } from './PagesOverview.styles';

/** Rozsunięcie palców ponad tę skalę zamyka przegląd. */
const SPREAD_TO_CLOSE = 1.2;

type Props = {
  pages: NotebookPage[];
  index: number;
  color: string;
  edge: string;
  onPick: (index: number) => void;
  onClose: () => void;
};

/**
 * Przegląd stron (Z3): miniatury przewijane w bok, bieżąca w obrysie
 * w kolorze zeszytu, kropki pod spodem (pełne = odkryte). Tap w
 * miniaturę albo rozsunięcie palców → z powrotem do czytania.
 */
export function PagesOverview({ pages, index, color, edge, onPick, onClose }: Props) {
  const [width, setWidth] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width);

  const spread = usePinchGesture({
    onDeactivate: (e) => {
      'worklet';
      if (e.scale > SPREAD_TO_CLOSE) scheduleOnRN(onClose);
    },
  });

  const side = Math.max(0, (width - THUMB_WIDTH) / 2);
  const step = THUMB_WIDTH + THUMB_GAP;

  return (
    <GestureDetector gesture={spread}>
      <View style={styles.root} onLayout={onLayout}>
        <Text style={styles.hint}>Dotknij strony, żeby ją otworzyć.</Text>

        {width > 0 && (
          <FlatList
            horizontal
            data={pages}
            keyExtractor={(p) => String(p.no)}
            showsHorizontalScrollIndicator={false}
            snapToInterval={step}
            decelerationRate="fast"
            contentContainerStyle={{ paddingHorizontal: side }}
            ItemSeparatorComponent={Separator}
            initialScrollIndex={index}
            getItemLayout={(_, i) => ({ length: step, offset: step * i, index: i })}
            style={styles.list}
            renderItem={({ item, index: i }) => (
              <Thumb page={item} current={i === index} color={color} edge={edge} onPress={() => onPick(i)} />
            )}
          />
        )}

        <View style={styles.dots}>
          {pages.map((p, i) => (
            <View
              key={p.no}
              style={[
                styles.dot,
                p.unlocked ? { backgroundColor: color, opacity: 0.45 } : styles.dotLocked,
                i === index && [styles.dotCurrent, { backgroundColor: color, opacity: 1 }],
              ]}
            />
          ))}
        </View>

        <Text style={styles.footer}>Przesuwaj w bok, żeby szybko przeskoczyć. Rozsuń palce, żeby wrócić.</Text>
      </View>
    </GestureDetector>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

function Thumb({
  page,
  current,
  color,
  edge,
  onPress,
}: {
  page: NotebookPage;
  current: boolean;
  color: string;
  edge: string;
  onPress: () => void;
}) {
  const caption = page.unlocked ? `${page.no} · ${page.title.split(/\s+/)[0] ?? ''}` : `${page.no} · zakryta`;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={page.unlocked ? `Strona ${page.no}: ${page.title}` : `Strona ${page.no}, zakryta`}
      style={styles.thumbWrap}
    >
      <View
        style={[
          styles.thumb,
          !page.unlocked && styles.thumbLocked,
          current && { borderColor: color, borderWidth: 3, boxShadow: `0px 5px 0px 0px ${edge}` },
        ]}
      >
        <View style={styles.thumbMargin} />
        {page.unlocked ? (
          <View style={styles.thumbContent}>
            <Text style={[styles.thumbLabel, { color: edge }]}>Strona {page.no}</Text>
            <Text style={styles.thumbTitle} numberOfLines={3}>
              {page.title}
            </Text>
            {THUMB_BARS.map((w, i) => (
              <View key={i} style={[styles.thumbBar, { width: w }]} />
            ))}
          </View>
        ) : (
          <View style={styles.thumbLockedContent}>
            <Lock size={22} color={colors.pageLockedIcon} strokeWidth={2.2} />
          </View>
        )}
      </View>
      <Text style={[styles.caption, current && { color: edge }]} numberOfLines={1}>
        {caption}
      </Text>
    </Pressable>
  );
}
