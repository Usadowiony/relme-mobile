import { Stack } from 'expo-router';

// ─────────────────────────────────────────────────────────────
// Zakładka Rozwój ma własny stos (T8.1): półka → spis treści zeszytu
// → strona. Pasek zakładek zostaje widoczny; ponowny tap w „Rozwój”
// wraca na półkę.
// ─────────────────────────────────────────────────────────────

export default function RozwojLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
