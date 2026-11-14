import { View, Text, Button, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useLogout } from '../../hooks/useLogout';
import { useAuthStore } from '../../store/authStore';

/**
 * Dashboard — ekran docelowy dla zalogowanych użytkowników
 * z kompletnym profilem i wybranym planem.
 */
export default function Dashboard() {
  const router = useRouter();
  const { logout } = useLogout();
  const { profile, subscriptionTier } = useAuthStore();

  const planLabel = subscriptionTier === 'premium' ? '⭐ Premium' : '🆓 Darmowy';

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold' }}>
        Witaj, {profile?.first_name ?? 'Użytkowniku'}!
      </Text>

      <View style={{ backgroundColor: '#f0f0f0', padding: 20, borderRadius: 10, alignItems: 'center' }}>
        <Text style={{ fontSize: 16, color: 'gray' }}>Twój plan</Text>
        <Text style={{ fontSize: 20, fontWeight: 'bold', marginTop: 5 }}>{planLabel}</Text>
      </View>

      <Pressable onPress={() => router.push('/modules')} accessibilityRole="button">
        <View
          style={{
            paddingVertical: 16,
            paddingHorizontal: 48,
            borderRadius: 14,
            backgroundColor: '#208AEF',
          }}
        >
          <Text style={{ fontSize: 17, fontWeight: '700', color: '#FFFFFF' }}>📚 Moduły</Text>
        </View>
      </Pressable>

      <View style={{ marginTop: 40 }}>
        <Button title="Wyloguj się" onPress={logout} color="red" />
      </View>
    </View>
  );
}
