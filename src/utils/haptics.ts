import * as Haptics from 'expo-haptics';

// ─────────────────────────────────────────────────────────────
// Wibracje. expo-haptics to moduł natywny: w dev buildzie sprzed jego
// instalacji nie istnieje i wywołanie rzuca UnavailabilityError.
// Wibracja jest tylko ozdobą, więc błąd po cichu ignorujemy.
// ─────────────────────────────────────────────────────────────

function safe(run: () => Promise<void>) {
  try {
    run().catch(() => {});
  } catch {
    // brak modułu natywnego – bez wibracji
  }
}

/** Lekkie stuknięcie (np. tap w zakrytą stronę). */
export function tapHaptic() {
  safe(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light));
}

/** Nagroda (np. nowy etap wiśni). */
export function successHaptic() {
  safe(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
}
