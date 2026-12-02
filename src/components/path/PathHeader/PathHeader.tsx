import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ChevronDown from 'lucide-react-native/icons/chevron-down';
import { colors } from '../../../theme';
import { MarkerTitle } from '../../ui/MarkerTitle';
import { ChapterProgress, type ProgressSegment } from './ChapterProgress';
import { styles, CHEVRON_SIZE, CHEVRON_STROKE } from './PathHeader.styles';

/**
 * Górny pasek ekranu ścieżki: nazwa widocznego rozdziału (zakreślacz),
 * przycisk „Rozdział n ⌄” (lista rozdziałów), pasek postępu rozdziału
 * (segment = moduł) i licznik ukończonych.
 */
export function PathHeader({
  title,
  chapterNumber,
  segments,
  completed,
  total,
  onOpenChapters,
}: {
  title: string;
  chapterNumber: number;
  segments: ProgressSegment[];
  completed: number;
  total: number;
  onOpenChapters: () => void;
}) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { paddingTop: insets.top + 8 }]}>
      <View style={styles.titleRow}>
        <MarkerTitle>{title}</MarkerTitle>
      </View>

      <View style={styles.controlsRow}>
        <Pressable
          onPress={onOpenChapters}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel={`Rozdział ${chapterNumber}. Pokaż listę rozdziałów`}
        >
          <View style={styles.chapterButton}>
            <Text style={styles.chapterButtonText}>Rozdział {chapterNumber}</Text>
            <ChevronDown size={CHEVRON_SIZE} color={colors.pathBlueDark} strokeWidth={CHEVRON_STROKE} />
          </View>
        </Pressable>

        <ChapterProgress segments={segments} />

        <Text style={styles.counter}>
          {completed} / {total}
        </Text>
      </View>
    </View>
  );
}
