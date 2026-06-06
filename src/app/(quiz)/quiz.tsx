import { View, Text, Button, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../../api/supabase';
import { useAuthStore } from '../../store/authStore';

/** Klucz AsyncStorage — ustawiany przed rejestracją */
const PENDING_QUIZ_KEY = 'PENDING_QUIZ_COMPLETION';

/**
 * Ekran quizu (symulacja).
 *
 * Po wciśnięciu "Zakończ":
 * – Zalogowany → RPC complete_quiz() → wyniki quizu
 * – Niezalogowany → AsyncStorage flag → rejestracja
 */
export default function Quiz() {
  const router = useRouter();
  const { session, setQuizCompleted } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);

  const handleFinishQuiz = async () => {
    setIsLoading(true);

    try {
      if (session) {
        // ── Zalogowany użytkownik ──
        const { error } = await supabase.rpc('complete_quiz');
        if (error) {
          console.warn('[Quiz] Błąd complete_quiz:', error.message);
        } else {
          setQuizCompleted(true);
        }
        // Nawiguj na wyniki quizu
        if (router.canDismiss()) router.dismissAll();
        router.replace('/quiz-result-1');
      } else {
        // ── Niezalogowany użytkownik ──
        // Zapisz flagę — useInitializeAuth przetworzy ją po rejestracji
        await AsyncStorage.setItem(PENDING_QUIZ_KEY, 'true');
        if (router.canDismiss()) router.dismissAll();
        router.replace('/register');
      }
    } catch (err) {
      console.error('[Quiz] Błąd:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>Pytania Quizu</Text>
      <Text style={{ color: 'gray', textAlign: 'center', paddingHorizontal: 40 }}>
        (Symulacja — w przyszłości pytania z bazy danych)
      </Text>
      {isLoading ? (
        <ActivityIndicator size="large" color="green" />
      ) : (
        <Button title="Zakończ quiz" onPress={handleFinishQuiz} color="green" />
      )}
    </View>
  );
}
