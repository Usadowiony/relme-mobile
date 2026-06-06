import { useState } from 'react';
import { View, Text, Button, ActivityIndicator } from 'react-native';
import { supabase } from '../../api/supabase';
import { useAuthStore } from '../../store/authStore';

/**
 * Ekran wyboru planu subskrypcji.
 *
 * Wywołuje RPC `assign_subscription_tier` (SECURITY DEFINER)
 * — użytkownik NIE może bezpośrednio modyfikować tabeli subscriptions.
 * Po udanym zapisie guard automatycznie przekieruje na dashboard.
 */
export default function ChoosePlan() {
  const setSubscriptionTier = useAuthStore((s) => s.setSubscriptionTier);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSelectPlan = async (tier: 'free' | 'premium') => {
    setIsLoading(true);
    setError(null);

    try {
      const { error: rpcError } = await supabase.rpc('assign_subscription_tier', {
        selected_tier: tier,
      });

      if (rpcError) throw rpcError;

      // Aktualizuj store — guard przekieruje na dashboard
      setSubscriptionTier(tier);
    } catch (err: any) {
      setError(err.message || 'Wystąpił błąd podczas wyboru planu.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Wybierz swój plan</Text>

      {error && <Text style={{ color: 'red', textAlign: 'center' }}>{error}</Text>}

      {isLoading ? (
        <ActivityIndicator size="large" color="blue" />
      ) : (
        <View style={{ gap: 15, width: '100%' }}>
          <Button
            title="Rozpocznij wersję darmową"
            onPress={() => handleSelectPlan('free')}
          />
          <Button
            title="Odblokuj pełny dostęp (Premium)"
            onPress={() => handleSelectPlan('premium')}
            color="green"
          />
        </View>
      )}
    </View>
  );
}
