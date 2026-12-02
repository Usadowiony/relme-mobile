import { View } from 'react-native';
import { styles, MIN_PARTIAL } from './ChapterProgress.styles';

/** Segment = jeden moduł rozdziału. `partial` = rozpoczęty (żółte wypełnienie wg zaliczonych widoków). */
export type ProgressSegment = { kind: 'done' | 'partial' | 'empty'; fraction: number };

export function ChapterProgress({ segments }: { segments: ProgressSegment[] }) {
  return (
    <View style={styles.row}>
      {segments.map((s, i) => (
        <View key={i} style={[styles.segment, s.kind === 'done' && styles.done]}>
          {s.kind === 'partial' && (
            <View style={[styles.partial, { width: `${Math.max(MIN_PARTIAL, s.fraction) * 100}%` }]} />
          )}
        </View>
      ))}
    </View>
  );
}
