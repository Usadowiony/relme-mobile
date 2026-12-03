import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { saveModuleProgress, viewIndexOf, type ModulePlayback } from '../api/modulesApi';
import type { BlockFooterSetting } from '../components/modules/blocks/types';
import type { SegmentState } from '../components/ui/SegmentedProgressBar';

// ─────────────────────────────────────────────────────────────
// Silnik odtwarzacza modułu (liniowa lista widoków)
//
// - Wznowienie: start od zapisanego widoku; widoki przed nim są zaliczone.
// - Wstecz (swipe w prawo): tylko podgląd – zapisany postęp się nie cofa
//   (w bazie trzymamy najdalszy osiągnięty widok).
// - Powtórka (moduł ukończony): start od 0 na tej samej wersji,
//   bez żadnych zapisów do bazy.
// ─────────────────────────────────────────────────────────────

export type PlayerPhase = 'playing' | 'finishing' | 'finished' | 'finish-error';

export function useModulePlayer(playback: ModulePlayback, userId: string | null) {
  const { views, progress, versionId, module } = playback;
  const isReplay = !!progress?.completed_at;

  const startIndex = isReplay || !progress ? 0 : viewIndexOf(views, progress.current_node_id);

  const [index, setIndex] = useState(startIndex);
  const [phase, setPhase] = useState<PlayerPhase>('playing');
  const [completedIds, setCompletedIds] = useState<Set<string>>(
    () => new Set(views.slice(0, startIndex).map((v) => v.id)),
  );
  const [blockStates, setBlockStates] = useState<Record<string, unknown>>({});
  const [footers, setFooters] = useState<Record<string, BlockFooterSetting>>({});
  const [backHandlers, setBackHandlers] = useState<Record<string, (() => void) | null>>({});
  const [unsavedIds, setUnsavedIds] = useState<Record<string, boolean>>({});
  const furthestRef = useRef(startIndex);

  const save = useCallback(
    (viewId: string, completed = false) => {
      if (isReplay || !userId) return Promise.resolve();
      return saveModuleProgress({
        userId,
        moduleId: module.id,
        versionId,
        currentViewId: viewId,
        completed,
      });
    },
    [isReplay, userId, module.id, versionId],
  );

  // Nowy start: od razu zapisz postęp – przypina użytkownika do tej wersji.
  useEffect(() => {
    if (!progress && views.length > 0) {
      save(views[0].id).catch((e) => console.warn('[Module] Zapis startu nieudany', e));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentView = views[index] ?? null;
  const isFirst = index === 0;
  const isLast = index === views.length - 1;
  const isCurrentCompleted = !!currentView && completedIds.has(currentView.id);

  // Pasek postępu: kafelek na etap; procent = zaliczone etapy / wszystkie.
  const segments = useMemo<SegmentState[]>(
    () =>
      views.map((v, i) =>
        i === index ? 'current' : completedIds.has(v.id) ? 'done' : 'todo',
      ),
    [views, index, completedIds],
  );
  const percent = views.length > 0 ? Math.round((completedIds.size / views.length) * 100) : 0;

  const finish = useCallback(async () => {
    const lastView = views[views.length - 1];
    if (!lastView) return;
    setPhase('finishing');
    try {
      await save(lastView.id, true);
      setPhase('finished');
    } catch (e) {
      console.warn('[Module] Zapis ukończenia nieudany', e);
      setPhase('finish-error');
    }
  }, [views, save]);

  const goNext = useCallback(() => {
    if (index >= views.length - 1) {
      finish();
      return;
    }
    const next = index + 1;
    setIndex(next);
    if (next > furthestRef.current) {
      furthestRef.current = next;
      save(views[next].id).catch((e) => console.warn('[Module] Zapis postępu nieudany', e));
    }
  }, [index, views, finish, save]);

  const goBack = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  // Funkcje dla bloku bieżącego widoku – stabilne per viewId,
  // żeby efekty w blokach (complete / setFooter) nie odpalały się w kółko.
  const viewId = currentView?.id ?? '';
  const blockApi = useMemo(
    () => ({
      complete: () =>
        setCompletedIds((prev) => (prev.has(viewId) ? prev : new Set(prev).add(viewId))),
      setState: (state: unknown) => setBlockStates((prev) => ({ ...prev, [viewId]: state })),
      setFooter: (footer: BlockFooterSetting) =>
        setFooters((prev) => ({ ...prev, [viewId]: footer })),
      setBackHandler: (handler: (() => void) | null) =>
        setBackHandlers((prev) => ({ ...prev, [viewId]: handler })),
      setUnsaved: (unsaved: boolean) =>
        setUnsavedIds((prev) => (!!prev[viewId] === unsaved ? prev : { ...prev, [viewId]: unsaved })),
    }),
    [viewId],
  );

  // „Wstecz” bloku (np. z wyjaśnienia do wyniku) ma pierwszeństwo przed cofnięciem widoku.
  const blockBack = backHandlers[viewId] ?? null;
  const back = blockBack ?? goBack;
  const canGoBack = !!blockBack || !isFirst;

  return {
    isReplay,
    phase,
    index,
    total: views.length,
    currentView,
    isFirst,
    isLast,
    isCurrentCompleted,
    segments,
    percent,
    blockState: blockStates[viewId],
    footer: footers[viewId] ?? null,
    blockApi,
    /** Czy któryś widok ma wpisany, ale niezapisany tekst. */
    hasUnsaved: Object.values(unsavedIds).some(Boolean),
    goNext,
    /** Cofnięcie z uwzględnieniem bloku (swipe w prawo). */
    back,
    canGoBack,
    /** Czy blok przejął „wstecz” (systemowe wstecz Androida wtedy cofa zamiast pytać o wyjście). */
    hasBlockBack: !!blockBack,
    retryFinish: finish,
  };
}
