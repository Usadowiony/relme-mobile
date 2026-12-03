import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import Dumbbell from 'lucide-react-native/icons/dumbbell';
import Route from 'lucide-react-native/icons/route';
import Sprout from 'lucide-react-native/icons/sprout';
import UserRound from 'lucide-react-native/icons/user-round';
import { colors } from '../../../theme';
import { useRozwojStore } from '../../../store/rozwojStore';
import { styles, ACTIVE_ICON, INACTIVE_ICON, ICON_STROKE } from './MainTabBar.styles';

/** Zakładki aplikacji (nazwa trasy → podpis i ikona). Kolejność = kolejność tras w layoucie. */
const TABS = {
  sciezka: { label: 'Ścieżka', Icon: Route },
  rozwoj: { label: 'Rozwój', Icon: Sprout },
  utrwalanie: { label: 'Utrwalanie', Icon: Dumbbell },
  profil: { label: 'Profil', Icon: UserRound },
} as const;

/**
 * Dolny pasek zakładek wg CSS z Figmy (01.12.2026): aktywna zakładka ma
 * ikonę w niebieskim kółku i niebieski podpis, pozostałe – szare.
 */
export function MainTabBar({ state, emitter, navigateToTab }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  // Kropka na Rozwoju: nieprzeczytana strona w którymś zeszycie.
  const rozwojHasNew = useRozwojStore((s) => !!s.shelf?.has_new);

  return (
    <View style={[styles.root, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      {state.routes.map((route, index) => {
        const tab = TABS[route.name as keyof typeof TABS];
        if (!tab) return null;
        const focused = state.index === index;
        const { Icon } = tab;
        const dot = route.name === 'rozwoj' && rozwojHasNew;

        const onPress = () => {
          const event = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!focused && !event.defaultPrevented) navigateToTab(route.key);
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            style={styles.item}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={dot ? `${tab.label}, coś nowego` : tab.label}
          >
            <View style={styles.itemInner}>
              {dot && <View style={styles.dot} />}
              {focused ? (
                <View style={styles.activeCircle}>
                  <Icon size={ACTIVE_ICON} color={colors.white} strokeWidth={ICON_STROKE} />
                </View>
              ) : (
                <View style={styles.iconBox}>
                  <Icon size={INACTIVE_ICON} color={colors.tabInactive} strokeWidth={ICON_STROKE} />
                </View>
              )}
              <Text style={[styles.label, focused && styles.labelActive]}>{tab.label}</Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}
