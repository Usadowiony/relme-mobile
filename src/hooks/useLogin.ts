import { useState } from 'react';
import { Platform } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { supabase } from '../api/supabase';

// Obsługa powrotu z przeglądarki na urządzeniach natywnych
WebBrowser.maybeCompleteAuthSession();

/**
 * Hook logowania.
 *
 * Po udanym logowaniu onAuthStateChange → useInitializeAuth → guard nawiguje.
 * Hook nie nawiguje samodzielnie.
 */
export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleEmailLogin = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const { error: supabaseError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (supabaseError) throw supabaseError;
      // Guard nawiguje po useInitializeAuth
    } catch (err: any) {
      setError(err.message || 'Błąd logowania e-mailem.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const redirectUrl = Linking.createURL('');

      const { data, error: supabaseError } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUrl,
          skipBrowserRedirect: Platform.OS !== 'web',
        },
      });

      if (supabaseError) throw supabaseError;

      if (Platform.OS !== 'web' && data?.url) {
        const res = await WebBrowser.openAuthSessionAsync(data.url, redirectUrl);

        if (res.type === 'success' && res.url) {
          const hashIndex = res.url.indexOf('#');
          if (hashIndex === -1) throw new Error('Brak tokenów w odpowiedzi.');

          const params = new URLSearchParams(res.url.substring(hashIndex + 1));
          const accessToken = params.get('access_token');
          const refreshToken = params.get('refresh_token');

          if (!accessToken || !refreshToken) {
            throw new Error('Nie znaleziono tokenów w adresie powrotnym.');
          }

          const { error: sessionError } = await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
          if (sessionError) throw sessionError;
          // Guard nawiguje po useInitializeAuth
        }
      }
    } catch (err: any) {
      setError(err.message || 'Błąd logowania Google.');
    } finally {
      setIsLoading(false);
    }
  };

  return { isLoading, error, handleEmailLogin, handleGoogleLogin };
}
