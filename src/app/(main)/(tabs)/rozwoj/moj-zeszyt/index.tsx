import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, Text, View } from 'react-native';
import { useFocusEffect, useRouter, type Href } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import { useRozwojStore } from '../../../../../store/rozwojStore';
import { FlatButton } from '../../../../../components/rozwoj/FlatButton';
import { HeaderCircleButton, HeaderTitle, NotebookHeader } from '../../../../../components/rozwoj/NotebookHeader';
import { PaperBackground } from '../../../../../components/rozwoj/PaperBackground';
import { ThenNowCard } from '../../../../../components/rozwoj/ThenNowCard';
import type { ThenNow } from '../../../../../types/openQuestions.types';
import { colors } from '../../../../../theme';
import { styles } from '../../../../../styles/screens/myNotebook.styles';

// ─────────────────────────────────────────────────────────────
// „Mój zeszyt” (T8.2): porównania „wtedy i teraz” – na górze te do
// uzupełnienia, niżej gotowe. Notatki i wycinki dojdą w etapie 3.
// ─────────────────────────────────────────────────────────────

export default function MyNotebookScreen() {
  const router = useRouter();
  const items = useRozwojStore((s) => s.thenNow);
  const loadThenNow = useRozwojStore((s) => s.loadThenNow);
  const [error, setError] = useState(false);

  const load = useCallback(() => {
    loadThenNow()
      .then(() => setError(false))
      .catch((e) => {
        console.warn('[Mój zeszyt] Błąd pobierania porównań', e);
        setError(true);
      });
  }, [loadThenNow]);

  useFocusEffect(load);

  const pending = items?.filter((t) => t.change_text === null) ?? [];
  const done = items?.filter((t) => t.change_text !== null) ?? [];
  const open = (item: ThenNow) => router.push(`/rozwoj/moj-zeszyt/${item.question_id}` as Href);

  const section = (title: string, list: ThenNow[]) =>
    list.length > 0 && (
      <>
        <Text style={styles.sectionLabel}>
          {title} · {list.length}
        </Text>
        <View style={styles.list}>
          {list.map((item) => (
            <ThenNowCard key={item.question_id} item={item} onOpen={() => open(item)} />
          ))}
        </View>
      </>
    );

  return (
    <View style={styles.root}>
      <NotebookHeader
        color={colors.myNotebookCover}
        edge={colors.myNotebookSpine}
        band={colors.myNotebookBand}
        spine
      >
        <HeaderCircleButton onPress={() => router.back()} label="Wróć do Rozwoju">
          <ChevronLeft size={22} color={colors.white} strokeWidth={3} />
        </HeaderCircleButton>
        <HeaderTitle title="Mój zeszyt" subtitle={items?.length ? `${items.length} × wtedy i teraz` : null} />
      </NotebookHeader>

      <View style={styles.body}>
        <PaperBackground />

        {!items ? (
          <View style={styles.centered}>
            {error ? (
              <>
                <Text style={styles.infoText}>Nie udało się otworzyć zeszytu.</Text>
                <FlatButton label="Spróbuj ponownie" tone="white" onPress={load} />
              </>
            ) : (
              <ActivityIndicator size="large" color={colors.myNotebookCover} />
            )}
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.content}>
            {items.length === 0 && (
              <View style={styles.empty}>
                <Text style={styles.emptyTitle}>Twój zeszyt czeka na pierwszy wpis</Text>
                <Text style={styles.emptyText}>
                  W niektórych modułach pytamy o to samo dwa razy. Po drugiej odpowiedzi zobaczysz tu, co się zmieniło.
                </Text>
              </View>
            )}
            {section('Czeka na Ciebie', pending)}
            {section('Wtedy i teraz', done)}
            <Text style={styles.footnote}>Notatki i wycinki pojawią się tu wkrótce.</Text>
          </ScrollView>
        )}
      </View>
    </View>
  );
}
