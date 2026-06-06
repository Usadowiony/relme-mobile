import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { supabase } from '../api/supabase';
import { useAuthStore } from '../store/authStore';

// Obsługa powrotu z przeglądarki na urządzeniach natywnych
WebBrowser.maybeCompleteAuthSession();

/** Klucz AsyncStorage – ustawiany na ekranie quizu przed rejestracją */
const PENDING_QUIZ_KEY = 'PENDING_QUIZ_COMPLETION';

/** Błędy walidacji per-pole */
export interface RegisterFieldErrors {
  email?: string;
  password?: string;
  confirmPassword?: string;
  general?: string;
}

/**
 * Hook rejestracji.
 *
 * – E-mail + hasło: walidacja → signUp → nawigacja do email-verify
 * – Google OAuth: przeglądarka → tokeny → setSession → guard nawiguje
 * 
 * Oczekuje, że PENDING_QUIZ_KEY jest ustawiony w AsyncStorage
 * przez ekran quizu (dla niezalogowanych).
 * useInitializeAuth przetworzy ten flag po uzyskaniu sesji.
 */
export function useRegister() {
  const router = useRouter();
  const setPendingEmail = useAuthStore((s) => s.setPendingEmail);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<RegisterFieldErrors>({});

  // ── Walidacja formularza ──

  const validateForm = (): boolean => {
    const newErrors: RegisterFieldErrors = {};

    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      newErrors.email = 'Podaj adres e-mail.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = 'Nieprawidłowy format adresu e-mail.';
    }

    if (!password) {
      newErrors.password = 'Podaj hasło.';
    } else if (password.length < 6) {
      newErrors.password = 'Hasło musi mieć minimum 6 znaków.';
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Powtórz hasło.';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Hasła nie są identyczne.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ── 1. Rejestracja e-mail + hasło ──

  const handleEmailRegister = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setErrors({});

    try {
      const { error: supabaseError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });

      if (supabaseError) throw supabaseError;

      // Zapisz email do Zustand — ekran email-verify potrzebuje go do verifyOtp
      setPendingEmail(email.trim());

      // Supabase z włączoną weryfikacją email NIE zwraca sesji po signUp.
      // Nawigujemy ręcznie na ekran weryfikacji.
      router.push('/email-verify');
    } catch (err: unknown) {
      if (err instanceof Error) {
        setErrors({ general: err.message });
      } else {
        setErrors({ general: 'Wystąpił nieznany błąd podczas rejestracji.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  // ── 2. Rejestracja przez Google OAuth ──

  const handleGoogleRegister = async () => {
    setIsLoading(true);
    setErrors({});

    try {
      const redirectUrl =
        Platform.OS === 'web' ? window.location.origin : Linking.createURL('');

      const { data, error: supabaseError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          skipBrowserRedirect: Platform.OS !== 'web',
        },
      });

      if (supabaseError) throw supabaseError;

      if (Platform.OS !== 'web') {
        if (!data?.url) throw new Error('Supabase nie zwróciło URL autoryzacji.');

        const result = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);

        if (result.type !== 'success') {
          // Użytkownik zamknął przeglądarkę / anulował
          console.log('[Register] Google auth anulowany');
          return;
        }

        // Parsowanie tokenów z hash fragmentu
        const hashIndex = result.url.indexOf('#');
        if (hashIndex === -1) {
          throw new Error('Brak tokenów w odpowiedzi. Sprawdź konfigurację redirect URL.');
        }

        const params = new URLSearchParams(result.url.substring(hashIndex + 1));
        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');

        if (!accessToken || !refreshToken) {
          throw new Error('Nie znaleziono tokenów w adresie powrotnym.');
        }

        // Ustawienie sesji → onAuthStateChange → useInitializeAuth
        // przetworzy PENDING_QUIZ_KEY z AsyncStorage
        const { error: sessionError } = await supabase.auth.setSession({
          access_token: accessToken,
          refresh_token: refreshToken,
        });

        if (sessionError) throw sessionError;

        // Guard nawiguje automatycznie po przetworzeniu danych
      }
    } catch (err: unknown) {
      console.error('[Register] Błąd:', err);
      if (err instanceof Error) {
        setErrors({ general: err.message });
      } else {
        setErrors({ general: 'Błąd logowania Google.' });
      }
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    isLoading,
    errors,
    handleEmailRegister,
    handleGoogleRegister,
  };
}