import { useEffect, useState } from 'react';
import { ActivityIndicator, BackHandler, Pressable, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import NotebookTabs from 'lucide-react-native/icons/notebook-tabs';
import { useNotebook } from '../../../../../hooks/useNotebook';
import { useRozwojStore } from '../../../../../store/rozwojStore';
import { HeaderCircleButton, HeaderTitle, NotebookHeader } from '../../../../../components/rozwoj/NotebookHeader';
import { PagePager } from '../../../../../components/rozwoj/PagePager';
import { PageSheet } from '../../../../../components/rozwoj/PageSheet';
import { PagesOverview } from '../../../../../components/rozwoj/PagesOverview';
import { colors } from '../../../../../theme';
import { styles } from '../../../../../styles/screens/notebookPage.styles';

// ─────────────────────────────────────────────────────────────
// Czytnik zeszytu (Z2 + Z3): strona na pełny ekran, ‹ n / N › w pasku,
// kartkowanie palcem, szczypanie → przegląd wszystkich stron.
// Otwarta odkryta strona traci znaczek „nowa” (także na półce i kropce).
// ─────────────────────────────────────────────────────────────

export default function NotebookPageScreen() {
  const { notebookId, pageNo } = useLocalSearchParams<{ notebookId: string; pageNo: string }>();
  const router = useRouter();
  const { details, look } = useNotebook(notebookId);
  const markSeen = useRozwojStore((s) => s.markSeen);

  const pages = details?.pages ?? [];
  const [index, setIndex] = useState(() => Math.max(0, Number(pageNo) - 1 || 0));
  const [overview, setOverview] = useState(false);
  const safeIndex = Math.min(index, Math.max(0, pages.length - 1));
  const page = pages[safeIndex];

  // Przeczytana = wyświetlona w czytniku.
  useEffect(() => {
    if (notebookId && page?.unlocked && page.is_new) markSeen(notebookId, page.id);
  }, [notebookId, page, markSeen]);

  // Android „wstecz” w przeglądzie wraca do strony, nie do spisu treści.
  useEffect(() => {
    if (!overview) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      setOverview(false);
      return true;
    });
    return () => sub.remove();
  }, [overview]);

  const backToContents = () => {
    if (router.canGoBack()) router.back();
    else router.replace(`/rozwoj/${notebookId}` as Href);
  };

  const total = pages.length;

  return (
    <View style={styles.root}>
      <NotebookHeader color={look.color} edge={look.edge}>
        {overview ? (
          <>
            <HeaderCircleButton onPress={() => setOverview(false)} label="Wróć do strony">
              <ChevronLeft size={22} color={colors.white} strokeWidth={3} />
            </HeaderCircleButton>
            <HeaderTitle title={`${look.name} · wszystkie strony`} />
          </>
        ) : (
          <>
            <Pressable onPress={backToContents} accessibilityRole="button" accessibilityLabel="Spis treści">
              {({ pressed }) => (
                <View style={[styles.contentsButton, pressed && styles.pressed]}>
                  <NotebookTabs size={18} color={colors.white} strokeWidth={2.4} />
                  <Text style={styles.contentsText}>Spis treści</Text>
                </View>
              )}
            </Pressable>
            <View style={styles.spacer} />
            {total > 0 && (
              <View style={styles.pager}>
                <HeaderCircleButton
                  onPress={() => setIndex(safeIndex - 1)}
                  disabled={safeIndex === 0}
                  label="Poprzednia strona"
                >
                  <ChevronLeft size={22} color={colors.white} strokeWidth={3} />
                </HeaderCircleButton>
                <Text style={styles.counter}>
                  {safeIndex + 1} / {total}
                </Text>
                <HeaderCircleButton
                  onPress={() => setIndex(safeIndex + 1)}
                  disabled={safeIndex >= total - 1}
                  label="Następna strona"
                >
                  <ChevronRight size={22} color={colors.white} strokeWidth={3} />
                </HeaderCircleButton>
              </View>
            )}
          </>
        )}
      </NotebookHeader>

      {!details ? (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={look.color} />
        </View>
      ) : total === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.infoText}>Ten zeszyt nie ma jeszcze stron.</Text>
        </View>
      ) : overview ? (
        <PagesOverview
          pages={pages}
          index={safeIndex}
          color={look.color}
          edge={look.edge}
          onPick={(i) => {
            setIndex(i);
            setOverview(false);
          }}
          onClose={() => setOverview(false)}
        />
      ) : (
        <PagePager
          count={total}
          index={safeIndex}
          onIndexChange={setIndex}
          onPinchOut={() => setOverview(true)}
          renderPage={(i) => <PageSheet page={pages[i]} edge={look.edge} />}
        />
      )}
    </View>
  );
}
