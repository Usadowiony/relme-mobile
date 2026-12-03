import { useCallback, useEffect, useState } from 'react';
import { View, Text, Pressable, ActivityIndicator, BackHandler, KeyboardAvoidingView } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { fetchModulePlayback, type ModulePlayback } from '../../../api/modulesApi';
import { useKeyboardVisible } from '../../../hooks/useKeyboardVisible';
import { useModulePlayer } from '../../../hooks/useModulePlayer';
import { useAuthStore } from '../../../store/authStore';
import { ModulePlayerHeader } from '../../../components/modules/ModulePlayerHeader';
import { ModulePlayerFooter } from '../../../components/modules/ModulePlayerFooter';
import { ModuleSwipeArea } from '../../../components/modules/ModuleSwipeArea';
import { getBlockDefinition } from '../../../components/modules/blocks/registry';
import { ScreenBackground } from '../../../components/ui/ScreenBackground';
import { blockLabel } from '../../../components/modules/blocks/labels';
import { UnsupportedBlock } from '../../../components/modules/blocks/UnsupportedBlock';
import { ConfirmDialog } from '../../../components/ui/ConfirmDialog';
import { StageUpCelebration } from '../../../components/rozwoj/StageUpCelebration';
import { claimGrowthCelebration } from '../../../api/rozwojApi';
import { useRozwojStore } from '../../../store/rozwojStore';
import type { GrowthCelebration } from '../../../types/rozwoj.types';
import { colors } from '../../../theme';
import { styles } from '../../../styles/screens/modulePlayer.styles';

// ─────────────────────────────────────────────────────────────
// Odtwarzacz modułu: nagłówek (✕ + postęp), blok, stopka.
// Cofanie / dalej: przesunięcie palcem po treści (ModuleSwipeArea).
// ─────────────────────────────────────────────────────────────

type LoadState =
  | { kind: 'loading' }
  | { kind: 'error'; message: string }
  | { kind: 'ready'; playback: ModulePlayback };

// Systemowy swipe-back stosu (iOS) gryzłby się z naszym gestem „wstecz”.
const SCREEN_OPTIONS = { gestureEnabled: false } as const;

