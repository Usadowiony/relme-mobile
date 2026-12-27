import { Pressable, Text, View } from 'react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import NotebookPen from 'lucide-react-native/icons/notebook-pen';
import { colors } from '../../../theme';
import { diaryCounts } from '../../../utils/diary';
import { styles } from './MyNotebookCover.styles';

/**
 * Okładka „Mój zeszyt” (granat, grzbiet, miodowa gumka, białe okienko,
 * kartki pod spodem). Otwiera notatki, wycinki i porównania „wtedy i teraz”.
 */
export function MyNotebookCover({
  notes,
  clippings,
  total,
  pending,
  onPress,
}: {
  notes: number;
  clippings: number;
  /** Porównania „wtedy i teraz”: wszystkie / do uzupełnienia. */
  total: number;
  pending: number;
  onPress: () => void;
}) {
  const subtitle = diaryCounts(notes, clippings, total) ?? 'Notatki, wycinki i Twoje odpowiedzi.';
  const badge = pending > 0 ? `${pending} do uzupełnienia` : null;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={['Mój zeszyt', badge, subtitle].filter(Boolean).join('. ')}
    >
      {({ pressed }) => (
        <View style={[styles.root, pressed && styles.pressed]}>
          <View style={[styles.sheet, styles.sheet3]} />
          <View style={[styles.sheet, styles.sheet2]} />
          <View style={[styles.sheet, styles.sheet1]} />

          <View style={styles.cover}>
            <View style={styles.spine} />
            <View style={styles.band} />
            <View style={styles.chevron}>
              <ChevronRight size={20} color={colors.notebookHeaderSubtitle} strokeWidth={3} />
            </View>
            <View style={styles.label}>
              <View style={styles.titleRow}>
                <NotebookPen size={18} color={colors.pathYellowDark} strokeWidth={2.4} />
                <Text style={styles.title}>Mój zeszyt</Text>
                {badge ? (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{badge}</Text>
                  </View>
                ) : null}
              </View>
              <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
          </View>
        </View>
      )}
    </Pressable>
  );
}
