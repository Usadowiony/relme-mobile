import { useCallback, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, BackHandler, Pressable, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter, type Href } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import NotebookTabs from 'lucide-react-native/icons/notebook-tabs';
import { useNotebook } from '../../../../../hooks/useNotebook';
import { useDiaryStore } from '../../../../../store/diaryStore';
import { useRozwojStore } from '../../../../../store/rozwojStore';
import { ClippingSheet, type ClippingTarget } from '../../../../../components/rozwoj/ClippingSheet';
import { HeaderCircleButton, HeaderTitle, NotebookHeader } from '../../../../../components/rozwoj/NotebookHeader';
import { PagePager } from '../../../../../components/rozwoj/PagePager';
import { PageSheet } from '../../../../../components/rozwoj/PageSheet';
import { PagesOverview } from '../../../../../components/rozwoj/PagesOverview';
import { Toast, type ToastContent } from '../../../../../components/ui/Toast';
import { FRAGMENT_MAX } from '../../../../../types/diary.types';
import type { NotebookPage } from '../../../../../types/rozwoj.types';
import { colors } from '../../../../../theme';
import { styles } from '../../../../../styles/screens/notebookPage.styles';

// ─────────────────────────────────────────────────────────────
// Czytnik zeszytu (Z2 + Z3): strona na pełny ekran, ‹ n / N › w pasku,
// kartkowanie palcem, szczypanie → przegląd wszystkich stron.
// Otwarta odkryta strona traci znaczek „nowa” (także na półce i kropce).
// Zaznaczenie 1–4 zdań: zapis wycinka albo zmiana już zapisanego (T8.3).
// Wejście z Mojego zeszytu (`z=1`): „Spis treści” zastępuje czytnik, a
// „wstecz” ze spisu wraca tam, skąd użytkownik przyszedł.
// ─────────────────────────────────────────────────────────────

const NO_FRAGMENTS: ReadonlySet<string> = new Set();

export default function NotebookPageScreen() {
  const { notebookId, pageNo, z } = useLocalSearchParams<{ notebookId: string; pageNo: string; z?: string }>();
  const router = useRouter();
  const { details, look } = useNotebook(notebookId);
  const markSeen = useRozwojStore((s) => s.markSeen);

  const pages = details?.pages ?? [];
  const [index, setIndex] = useState(() => Math.max(0, Number(pageNo) - 1 || 0));
  const [overview, setOverview] = useState(false);
  const safeIndex = Math.min(index, Math.max(0, pages.length - 1));
  const page = pages[safeIndex];

  const clippings = useDiaryStore((s) => s.clippings);
  const loadDiary = useDiaryStore((s) => s.load);
  const [sheet, setSheet] = useState<ClippingTarget | null>(null);
  const [toast, setToast] = useState<ToastContent | null>(null);
  const hideToast = useCallback(() => setToast(null), []);
  const closeSheet = useCallback(() => setSheet(null), []);

  // Wycinki: do zakreślenia zapisanych zdań. Bez nich strona i tak działa.
  const diaryKnown = clippings !== null;
  useEffect(() => {
    if (!diaryKnown) loadDiary().catch((e) => console.warn('[Rozwój] Błąd pobierania wycinków', e));
  }, [diaryKnown, loadDiary]);

  const savedByPage = useMemo(() => {
    const map = new Map<string, Set<string>>();
    for (const c of clippings ?? []) {
      if (!c.page_id) continue;
      const set = map.get(c.page_id) ?? new Set<string>();
      set.add(c.fragment);
      map.set(c.page_id, set);
    }
    return map;
  }, [clippings]);

  const pickFragment = (picked: NotebookPage, fragment: string) => {
    if (!picked.unlocked || !details) return;
    if (fragment.length > FRAGMENT_MAX) {
      setToast({ text: 'To zdanie jest za długie na wycinek.' });
      return;
    }
    const existing = clippings?.find((c) => c.page_id === picked.id && c.fragment === fragment);
    setSheet(
      existing
        ? { kind: 'saved', clipping: existing }
        : {
            kind: 'new',
            pageId: picked.id,
            pageNo: picked.no,
            notebookId: details.id,
            notebookName: details.name,
            colorKey: details.color_key,
            fragment,
          },
    );
  };
  const pickedFragment = sheet?.kind === 'new' ? sheet.fragment : (sheet?.clipping.fragment ?? null);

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
    if (z !== '1' && router.canGoBack()) router.back();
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
          renderPage={(i) => {
            const shown = pages[i];
            return (
              <PageSheet
                page={shown}
                edge={look.edge}
                saved={(shown.unlocked && savedByPage.get(shown.id)) || NO_FRAGMENTS}
                picked={i === safeIndex ? pickedFragment : null}
                onPickFragment={(fragment) => pickFragment(shown, fragment)}
              />
            );
          }}
        />
      )}

      {sheet && <ClippingSheet target={sheet} onClosed={closeSheet} onDone={(text) => setToast({ text })} />}
      <Toast toast={toast} onHide={hideToast} />
    </View>
  );
}
