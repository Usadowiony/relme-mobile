import { Text, View } from 'react-native';
import Lock from 'lucide-react-native/icons/lock';
import { colors } from '../../../theme';
import type { BoardChapter } from '../../../utils/pathBoard';
import { styles, LOCK_SIZE } from './ChapterHeader.styles';

/** „── ROZDZIAŁ 2 ──” + nazwa; zablokowany rozdział: szary z kłódką. */
export function ChapterHeader({ chapter, top }: { chapter: BoardChapter; top: number }) {
  const locked = chapter.state === 'locked';

  return (
    <View style={[styles.root, { top }]} pointerEvents="none">
      <View style={[styles.line, locked && styles.lineLocked]} />
      <View style={styles.center}>
        <View style={styles.labelRow}>
          {locked && <Lock size={LOCK_SIZE} color={colors.pathLockedLabel} strokeWidth={2.5} />}
          <Text style={[styles.label, locked && styles.labelLocked]}>Rozdział {chapter.index + 1}</Text>
        </View>
        {!!chapter.title && (
          <Text style={[styles.title, locked && styles.titleLocked]} numberOfLines={1}>
            {chapter.title}
          </Text>
        )}
      </View>
      <View style={[styles.line, locked && styles.lineLocked]} />
    </View>
  );
}
