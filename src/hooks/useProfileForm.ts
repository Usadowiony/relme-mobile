import { useState } from 'react';
import { supabase } from '../api/supabase';
import { useAuthStore, Profile } from '../store/authStore';
import { profile1Schema, profile2Schema } from '../utils/validations';
import { z } from 'zod';

/**
 * Hook formularza profilu.
 *
 * Obsługuje dwa kroki:
 * 1. Imię + Nazwisko (profile-name)
 * 2. Data urodzenia + Płeć (profile-details)
 *
 * Zapis bezpośredni do tabeli `profiles` — bezpieczny,
 * ponieważ wrażliwe pola (quiz_completed) są w osobnej tabeli.
 */
export function useProfileForm() {
  const { user, profile, setProfile } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateProfileData = async (data: Partial<Profile>) => {
    if (!user) return false;
    setIsLoading(true);
    setErrors({});

    try {
      const { error } = await supabase
        .from('profiles')
        .update(data)
        .eq('id', user.id);

      if (error) throw error;

      // Aktualizuj lokalny store
      if (profile) {
        setProfile({ ...profile, ...data });
      }
      return true;
    } catch (error: any) {
      setErrors({ form: error.message || 'Błąd zapisu w bazie danych.' });
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const submitStep1 = async (first_name: string, last_name: string) => {
    try {
      const validData = profile1Schema.parse({ first_name, last_name });
      return await updateProfileData(validData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) formattedErrors[err.path[0].toString()] = err.message;
        });
        setErrors(formattedErrors);
      }
      return false;
    }
  };

  const submitStep2 = async (gender: string, date_of_birth: string) => {
    try {
      const validData = profile2Schema.parse({ gender, date_of_birth });
      return await updateProfileData(validData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const formattedErrors: Record<string, string> = {};
        error.issues.forEach((err) => {
          if (err.path[0]) formattedErrors[err.path[0].toString()] = err.message;
        });
        setErrors(formattedErrors);
      }
      return false;
    }
  };

  return {
    initialProfile: profile,
    isLoading,
    errors,
    submitStep1,
    submitStep2,
  };
}
