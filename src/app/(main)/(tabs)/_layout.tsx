import { useEffect } from 'react';
import { Tabs } from 'expo-router/js-tabs';
import { MainTabBar } from '../../../components/navigation/MainTabBar';
import { useDiaryStore } from '../../../store/diaryStore';
import { useRozwojStore } from '../../../store/rozwojStore';

// ─────────────────────────────────────────────────────────────
// Główne widoki zalogowanego użytkownika (T7): Ścieżka, Rozwój,
// Utrwalanie, Profil. Własny dolny pasek wg Figmy (MainTabBar).
// Odtwarzacz modułu (/modules/[id]) leży POZA zakładkami – pełny ekran.
// ─────────────────────────────────────────────────────────────

export default function MainTabsLayout() {
  // Półka Rozwoju od razu po wejściu (kropka na ikonie zakładki);
  // po wylogowaniu stan znika razem z zakładkami.
  useEffect(() => {
    const { refreshShelf, reset } = useRozwojStore.getState();
    refreshShelf();
    return () => {
      reset();
      useDiaryStore.getState().reset();
    };
  }, []);

  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <MainTabBar {...props} />}>
      <Tabs.Screen name="sciezka" />
      <Tabs.Screen name="rozwoj" />
      <Tabs.Screen name="utrwalanie" />
      <Tabs.Screen name="profil" />
    </Tabs>
  );
}
