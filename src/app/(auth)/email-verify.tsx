import { useState } from 'react';
import { View, Text, TextInput, Button, ActivityIndicator } from 'react-native';
import { supabase } from '../../api/supabase';
import { useAuthStore } from '../../store/authStore';

/**
 * Ekran weryfikacji e-mail (OTP).
 *
 * Po poprawnej weryfikacji Supabase nadaje sesję → onAuthStateChange →
 * useInitializeAuth przetwarza pending quiz flag → guard nawiguje dalej.
 */
export default function EmailVerify() {
  const pendingEmail = useAuthStore((s) => s.pendingEmail);

  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleVerify = async () => {
    if (!pendingEmail) {
      setError('Brak adresu e-mail. Wróć do rejestracji.');
      return;
    }

    if (!code.trim()) {
      setError('Wpisz kod weryfikacyjny.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { error: verifyError } = await supabase.auth.verifyOtp({
        email: pendingEmail,
        token: code.trim(),
        type: 'signup',
      });

      if (verifyError) throw verifyError;

      // Weryfikacja udana — Supabase nada sesję w tle.
      // onAuthStateChange → useInitializeAuth → guard nawiguje.
      setSuccess(true);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Wystąpił błąd podczas weryfikacji.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  // ── Ekran sukcesu (widoczny chwilę przed przekierowaniem przez guard) ──
  if (success) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 15 }}>
        <Text style={{ fontSize: 48 }}>✅</Text>
        <Text style={{ fontSize: 20, fontWeight: 'bold' }}>E-mail zweryfikowany!</Text>
        <ActivityIndicator size="large" color="blue" />
        <Text style={{ color: 'gray' }}>Przygotowujemy Twoje konto...</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20, gap: 15 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center' }}>
        Weryfikacja E-mail
      </Text>
      <Text style={{ textAlign: 'center' }}>
        Wpisz kod wysłany na adres: {pendingEmail}
      </Text>

      {error && <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>}

      <TextInput
        placeholder="Kod z wiadomości e-mail"
        value={code}
        onChangeText={setCode}
        keyboardType="number-pad"
        style={{
          borderWidth: 1,
          padding: 10,
          borderRadius: 5,
          textAlign: 'center',
          fontSize: 18,
          borderColor: error ? 'red' : 'gray',
        }}
      />

      {isLoading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <Button title="Zweryfikuj" onPress={handleVerify} />
      )}
    </View>
  );
}
