import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  Text,
  View,
  useWindowDimensions,
  type ScrollViewInstance,
  type LayoutChangeEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { fetchMyPathBoard, type PathBoardData } from '../../../api/pathsApi';
import { useAuthStore } from '../../../store/authStore';
import { buildBoard, lockedReason, type BoardChapter, type BoardNode } from '../../../utils/pathBoard';
import { computeBoardLayout, visibleChapterIndex } from '../../../components/path/boardLayout';
import { PathHeader, type ProgressSegment } from '../../../components/path/PathHeader';
import { PathBoard } from '../../../components/path/PathBoard';
import { ModuleSheet, type SheetTarget } from '../../../components/path/ModuleSheet';
import { ChapterPicker } from '../../../components/path/ChapterPicker';
import { JumpToCurrentButton } from '../../../components/path/JumpToCurrentButton';
import { ScreenHeader } from '../../../components/ui/ScreenHeader';
import { colors } from '../../../theme';
import { styles, FADE_HEIGHT } from '../../../styles/screens/path.styles';

// ─────────────────────────────────────────────────────────────
// Ekran „Ścieżka” (T7): plansza rozdziałów i modułów ścieżki użytkownika.
// Na starcie wyśrodkowana na module z badge; nagłówek podąża za rozdziałem
// widocznym przy przewijaniu; przycisk „Bieżący moduł”, gdy odjedziemy.
// Odświeżana przy każdym wejściu (np. po powrocie z modułu).
// ─────────────────────────────────────────────────────────────

type ScreenState = 'loading' | 'error' | 'ready';

/** Margines (pt), w którym moduł z badge uznajemy za „widoczny”. */
const VISIBLE_MARGIN = 48;

