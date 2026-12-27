import { useState } from 'react';
import { Text, View } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import Lock from 'lucide-react-native/icons/lock';
import { colors } from '../../../theme';
import { SENTENCES_MAX } from '../../../types/diary.types';
import type { NotebookPage } from '../../../types/rozwoj.types';
import { PaperBackground } from '../PaperBackground';
import { SentenceText } from '../SentenceText';
import { styles } from './PageSheet.styles';

/**
 * Jedna kartka w czytniku: papier w kratkę z marginesem, „STRONA n”,
 * tytuł z zakreślaczem, „z modułu …” i treść. Długa strona przewija się
 * w pionie. Zaznaczenie zdań (przytrzymaj, przesuń) woła `onPickFragment`.
 * Zakryta strona pokazuje tylko kłódkę.
 */
export function PageSheet({
  page,
  edge,
  saved,
  picked,
  onPickFragment,
}: {
  page: NotebookPage;
  edge: string;
  /** Fragmenty tej strony, które są już wycinkami. */
  saved: ReadonlySet<string>;
  /** Fragment, dla którego otwarty jest arkusz. */
  picked: string | null;
  onPickFragment: (fragment: string) => void;
}) {
  const [selecting, setSelecting] = useState(false);

  return (
    <View style={styles.sheet}>
      <PaperBackground margin />
      {page.unlocked ? (
        <ScrollView contentContainerStyle={styles.content} scrollEnabled={!selecting}>
          <Text style={[styles.pageLabel, { color: edge }]}>Strona {page.no}</Text>
          <Text style={styles.title}>
            <Text style={styles.titleMarker}>{page.title}</Text>
          </Text>
          {page.module_title ? (
            <View style={styles.sourceChip}>
              <Text style={styles.sourceText} numberOfLines={2}>
                z modułu: {page.module_title}
              </Text>
            </View>
          ) : null}
          <SentenceText
            text={page.body}
            style={styles.body}
            strongStyle={styles.bodyStrong}
            paragraphGap={14}
            saved={saved}
            picked={picked}
            onPick={onPickFragment}
            onSelecting={setSelecting}
          />
          <Text style={styles.hint}>
            Przytrzymaj zdanie, żeby zapisać je w Moim zeszycie. Przesuń palec dalej, a zaznaczysz do {SENTENCES_MAX} zdań.
          </Text>
        </ScrollView>
      ) : (
        <View style={styles.locked}>
          <View style={styles.lockCircle}>
            <Lock size={28} color={colors.pageLockedIcon} strokeWidth={2.2} />
          </View>
          <Text style={styles.lockedTitle}>Strona {page.no} jest jeszcze zakryta</Text>
          <Text style={styles.lockedText}>Odkryjesz ją, przechodząc kolejne moduły na ścieżce.</Text>
        </View>
      )}
    </View>
  );
}
