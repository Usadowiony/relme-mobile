import { useCallback } from 'react';
import { ActivityIndicator, Pressable, ScrollView, Text, View, useWindowDimensions } from 'react-native';
import { useFocusEffect, useRouter, type Href } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRozwojStore } from '../../../../store/rozwojStore';
import type { ShelfNotebook } from '../../../../types/rozwoj.types';
import { ShelfScene } from '../../../../components/rozwoj/ShelfScene';
import { StageCard } from '../../../../components/rozwoj/StageCard';
import { MyNotebookCover } from '../../../../components/rozwoj/MyNotebookCover';
import { colors } from '../../../../theme';
import { styles } from '../../../../styles/screens/rozwoj.styles';

// ─────────────────────────────────────────────────────────────
// Rozwój (T8.1): wiśnia na stosie zeszytów, karta etapu i okładka
// „Mój zeszyt” (T8.2–T8.3). Półka odświeżana przy każdym wejściu.
// Okno nowego etapu NIE jest tutaj – pokazuje je ekran końca modułu.
// ─────────────────────────────────────────────────────────────

export default function RozwojScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const shelf = useRozwojStore((s) => s.shelf);
  const status = useRozwojStore((s) => s.shelfStatus);
  const refreshShelf = useRozwojStore((s) => s.refreshShelf);

  useFocusEffect(
    useCallback(() => {
      refreshShelf();
    }, [refreshShelf]),
  );

  const openNotebook = (nb: ShelfNotebook) => {
    router.push(`/rozwoj/${nb.id}` as Href);
  };

  if (!shelf) {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        {status === 'error' ? (
          <>
            <Text style={styles.infoText}>Nie udało się wczytać półki.</Text>
            <Pressable onPress={refreshShelf} accessibilityRole="button">
              <View style={styles.retryButton}>
                <Text style={styles.retryText}>Spróbuj ponownie</Text>
              </View>
            </Pressable>
          </>
        ) : (
          <ActivityIndicator size="large" color={colors.rozwojShelfEdge} />
        )}
      </View>
    );
  }

  const note =
    shelf.notebooks.length > 0
      ? null
      : shelf.modules_total === 0
        ? 'Gdy dostaniesz swoją ścieżkę, na półce pojawią się zeszyty.'
        : 'Zeszyty pojawią się tu wkrótce.';

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content} bounces={false}>
      <ShelfScene
        width={width}
        topInset={insets.top}
        stage={shelf.stage}
        notebooks={shelf.notebooks}
        onOpenNotebook={openNotebook}
        note={note}
      />
      <View style={styles.body}>
        <StageCard stage={shelf.stage} nextStageIn={shelf.next_stage_in} />
        <MyNotebookCover
          notes={shelf.notes_total}
          clippings={shelf.clippings_total}
          total={shelf.then_now_total}
          pending={shelf.then_now_pending}
          onPress={() => router.push('/rozwoj/moj-zeszyt' as Href)}
        />
      </View>
    </ScrollView>
  );
}
