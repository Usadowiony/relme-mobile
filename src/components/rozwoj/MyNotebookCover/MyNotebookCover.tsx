import { Text, View } from 'react-native';
import NotebookPen from 'lucide-react-native/icons/notebook-pen';
import { colors } from '../../../theme';
import { styles } from './MyNotebookCover.styles';

/**
 * Okładka „Mój zeszyt” (granat, grzbiet, miodowa gumka, białe okienko,
 * kartki pod spodem). Na razie tylko zapowiedź: Mój zeszyt powstanie
 * w etapie 3 Rozwoju, dlatego okładka nie jest przyciskiem.
 */
export function MyNotebookCover() {
  return (
    <View style={styles.root} accessible accessibilityLabel="Mój zeszyt. Już wkrótce.">
      <View style={[styles.sheet, styles.sheet3]} />
      <View style={[styles.sheet, styles.sheet2]} />
      <View style={[styles.sheet, styles.sheet1]} />

      <View style={styles.cover}>
        <View style={styles.spine} />
        <View style={styles.band} />
        <View style={styles.label}>
          <View style={styles.titleRow}>
            <NotebookPen size={18} color={colors.pathYellowDark} strokeWidth={2.4} />
            <Text style={styles.title}>Mój zeszyt</Text>
            <View style={styles.soon}>
              <Text style={styles.soonText}>wkrótce</Text>
            </View>
          </View>
          <Text style={styles.subtitle}>Notatki, wycinki i Twoje odpowiedzi.</Text>
        </View>
      </View>
    </View>
  );
}
