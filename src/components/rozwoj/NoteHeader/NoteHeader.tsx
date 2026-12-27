import type { ReactNode } from 'react';
import { Pressable, Text, View } from 'react-native';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../../theme';
import { styles, CHEVRON_SIZE, CHEVRON_STROKE } from './NoteHeader.styles';

/** Biały pasek notatki: powrót do Mojego zeszytu i przycisk po prawej. */
export function NoteHeader({ onBack, children }: { onBack: () => void; children?: ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.root, { paddingTop: insets.top + 10 }]}>
      <Pressable onPress={onBack} hitSlop={10} accessibilityRole="button" accessibilityLabel="Wróć do Mojego zeszytu">
        {({ pressed }) => (
          <View style={[styles.back, pressed && styles.pressed]}>
            <ChevronLeft size={CHEVRON_SIZE} color={colors.tabInactive} strokeWidth={CHEVRON_STROKE} />
            <Text style={styles.backText}>Mój zeszyt</Text>
          </View>
        )}
      </Pressable>
      {children}
    </View>
  );
}
