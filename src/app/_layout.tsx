import '@/global.css';
import { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import * as SplashScreen from 'expo-splash-screen';
import { useFonts } from 'expo-font';
import { fontAssets } from '../theme';
import { useInitializeAuth } from '../hooks/useInitializeAuth';
import { useAuthGuard } from '../hooks/useAuthGuard';
import { useAuthStore } from '../store/authStore';

// Natywny splash screen — na web jest no-op, ale overlay poniżej go zastępuje.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useInitializeAuth();
  useAuthGuard();

  const isInitialized = useAuthStore((s) => s.isInitialized);
  const isLoading = useAuthStore((s) => s.isLoading);
  // Błąd ładowania czcionek nie blokuje aplikacji (spadnie na czcionkę systemową).
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const fontsReady = fontsLoaded || !!fontError;
  const showLoading = !isInitialized || isLoading || !fontsReady;

  useEffect(() => {
    if (!showLoading) {
      // Na natywnych platformach: ukryj splash po tym jak guard zdąży nawigować.
      const timer = setTimeout(() => SplashScreen.hideAsync(), 150);
      return () => clearTimeout(timer);
    }
  }, [showLoading]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      {/* Stack renderowany zawsze — żeby expo-router miał zarejestrowane trasy */}
      <Stack screenOptions={{ headerShown: false, animation: 'none' }}>
        <Stack.Screen name="index" />
      </Stack>

      {/* Overlay ładowania — działa na web I native.
          Zasłania Stack dopóki dane nie są gotowe + guard nie nawigował. */}
      {showLoading && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  loadingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#208AEF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
});