export default function PathScreen() {
  const router = useRouter();
  const userId = useAuthStore((s) => s.user?.id);
  const { width } = useWindowDimensions();

  const [screenState, setScreenState] = useState<ScreenState>('loading');
  const [data, setData] = useState<PathBoardData | null>(null);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [visibleChapter, setVisibleChapter] = useState<number | null>(null);
  const [jumpDirection, setJumpDirection] = useState<'up' | 'down' | null>(null);
  const [sheet, setSheet] = useState<SheetTarget | null>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  const scrollRef = useRef<ScrollViewInstance>(null);
  const scrollYRef = useRef(0);
  const centeredRef = useRef(false);

  const board = useMemo(() => (data ? buildBoard(data) : null), [data]);
  const layout = useMemo(() => (board ? computeBoardLayout(board, width) : null), [board, width]);

  // ── Dane ──
  const load = useCallback(
    async (isCancelled: () => boolean = () => false) => {
      if (!userId) return;
      try {
        const result = await fetchMyPathBoard(userId);
        if (isCancelled()) return;
        setData(result);
        setScreenState('ready');
      } catch (e) {
        console.warn('[Path] Błąd pobierania ścieżki', e);
        if (!isCancelled()) setScreenState('error');
      }
    },
    [userId],
  );

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      load(() => cancelled);
      return () => {
        cancelled = true;
      };
    }, [load]),
  );

  // ── Przewijanie ──
  /** Punkt, do którego wraca „Bieżący moduł”: moduł z badge albo nagłówek bieżącego rozdziału. */
  const focusY = useMemo(() => {
    if (!board || !layout) return 0;
    if (board.badge) return layout.nodeCenters[board.badge.nodeId]?.y ?? 0;
    return (layout.chapterTops[board.currentChapterIndex] ?? 0) + viewportHeight / 3;
  }, [board, layout, viewportHeight]);

  const updateScrollState = useCallback(
    (y: number) => {
      if (!layout || viewportHeight === 0) return;
      setVisibleChapter(visibleChapterIndex(layout, y, viewportHeight));
      if (focusY < y + VISIBLE_MARGIN) setJumpDirection('up');
      else if (focusY > y + viewportHeight - VISIBLE_MARGIN) setJumpDirection('down');
      else setJumpDirection(null);
    },
    [layout, viewportHeight, focusY],
  );

  const scrollToY = useCallback(
    (y: number, animated: boolean) => {
      if (!layout) return;
      const max = Math.max(0, layout.contentHeight - viewportHeight);
      const target = Math.min(max, Math.max(0, y));
      scrollRef.current?.scrollTo({ y: target, animated });
      if (!animated) {
        scrollYRef.current = target;
        updateScrollState(target);
      }
    },
    [layout, viewportHeight, updateScrollState],
  );

  const centerOnCurrent = useCallback(
    (animated: boolean) => scrollToY(focusY - viewportHeight / 2, animated),
    [scrollToY, focusY, viewportHeight],
  );

  /**
   * Pierwsze wyświetlenie: od razu na module z badge (bez animacji).
   * Próbujemy, gdy znana jest wysokość ekranu i gdy treść zmieni rozmiar –
   * kolejność tych zdarzeń bywa różna.
   */
  const tryInitialCenter = useCallback(() => {
    if (centeredRef.current || !layout || viewportHeight === 0) return;
    centeredRef.current = true;
    centerOnCurrent(false);
  }, [layout, viewportHeight, centerOnCurrent]);

  useEffect(() => {
    const frame = requestAnimationFrame(tryInitialCenter);
    return () => cancelAnimationFrame(frame);
  }, [tryInitialCenter]);

  const handleScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const y = e.nativeEvent.contentOffset.y;
    scrollYRef.current = y;
    updateScrollState(y);
  };

  const handleViewportLayout = (e: LayoutChangeEvent) => setViewportHeight(e.nativeEvent.layout.height);
  const handleHeaderLayout = (e: LayoutChangeEvent) => setHeaderHeight(e.nativeEvent.layout.height);

  // ── Akcje ──
  const handlePressNode = (chapter: BoardChapter, node: BoardNode) => {
    if (!board) return;
    setSheet({ chapter, node, lockedReason: node.state === 'locked' ? lockedReason(board, chapter, node) : null });
  };

  const handleOpenModule = (node: BoardNode) => {
    setSheet(null);
    router.push(`/modules/${node.module_id}`);
  };

  const handleSelectChapter = (index: number) => {
    setIsPickerOpen(false);
    if (layout) scrollToY((layout.chapterTops[index] ?? 0) - 8, true);
  };

  const closeSheet = useCallback(() => setSheet(null), []);

  // ── Stany bez planszy ──
  if (screenState !== 'ready' || !board || !layout || board.chapters.length === 0) {
    const title = data?.path.name ?? 'Ścieżka';
    return (
      <View style={styles.root}>
        <ScreenHeader title={title} />
        <View style={styles.centered}>
          {screenState === 'loading' && <ActivityIndicator size="large" color={colors.pathBlue} />}
          {screenState === 'error' && (
            <>
              <Text style={styles.infoText}>Nie udało się pobrać Twojej ścieżki.</Text>
              <Pressable
                onPress={() => {
                  setScreenState('loading');
                  load();
                }}
                accessibilityRole="button"
              >
                <View style={styles.retryButton}>
                  <Text style={styles.retryText}>Spróbuj ponownie</Text>
                </View>
              </Pressable>
            </>
          )}
          {screenState === 'ready' && !data && (
            <Text style={styles.infoText}>Nie masz jeszcze przypisanej ścieżki. Pojawi się po rozwiązaniu quizu.</Text>
          )}
          {screenState === 'ready' && data && (
            <Text style={styles.infoText}>Twoja ścieżka „{data.path.name}” jest w przygotowaniu. Zajrzyj tu wkrótce.</Text>
          )}
        </View>
      </View>
    );
  }

  // ── Nagłówek: rozdział widoczny na ekranie ──
  const shownIndex = Math.min(visibleChapter ?? board.currentChapterIndex, board.chapters.length - 1);
  const shown = board.chapters[shownIndex];
  const segments: ProgressSegment[] = [
    ...shown.nodes.filter((n) => n.state === 'completed').map(() => ({ kind: 'done' as const, fraction: 1 })),
    ...shown.nodes
      .filter((n) => n.state === 'in-progress')
      .map((n) => ({ kind: 'partial' as const, fraction: n.fraction })),
    ...shown.nodes
      .filter((n) => n.state === 'available' || n.state === 'locked')
      .map(() => ({ kind: 'empty' as const, fraction: 0 })),
  ];

  return (
    <View style={styles.root}>
      <View onLayout={handleHeaderLayout}>
        <PathHeader
          title={shown.title || `Rozdział ${shown.index + 1}`}
          chapterNumber={shown.index + 1}
          segments={segments}
          completed={shown.completedCount}
          total={shown.nodes.length}
          onOpenChapters={() => setIsPickerOpen((open) => !open)}
        />
      </View>

      <View style={styles.viewport} onLayout={handleViewportLayout}>
        <ScrollView
          ref={scrollRef}
          onScroll={handleScroll}
          scrollEventThrottle={32}
          onContentSizeChange={tryInitialCenter}
          showsVerticalScrollIndicator={false}
        >
          <PathBoard board={board} layout={layout} onPressNode={handlePressNode} />
        </ScrollView>

        {/* Plansza wygasa nad dolnym paskiem (Figma: Frame 38). */}
        <View style={styles.bottomFade} pointerEvents="none">
          <Svg width="100%" height={FADE_HEIGHT}>
            <Defs>
              <LinearGradient id="board-fade" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.pathBoard} stopOpacity={0} />
                <Stop offset="1" stopColor={colors.pathBoard} stopOpacity={1} />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height={FADE_HEIGHT} fill="url(#board-fade)" />
          </Svg>
        </View>

        {jumpDirection && <JumpToCurrentButton top={12} direction={jumpDirection} onPress={() => centerOnCurrent(true)} />}
      </View>

      <ChapterPicker
        visible={isPickerOpen}
        top={headerHeight}
        chapters={board.chapters}
        currentIndex={board.currentChapterIndex}
        onSelect={handleSelectChapter}
        onClose={() => setIsPickerOpen(false)}
      />

      <ModuleSheet target={sheet} onClose={closeSheet} onOpenModule={handleOpenModule} />
    </View>
  );
}
