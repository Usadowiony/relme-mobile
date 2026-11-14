import { View, Text, Pressable } from 'react-native';
import X from 'lucide-react-native/icons/x';
import { colors } from '../../../theme';
import { SegmentedProgressBar, type SegmentState } from '../../ui/SegmentedProgressBar';
import { styles, CLOSE_ICON_SIZE, CLOSE_ICON_STROKE } from './ModulePlayerHeader.styles';

// ┌──────────────────────────────────────────┐
// │      ETAP 4 • ROZMOWA               20%  │
// │  ✕   ▬▬ ▬▬ ▬▬ ▬▬ ▭▭ ▭▭ ▭▭ ▭▭            │
// └──────────────────────────────────────────┘

export function ModulePlayerHeader({
  stepNumber,
  label,
  percent,
  segments,
  onClose,
}: {
  /** Numer bieżącego etapu (od 1). */
  stepNumber: number;
  /** Krótki opis bloku, np. „Rozmowa”. */
  label: string;
  /** Postęp 0–100. */
  percent: number;
  segments: SegmentState[];
  onClose: () => void;
}) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onClose}
        hitSlop={12}
        accessibilityRole="button"
        accessibilityLabel="Wyjdź z modułu"
      >
        <View style={styles.close}>
          <X size={CLOSE_ICON_SIZE} color={colors.lightDark} strokeWidth={CLOSE_ICON_STROKE} />
        </View>
      </Pressable>

      <View style={styles.progress}>
        <View style={styles.captionRow}>
          <Text style={styles.caption} numberOfLines={1}>
            Etap {stepNumber}
            <Text style={styles.dot}> • </Text>
            {label}
          </Text>
          <Text style={styles.percent}>{percent}%</Text>
        </View>

        <SegmentedProgressBar segments={segments} />
      </View>
    </View>
  );
}
