import { Pressable, Text, View } from 'react-native';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import Lock from 'lucide-react-native/icons/lock';
import { colors } from '../../../theme';
import type { NotebookPage } from '../../../types/rozwoj.types';
import { withAlpha } from '../../../utils/color';
import { tapHaptic } from '../../../utils/haptics';
import { styles, LOCKED_BAR_WIDTHS } from './PageRow.styles';

type Props = {
  page: NotebookPage;
  color: string;
  edge: string;
  onOpen: () => void;
};

/**
 * Wiersz spisu treści. Odkryta: biała karta z obrysem w kolorze zeszytu,
 * numer, tytuł, „z modułu …” (i „nowa”, dopóki nieprzeczytana).
 * Zakryta: przerywany obrys, szare paski zamiast tytułu, kłódka – nic
 * nie otwiera, tylko lekko wibruje.
 */
export function PageRow({ page, color, edge, onOpen }: Props) {
  if (!page.unlocked) {
    const widths = LOCKED_BAR_WIDTHS[page.no % LOCKED_BAR_WIDTHS.length];
    return (
      <Pressable onPress={tapHaptic} accessibilityLabel={`Strona ${page.no}, zakryta`}>
        <View style={styles.locked}>
          <View style={styles.lockedNumber}>
            <Text style={styles.lockedNumberText}>{page.no}</Text>
          </View>
          <View style={styles.bars}>
            <View style={[styles.bar, { width: widths[0] }]} />
            <View style={[styles.barSmall, { width: widths[1] }]} />
          </View>
          <Lock size={18} color={colors.pageLockedIcon} strokeWidth={2.2} />
        </View>
      </Pressable>
    );
  }

  const soft = withAlpha(color, 0.28);
  return (
    <Pressable
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={`Strona ${page.no}: ${page.title}${page.is_new ? ', nowa' : ''}`}
    >
      {({ pressed }) => (
        <View
          style={[
            styles.card,
            { borderColor: soft, boxShadow: `0px 4px 0px 0px ${soft}` },
            pressed && styles.pressed,
          ]}
        >
          <View style={[styles.number, { backgroundColor: color, boxShadow: `0px 2px 0px 0px ${edge}` }]}>
            <Text style={styles.numberText}>{page.no}</Text>
          </View>
          <View style={styles.texts}>
            <View style={styles.titleRow}>
              <Text style={styles.title} numberOfLines={2}>
                {page.title}
              </Text>
              {page.is_new && (
                <View style={styles.newBadge}>
                  <Text style={styles.newText}>nowa</Text>
                </View>
              )}
            </View>
            {page.module_title ? (
              <Text style={styles.source} numberOfLines={1}>
                z modułu: {page.module_title}
              </Text>
            ) : null}
          </View>
          <ChevronRight size={20} color={color} strokeWidth={3} />
        </View>
      )}
    </Pressable>
  );
}
