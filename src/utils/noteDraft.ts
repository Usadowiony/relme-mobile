import AsyncStorage from '@react-native-async-storage/async-storage';
import type { NoteDraft } from '../types/diary.types';

// ─────────────────────────────────────────────────────────────
// Niezapisana notatka na telefonie (decyzja autora 03.12.2026): gdy
// aplikacja się zamknie w trakcie pisania, Mój zeszyt zapyta „Dokończyć
// notatkę?”. Znika po zapisaniu, odrzuceniu i wylogowaniu.
// ─────────────────────────────────────────────────────────────

const key = (userId: string) => `relme.noteDraft.${userId}`;

export async function readNoteDraft(userId: string): Promise<NoteDraft | null> {
  try {
    const raw = await AsyncStorage.getItem(key(userId));
    return raw ? (JSON.parse(raw) as NoteDraft) : null;
  } catch (e) {
    console.warn('[Notatka] Nie udało się odczytać szkicu', e);
    return null;
  }
}

export async function writeNoteDraft(userId: string, draft: NoteDraft): Promise<void> {
  try {
    await AsyncStorage.setItem(key(userId), JSON.stringify(draft));
  } catch (e) {
    console.warn('[Notatka] Nie udało się zapamiętać szkicu', e);
  }
}

export async function clearNoteDraft(userId: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key(userId));
  } catch (e) {
    console.warn('[Notatka] Nie udało się usunąć szkicu', e);
  }
}
