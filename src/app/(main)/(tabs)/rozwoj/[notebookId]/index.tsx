import { ActivityIndicator, Pressable, ScrollView, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import { useNotebook } from '../../../../../hooks/useNotebook';
import { HeaderCircleButton, HeaderTitle, NotebookHeader } from '../../../../../components/rozwoj/NotebookHeader';
import { PageRow } from '../../../../../components/rozwoj/PageRow';
import { PaperBackground } from '../../../../../components/rozwoj/PaperBackground';
import { colors } from '../../../../../theme';
import { plural } from '../../../../../utils/plural';
import { styles } from '../../../../../styles/screens/notebook.styles';

// ─────────────────────────────────────────────────────────────
// Spis treści zeszytu (Z1). Odkryte strony w kolejności odkrycia,
// zakryte za nimi (bez tytułów – baza ich nie zdradza). Zeszyt bez
// odkrytych stron = „pusty” (Z4): szara okładka i same zakryte strony.
// ─────────────────────────────────────────────────────────────

export default function NotebookScreen() {
  const { notebookId } = useLocalSearchParams<{ notebookId: string }>();
  const router = useRouter();
  const { details, look, error, reload } = useNotebook(notebookId);

  const pages = details?.pages ?? [];
  const unlocked = pages.filter((p) => p.unlocked).length;
  const fresh = pages.filter((p) => p.unlocked && p.is_new).length;
  const locked = pages.length - unlocked;

  const subtitle = !details
    ? null
    : look.empty
      ? 'pusty'
      : `${unlocked} ${plural(unlocked, 'strona', 'strony', 'stron')}` +
        (fresh > 0 ? ` · ${fresh} ${plural(fresh, 'nowa', 'nowe', 'nowych')}` : '');

  const openPage = (no: number) => {
    router.push(`/rozwoj/${notebookId}/${no}` as Href);
  };

  return (
    <View style={styles.root}>
      <NotebookHeader color={look.color} edge={look.edge}>
        <HeaderCircleButton onPress={() => router.back()} label="Wróć na półkę">
          <ChevronLeft size={22} color={colors.white} strokeWidth={3} />
        </HeaderCircleButton>
        <HeaderTitle title={look.name} subtitle={subtitle} />
      </NotebookHeader>

      <View style={styles.body}>
        <PaperBackground tone={look.empty ? 'muted' : 'paper'} />

        {!details ? (
          <View style={styles.centered}>
            {error ? (
              <>
                <Text style={styles.infoText}>Nie udało się otworzyć zeszytu.</Text>
                <Pressable onPress={reload} accessibilityRole="button">
                  <View style={styles.retryButton}>
                    <Text style={styles.retryText}>Spróbuj ponownie</Text>
                  </View>
                </Pressable>
              </>
            ) : (
              <ActivityIndicator size="large" color={look.color} />
            )}
          </View>
        ) : (
          <ScrollView contentContainerStyle={styles.content}>
            {look.empty ? (
              <View style={styles.emptyHero}>
                <View style={styles.openBook}>
                  {[0, 1].map((side) => (
                    <View key={side} style={[styles.bookPage, side === 0 ? styles.bookLeft : styles.bookRight]}>
                      {[0, 1, 2, 3, 4, 5].map((line) => (
                        <View key={line} style={styles.bookLine} />
                      ))}
                    </View>
                  ))}
                </View>
                <Text style={styles.emptyTitle}>Ten zeszyt czeka na pierwszy wpis</Text>
                <Text style={styles.emptyText}>Rozwiązuj moduły na ścieżce, żeby go zapełnić.</Text>
              </View>
            ) : null}

            <Text style={styles.sectionLabel}>
              {look.empty
                ? `Spis treści · ${locked} ${plural(locked, 'zakryta strona', 'zakryte strony', 'zakrytych stron')}`
                : 'Spis treści'}
            </Text>

            <View style={styles.list}>
              {pages.map((page) => (
                <PageRow
                  key={page.no}
                  page={page}
                  color={look.color}
                  edge={look.edge}
                  onOpen={() => openPage(page.no)}
                />
              ))}
            </View>

            {!look.empty && locked > 0 && (
              <Text style={styles.footnote}>Zakryte strony odkryjesz, przechodząc kolejne moduły.</Text>
            )}
          </ScrollView>
        )}
      </View>
    </View>
  );
}
