import { useCallback, useState } from 'react';
import { View, Text, Pressable, ScrollView, ActivityIndicator } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ArrowLeft from 'lucide-react-native/icons/arrow-left';

import { fetchModuleList, type ModuleListEntry } from '../../../api/modulesApi';
import { ModuleCard } from '../../../components/modules/ModuleCard';
import { ConfirmDialog } from '../../../components/ui/ConfirmDialog';
import { colors } from '../../../theme';
import {
  styles,
  BACK_ICON_SIZE,
  BACK_ICON_STROKE,
} from '../../../styles/screens/modulesList.styles';

// ─────────────────────────────────────────────────────────────
// Lista opublikowanych modułów + status użytkownika.
// Odświeżana przy każdym wejściu na ekran (bez pull-to-refresh).
// ─────────────────────────────────────────────────────────────

type ScreenState = 'loading' | 'error' | 'ready';

export default function ModulesList() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [screenState, setScreenState] = useState<ScreenState>('loading');
  const [modules, setModules] = useState<ModuleListEntry[]>([]);
  const [replayTarget, setReplayTarget] = useState<ModuleListEntry | null>(null);

  const load = useCallback(async (isCancelled: () => boolean = () => false) => {
    try {
      const data = await fetchModuleList();
      if (isCancelled()) return;
      setModules(data);
      setScreenState('ready');
    } catch (e) {
      console.warn('[Modules] Błąd pobierania listy', e);
      if (!isCancelled()) setScreenState('error');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      load(() => cancelled);
      return () => {
        cancelled = true;
      };
    }, [load]),
  );

  const openModule = (entry: ModuleListEntry) => {
    if (entry.status.kind === 'completed') {
      setReplayTarget(entry);
      return;
    }
    router.push(`/modules/${entry.id}`);
  };

  const confirmReplay = () => {
    const target = replayTarget;
    setReplayTarget(null);
    if (target) router.push(`/modules/${target.id}`);
  };

  const goBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/dashboard');
  };

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={goBack} hitSlop={12} accessibilityRole="button" accessibilityLabel="Wróć">
          <View style={styles.headerSide}>
            <ArrowLeft size={BACK_ICON_SIZE} color={colors.lightDark} strokeWidth={BACK_ICON_STROKE} />
          </View>
        </Pressable>
        <Text style={styles.headerTitle}>Moduły</Text>
        <View style={styles.headerSide} />
      </View>

      {screenState === 'loading' && (
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={colors.primaryDarken} />
        </View>
      )}

      {screenState === 'error' && (
        <View style={styles.centered}>
          <Text style={styles.infoText}>Nie udało się pobrać modułów.</Text>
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
        </View>
      )}

      {screenState === 'ready' && modules.length === 0 && (
        <View style={styles.centered}>
          <Text style={styles.infoText}>Nie ma jeszcze żadnych modułów.</Text>
        </View>
      )}

      {screenState === 'ready' && modules.length > 0 && (
        <ScrollView
          contentContainerStyle={[styles.list, { paddingBottom: Math.max(insets.bottom, 20) }]}
        >
          {modules.map((entry) => (
            <ModuleCard key={entry.id} entry={entry} onPress={() => openModule(entry)} />
          ))}
        </ScrollView>
      )}

      <ConfirmDialog
        visible={!!replayTarget}
        title="Moduł już ukończony"
        message="Możesz przejść go jeszcze raz dla siebie. Ponowne rozwiązanie nie zmieni Twojego wyniku ani postępu."
        cancelLabel="Powrót"
        confirmLabel="Rozumiem, przejdź do modułu"
        onCancel={() => setReplayTarget(null)}
        onConfirm={confirmReplay}
      />
    </View>
  );
}
