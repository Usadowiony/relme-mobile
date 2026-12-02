import { Tabs } from 'expo-router/js-tabs';
import { MainTabBar } from '../../../components/navigation/MainTabBar';

// ─────────────────────────────────────────────────────────────
// Główne widoki zalogowanego użytkownika (T7): Ścieżka, Rozwój,
// Utrwalanie, Profil. Własny dolny pasek wg Figmy (MainTabBar).
// Odtwarzacz modułu (/modules/[id]) leży POZA zakładkami – pełny ekran.
// ─────────────────────────────────────────────────────────────

export default function MainTabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <MainTabBar {...props} />}>
      <Tabs.Screen name="sciezka" />
      <Tabs.Screen name="rozwoj" />
      <Tabs.Screen name="utrwalanie" />
      <Tabs.Screen name="profil" />
    </Tabs>
  );
}