export default function ModuleScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [state, setState] = useState<LoadState>({ kind: 'loading' });

  const close = useCallback(() => {
    if (router.canGoBack()) router.back();
    else router.replace('/sciezka');
  }, [router]);

  const load = useCallback(async () => {
    setState({ kind: 'loading' });
    try {
      const playback = id ? await fetchModulePlayback(id) : null;
      if (!playback) {
        setState({ kind: 'error', message: 'Ten moduł nie jest już dostępny.' });
      } else if (playback.views.length === 0) {
        setState({ kind: 'error', message: 'Ten moduł nie ma jeszcze żadnej treści.' });
      } else {
        setState({ kind: 'ready', playback });
      }
    } catch (e) {
      console.warn('[Module] Błąd pobierania modułu', e);
      setState({ kind: 'error', message: 'Nie udało się pobrać modułu.' });
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <Stack.Screen options={SCREEN_OPTIONS} />

      {state.kind === 'ready' ? (
        <Player playback={state.playback} onClose={close} />
      ) : (
        <View style={[styles.centered, { paddingTop: insets.top }]}>
          {state.kind === 'loading' ? (
            <ActivityIndicator size="large" color={colors.primaryDarken} />
          ) : (
            <>
              <Text style={styles.infoText}>{state.message}</Text>
              <Pressable onPress={load} accessibilityRole="button">
                <View style={styles.primaryButton}>
                  <Text style={styles.primaryButtonText}>Spróbuj ponownie</Text>
                </View>
              </Pressable>
              <Pressable onPress={close} accessibilityRole="button">
                <View style={styles.secondaryButton}>
                  <Text style={styles.secondaryButtonText}>Wróć do modułów</Text>
                </View>
              </Pressable>
            </>
          )}
        </View>
      )}
    </>
  );
}

function Player({ playback, onClose }: { playback: ModulePlayback; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  const userId = useAuthStore((s) => s.user?.id ?? null);
  const player = useModulePlayer(playback, userId);
  const [exitOpen, setExitOpen] = useState(false);
  const [celebration, setCelebration] = useState<GrowthCelebration | null>(null);
  const isPlaying = player.phase === 'playing';
  const typing = useKeyboardVisible();

  // Koniec modułu: czy wiśnia weszła na nowy etap (raz na etap, decyduje baza)?
  // Przy powtórce nie pytamy. Półka (nowe strony, kropka na Rozwoju) – zawsze.
  const finished = player.phase === 'finished';
  const { isReplay } = player;
  useEffect(() => {
    if (!finished) return;
    let cancelled = false;
    const claim = isReplay ? Promise.resolve(null) : claimGrowthCelebration();
    claim
      .then((c) => {
        if (!cancelled && c && c.to_stage > c.from_stage) setCelebration(c);
      })
      .catch((e) => console.warn('[Module] Nie udało się sprawdzić etapu wiśni', e))
      .finally(() => useRozwojStore.getState().refreshShelf());
    return () => {
      cancelled = true;
    };
  }, [finished, isReplay]);

  // Android: systemowe „wstecz” w trakcie modułu pyta o wyjście –
  // chyba że blok je przejął (np. powrót z wyjaśnienia do wyniku).
  const { hasBlockBack, back } = player;
  useEffect(() => {
    if (!isPlaying) return;
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (hasBlockBack) back();
      else setExitOpen(true);
      return true;
    });
    return () => sub.remove();
  }, [isPlaying, hasBlockBack, back]);

  const confirmExit = () => {
    setExitOpen(false);
    onClose();
  };

  // ── Koniec modułu ──
  if (!isPlaying) {
    return (
      <View style={[styles.centered, { paddingTop: insets.top }]}>
        {player.phase === 'finishing' && <ActivityIndicator size="large" color={colors.primaryDarken} />}

        {player.phase === 'finished' && (
          <>
            <Text style={styles.finishIcon}>🎉</Text>
            <Text style={styles.finishTitle}>
              {player.isReplay ? 'Koniec powtórki' : 'Moduł ukończony!'}
            </Text>
            <Text style={styles.infoText}>{playback.module.title}</Text>
            <Pressable onPress={onClose} accessibilityRole="button">
              <View style={styles.primaryButton}>
                <Text style={styles.primaryButtonText}>Wróć do modułów</Text>
              </View>
            </Pressable>
            <StageUpCelebration celebration={celebration} onClose={() => setCelebration(null)} />
          </>
        )}

        {player.phase === 'finish-error' && (
          <>
            <Text style={styles.infoText}>Nie udało się zapisać ukończenia modułu.</Text>
            <Pressable onPress={player.retryFinish} accessibilityRole="button">
              <View style={styles.primaryButton}>
                <Text style={styles.primaryButtonText}>Spróbuj ponownie</Text>
              </View>
            </Pressable>
          </>
        )}
      </View>
    );
  }

  // ── Widok ──
  const view = player.currentView!;
  const definition = getBlockDefinition(view.block_type);
  const Block = definition?.Component ?? null;

  const setting = player.footer;
  const footerContent =
    setting && setting !== 'hidden' && 'content' in setting ? setting.content : null;
  const footer = setting === 'hidden' || (setting && 'content' in setting) ? null : setting ?? {
    primary: {
      label: player.isLast ? 'Zakończ' : 'Dalej',
      onPress: player.goNext,
      disabled: !player.isCurrentCompleted,
      tone: player.isLast ? ('success' as const) : ('primary' as const),
      showChevron: !player.isLast,
    },
  };

  // Ekran zwęża się nad klawiaturą, żeby stopka i pole tekstowe były widoczne.
  return (
    <KeyboardAvoidingView behavior="padding" style={[styles.root, { paddingTop: insets.top }]}>
      <ScreenBackground variant={definition?.background ?? 'white'} />

      <ModulePlayerHeader
        stepNumber={player.index + 1}
        label={blockLabel(view.block_type)}
        percent={player.percent}
        segments={player.segments}
        onClose={() => setExitOpen(true)}
      />

      <ModuleSwipeArea
        viewKey={view.id}
        canGoBack={player.canGoBack}
        onBack={player.back}
      >
        {Block ? (
          <Block
            key={view.id}
            moduleId={playback.module.id}
            viewId={view.id}
            config={view.config}
            state={player.blockState}
            setState={player.blockApi.setState}
            completed={player.isCurrentCompleted}
            complete={player.blockApi.complete}
            goNext={player.goNext}
            setFooter={player.blockApi.setFooter}
            setBackHandler={player.blockApi.setBackHandler}
            isReplay={player.isReplay}
            setUnsaved={player.blockApi.setUnsaved}
          />
        ) : (
          <UnsupportedBlock
            key={view.id}
            blockType={view.block_type}
            complete={player.blockApi.complete}
          />
        )}
      </ModuleSwipeArea>

      {footerContent ? (
        // Własna treść bloku przypięta do dołu (sama trzyma dolny odstęp).
        footerContent
      ) : footer ? (
        <ModulePlayerFooter
          bottomInset={typing ? 0 : insets.bottom}
          primary={footer.primary}
          secondary={footer.secondary}
        />
      ) : (
        // Blok bez stopki (przyciski w treści): tylko odstęp od dolnej krawędzi.
        <View style={{ height: insets.bottom }} />
      )}

      <ConfirmDialog
        visible={exitOpen}
        title="Na pewno chcesz wyjść?"
        message={
          player.isReplay
            ? 'To powtórka, więc nic nie jest zapisywane.'
            : player.hasUnsaved
              ? 'To, co właśnie piszesz, nie jest jeszcze zapisane i zniknie. Reszta Twojego postępu zostaje.'
              : 'Twój postęp jest zapisany – wrócisz dokładnie do tego miejsca.'
        }
        cancelLabel="Zostań"
        confirmLabel="Wyjdź"
        onCancel={() => setExitOpen(false)}
        onConfirm={confirmExit}
      />
    </KeyboardAvoidingView>
  );
}
