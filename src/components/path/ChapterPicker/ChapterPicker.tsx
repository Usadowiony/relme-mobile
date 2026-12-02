import { Pressable, ScrollView, Text, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import Check from 'lucide-react-native/icons/check';
import Lock from 'lucide-react-native/icons/lock';
import { colors } from '../../../theme';
import type { BoardChapter } from '../../../utils/pathBoard';
import { styles, FADE_MS, STATUS_ICON } from './ChapterPicker.styles';

/**
 * Lista rozdziałów ścieżki rozwijana spod górnego paska. Wybór przewija
 * planszę do rozdziału. Rozdział bieżący wyróżniony.
 */
export function ChapterPicker({
  visible,
  top,
  chapters,
  currentIndex,
  onSelect,
  onClose,
}: {
  visible: boolean;
  /** Dolna krawędź górnego paska (lista zaczyna się pod nim). */
  top: number;
  chapters: BoardChapter[];
  currentIndex: number;
  onSelect: (index: number) => void;
  onClose: () => void;
}) {
  if (!visible) return null;

  return (
    <View style={[styles.overlay, { top }]}>
      <Animated.View entering={FadeIn.duration(FADE_MS)} exiting={FadeOut.duration(FADE_MS)} style={styles.backdrop}>
        <Pressable style={styles.fill} onPress={onClose} accessibilityLabel="Zamknij listę rozdziałów" />
      </Animated.View>

      <Animated.View entering={FadeIn.duration(FADE_MS)} exiting={FadeOut.duration(FADE_MS)} style={styles.panel}>
        <ScrollView bounces={false} contentContainerStyle={styles.list}>
          {chapters.map((chapter) => {
            const current = chapter.index === currentIndex;
            const locked = chapter.state === 'locked';
            const done = chapter.state === 'completed';
            return (
              <Pressable key={chapter.id} onPress={() => onSelect(chapter.index)} accessibilityRole="button">
                <View style={[styles.row, current && styles.rowCurrent]}>
                  <View style={[styles.status, done && styles.statusDone, current && !done && styles.statusCurrent, locked && styles.statusLocked]}>
                    {done && <Check size={STATUS_ICON} color={colors.white} strokeWidth={3} />}
                    {locked && <Lock size={STATUS_ICON} color={colors.pathLockedIcon} strokeWidth={2.5} />}
                    {!done && !locked && <Text style={styles.statusNumber}>{chapter.index + 1}</Text>}
                  </View>
                  <View style={styles.texts}>
                    <Text style={[styles.label, locked && styles.labelLocked]}>Rozdział {chapter.index + 1}</Text>
                    <Text style={[styles.title, locked && styles.titleLocked]} numberOfLines={1}>
                      {chapter.title || 'Bez nazwy'}
                    </Text>
                  </View>
                  <Text style={[styles.count, locked && styles.labelLocked]}>
                    {chapter.completedCount}/{chapter.nodes.length}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      </Animated.View>
    </View>
  );
}
